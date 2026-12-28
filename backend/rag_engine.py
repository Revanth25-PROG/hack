"""
EcoAssist AI — LangChain + ChromaDB + NLP RAG Engine.

Features:
- Text chunking with LangChain RecursiveCharacterTextSplitter
- Persistent vector storage in ChromaDB (knowledge base + conversation history)
- Lightweight offline NLP hashing/TF vector embeddings (zero GPU/model download)
- Multilingual keyword + semantic cosine similarity retrieval
- Strict Unknown Query Handling (Deliverable #7)
- Optional live LLM synthesis via LangChain ChatOpenAI (xAI Grok or Groq) with
  clean grounded RAG fallback when API credits/keys are unavailable.
"""

from __future__ import annotations

import hashlib
import json
import math
import os
import re
import time
import urllib.request
import uuid
from pathlib import Path
from typing import Any

from dotenv import load_dotenv

try:
    from langchain_core.prompts import ChatPromptTemplate

    HAS_LANGCHAIN_CORE = True
except Exception:
    ChatPromptTemplate = None
    HAS_LANGCHAIN_CORE = False

try:
    from langchain_text_splitters import RecursiveCharacterTextSplitter

    HAS_LANGCHAIN_SPLITTERS = True
except Exception:
    RecursiveCharacterTextSplitter = None
    HAS_LANGCHAIN_SPLITTERS = False

class _PurePythonTextSplitter:
    """Pure-Python fallback mirroring LangChain RecursiveCharacterTextSplitter."""

    def __init__(self, chunk_size: int = 650, chunk_overlap: int = 100, separators=None) -> None:
        self.chunk_size = chunk_size
        self.chunk_overlap = chunk_overlap

    def split_text(self, text: str) -> list[str]:
        if len(text) <= self.chunk_size:
            return [text]
        sentences = re.split(r"(?<=[.!?])\s+", text.strip())
        chunks: list[str] = []
        current = ""
        for sent in sentences:
            if not current:
                current = sent
            elif len(current) + 1 + len(sent) <= self.chunk_size:
                current = f"{current} {sent}"
            else:
                chunks.append(current.strip())
                current = sent
        if current.strip():
            chunks.append(current.strip())
        return chunks or [text]

try:
    import chromadb
    from chromadb.api.types import Documents, EmbeddingFunction, Embeddings

    HAS_CHROMA = True
except Exception:
    chromadb = None
    HAS_CHROMA = False
    Documents = list[str]
    Embeddings = list[list[float]]
    EmbeddingFunction = object

try:
    from langchain_openai import ChatOpenAI

    HAS_LANGCHAIN_OPENAI = True
except Exception:
    ChatOpenAI = None
    HAS_LANGCHAIN_OPENAI = False

from knowledge_base import KNOWLEDGE_DOCS

BASE_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BASE_DIR.parent
CHROMA_DIR = BASE_DIR / "chroma_data"
HISTORY_JSON_FALLBACK = BASE_DIR / "history_fallback.json"

# Load .env from project root (where Vite also reads it)
load_dotenv(PROJECT_ROOT / ".env", override=False)

STOP_WORDS = {
    "the", "is", "are", "a", "an", "of", "to", "in", "for", "on", "with", "at", "by",
    "from", "as", "and", "or", "can", "i", "my", "me", "we", "our", "you", "your",
    "what", "how", "why", "when", "where", "which", "who", "do", "does", "did", "be",
    "give", "tell", "about", "some", "ways", "tips", "help", "me", "it", "this", "that",
}

VECTOR_DIM = 256


def tokenize(text: str) -> list[str]:
    """NLP tokenizer supporting English, Telugu, and Hindi Unicode word tokens."""
    text = text.lower()
    raw = re.findall(r"[\w\u0900-\u097F\u0C00-\u0C7F]+", text, flags=re.UNICODE)
    return [t for t in raw if len(t) > 1 and t not in STOP_WORDS]


def embed_text(text: str) -> list[float]:
    """Deterministic L2-normalized bag-of-ngrams hashing embedding (fast, offline, multilingual)."""
    vec = [0.0] * VECTOR_DIM
    tokens = tokenize(text)
    if not tokens:
        return vec

    features = list(tokens)
    # Add bigrams & character 4-grams for fuzzy NLP matching
    for i in range(len(tokens) - 1):
        features.append(f"{tokens[i]}_{tokens[i + 1]}")
    for t in tokens:
        if len(t) >= 4:
            for i in range(len(t) - 3):
                features.append(t[i : i + 4])

    for feat in features:
        h = int(hashlib.blake2b(feat.encode("utf-8"), digest_size=8).hexdigest(), 16)
        idx = h % VECTOR_DIM
        sign = 1.0 if ((h >> 8) & 1) == 0 else -1.0
        vec[idx] += sign

    norm = math.sqrt(sum(v * v for v in vec))
    if norm > 0:
        vec = [v / norm for v in vec]
    return vec


def cosine_sim(a: list[float], b: list[float]) -> float:
    if not a or not b:
        return 0.0
    return max(0.0, sum(x * y for x, y in zip(a, b)))


class LocalNLPEmbeddingFunction(EmbeddingFunction):
    """ChromaDB-compatible offline NLP embedding function."""

    def name(self) -> str:  # pragma: no cover
        return "ecoassist-local-nlp-hash-256"

    def __call__(self, input: Documents) -> Embeddings:
        return [embed_text(doc) for doc in input]


class EcoAssistRAGEngine:
    def __init__(self) -> None:
        splitter_cls = RecursiveCharacterTextSplitter if HAS_LANGCHAIN_SPLITTERS else _PurePythonTextSplitter
        self.splitter = splitter_cls(
            chunk_size=650,
            chunk_overlap=100,
            separators=["\n\n", ". ", " ", ""],
        )
        self.docs_by_id = {d["id"]: d for d in KNOWLEDGE_DOCS}
        self.chunk_records: list[dict[str, Any]] = []
        self.history_records: list[dict[str, Any]] = []
        self.chroma_client = None
        self.knowledge_col = None
        self.history_col = None
        self.vector_backend = "in-memory-nlp"

        self._init_vector_store()

    def _init_vector_store(self) -> None:
        # Prepare LangChain split chunks
        all_chunks: list[dict[str, Any]] = []
        for doc in KNOWLEDGE_DOCS:
            chunks = self.splitter.split_text(doc["text"])
            for idx, chunk_text in enumerate(chunks):
                kw_blob = " ".join(doc["keywords"])
                combined = f"{doc['title']} {doc['category']} {chunk_text} {kw_blob}"
                all_chunks.append(
                    {
                        "chunk_id": f"{doc['id']}::chunk-{idx}",
                        "doc_id": doc["id"],
                        "title": doc["title"],
                        "category": doc["category"],
                        "organization": doc["organization"],
                        "year": doc["year"],
                        "url": doc["url"],
                        "sdgs": doc["sdgs"],
                        "text": chunk_text,
                        "embedding": embed_text(combined),
                        "keywords": [k.lower() for k in doc["keywords"]],
                    }
                )
        self.chunk_records = all_chunks

        if HAS_CHROMA:
            try:
                CHROMA_DIR.mkdir(parents=True, exist_ok=True)
                self.chroma_client = chromadb.PersistentClient(path=str(CHROMA_DIR))
                ef = LocalNLPEmbeddingFunction()
                self.knowledge_col = self.chroma_client.get_or_create_collection(
                    name="ecoassist_knowledge",
                    embedding_function=ef,
                    metadata={"hnsw:space": "cosine"},
                )
                self.history_col = self.chroma_client.get_or_create_collection(
                    name="ecoassist_history",
                    embedding_function=ef,
                    metadata={"hnsw:space": "cosine"},
                )
                # Upsert knowledge chunks into ChromaDB
                self.knowledge_col.upsert(
                    ids=[c["chunk_id"] for c in all_chunks],
                    documents=[c["text"] for c in all_chunks],
                    embeddings=[c["embedding"] for c in all_chunks],
                    metadatas=[
                        {
                            "doc_id": c["doc_id"],
                            "title": c["title"],
                            "category": c["category"],
                            "organization": c["organization"],
                            "year": int(c["year"]),
                            "url": c["url"],
                            "sdgs": json.dumps(c["sdgs"]),
                        }
                        for c in all_chunks
                    ],
                )
                self.vector_backend = "chromadb-persistent"
                return
            except Exception as exc:
                print(f"[EcoAssist RAG] ChromaDB init warning: {exc}")

        # JSON fallback for history if ChromaDB is unavailable
        if HISTORY_JSON_FALLBACK.exists():
            try:
                self.history_records = json.loads(HISTORY_JSON_FALLBACK.read_text(encoding="utf-8"))
            except Exception:
                self.history_records = []

    def get_llm_config(self) -> dict[str, Any]:
        # Reload .env dynamically so key edits take effect immediately
        load_dotenv(PROJECT_ROOT / ".env", override=True)
        groq_key = os.getenv("GROQ_API_KEY", "").strip()
        xai_key = os.getenv("XAI_API_KEY", "").strip()

        if groq_key:
            return {
                "configured": True,
                "provider": "groq",
                "base_url": "https://api.groq.com/openai/v1",
                "api_key": groq_key,
                "model": os.getenv("GROQ_MODEL", "openai/gpt-oss-120b").strip(),
            }
        if xai_key:
            return {
                "configured": True,
                "provider": "xai",
                "base_url": "https://api.x.ai/v1",
                "api_key": xai_key,
                "model": os.getenv("XAI_MODEL", "grok-3-mini").strip(),
            }
        return {
            "configured": False,
            "provider": "local",
            "base_url": "",
            "api_key": "",
            "model": "langchain-chromadb-rag",
        }

    def get_status(self) -> dict[str, Any]:
        llm = self.get_llm_config()
        k_count = self.knowledge_col.count() if self.knowledge_col else len(self.chunk_records)
        h_count = self.history_col.count() if self.history_col else len(self.history_records)
        return {
            "configured": llm["configured"],
            "provider": llm["provider"],
            "model": llm["model"],
            "vectorDb": self.vector_backend,
            "langchain": HAS_LANGCHAIN_CORE and HAS_LANGCHAIN_SPLITTERS,
            "knowledgeChunks": k_count,
            "historyTurns": h_count,
            "chromaPath": str(CHROMA_DIR),
        }

    def retrieve(self, query: str, top_k: int = 3) -> list[dict[str, Any]]:
        q_lower = query.lower()
        q_vec = embed_text(query)
        q_tokens = set(tokenize(query))

        scored_by_doc: dict[str, dict[str, Any]] = {}

        # 1) Vector search in ChromaDB if active
        chroma_scores: dict[str, float] = {}
        if self.knowledge_col:
            try:
                res = self.knowledge_col.query(
                    query_embeddings=[q_vec],
                    n_results=min(top_k + 3, len(self.chunk_records)),
                    include=["distances", "metadatas"],
                )
                ids = res.get("ids", [[]])[0]
                distances = res.get("distances", [[]])[0]
                for cid, dist in zip(ids, distances):
                    sim = max(0.0, 1.0 - float(dist))
                    chroma_scores[cid] = sim
            except Exception as exc:
                print(f"[EcoAssist RAG] ChromaDB query warning: {exc}")

        # 2) Hybrid NLP scoring (vector similarity + keyword/phrase matching)
        for chunk in self.chunk_records:
            vec_score = chroma_scores.get(chunk["chunk_id"], cosine_sim(q_vec, chunk["embedding"]))

            kw_hits = 0
            for kw in chunk["keywords"]:
                if kw in q_lower:
                    kw_hits += 2 if " " in kw else 1
                elif kw in q_tokens:
                    kw_hits += 1

            # Normalize keyword boost (caps at 0.65)
            kw_score = min(0.65, kw_hits * 0.22)
            hybrid_score = vec_score * 0.55 + kw_score

            doc_id = chunk["doc_id"]
            if doc_id not in scored_by_doc or hybrid_score > scored_by_doc[doc_id]["score"]:
                scored_by_doc[doc_id] = {
                    **chunk,
                    "vec_score": round(vec_score, 3),
                    "kw_score": round(kw_score, 3),
                    "score": round(hybrid_score, 3),
                    "kw_hits": kw_hits,
                }

        ranked = sorted(scored_by_doc.values(), key=lambda x: x["score"], reverse=True)
        return ranked[:top_k]

    def save_history_turn(
        self,
        user_query: str,
        assistant_content: str,
        sdgs: list[int],
        language: str,
        source_mode: str,
        conversation_id: str | None = None,
    ) -> str:
        turn_id = f"turn-{uuid.uuid4().hex[:10]}"
        ts = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
        doc_text = f"User: {user_query}\nAssistant: {assistant_content}"
        meta = {
            "turn_id": turn_id,
            "conversation_id": conversation_id or "default",
            "user_query": user_query[:500],
            "assistant_preview": assistant_content[:500],
            "sdgs": json.dumps(sdgs),
            "language": language,
            "source_mode": source_mode,
            "timestamp": ts,
        }

        if self.history_col:
            try:
                self.history_col.upsert(
                    ids=[turn_id],
                    documents=[doc_text],
                    embeddings=[embed_text(doc_text)],
                    metadatas=[meta],
                )
                return turn_id
            except Exception as exc:
                print(f"[EcoAssist RAG] ChromaDB history save warning: {exc}")

        self.history_records.insert(0, {**meta, "full_answer": assistant_content})
        try:
            HISTORY_JSON_FALLBACK.write_text(
                json.dumps(self.history_records[:200], indent=2),
                encoding="utf-8",
            )
        except Exception:
            pass
        return turn_id

    def get_history(self, query: str | None = None, limit: int = 30) -> list[dict[str, Any]]:
        items: list[dict[str, Any]] = []
        if self.history_col:
            try:
                count = self.history_col.count()
                if count == 0:
                    return []
                if query and query.strip():
                    res = self.history_col.query(
                        query_embeddings=[embed_text(query)],
                        n_results=min(limit, count),
                        include=["metadatas", "documents", "distances"],
                    )
                    metas = res.get("metadatas", [[]])[0]
                    docs = res.get("documents", [[]])[0]
                    dists = res.get("distances", [[]])[0]
                    for m, d, dist in zip(metas, docs, dists):
                        items.append(
                            {
                                "id": m.get("turn_id"),
                                "conversationId": m.get("conversation_id"),
                                "userQuery": m.get("user_query"),
                                "assistantAnswer": d.split("\nAssistant: ", 1)[-1] if d else m.get("assistant_preview"),
                                "sdgs": json.loads(m.get("sdgs", "[]")),
                                "language": m.get("language", "en"),
                                "sourceMode": m.get("source_mode", "chromadb-rag"),
                                "timestamp": m.get("timestamp"),
                                "similarity": round(max(0.0, 1.0 - float(dist)), 3),
                            }
                        )
                    return items

                res = self.history_col.get(include=["metadatas", "documents"])
                for m, d in zip(res.get("metadatas", []), res.get("documents", [])):
                    items.append(
                        {
                            "id": m.get("turn_id"),
                            "conversationId": m.get("conversation_id"),
                            "userQuery": m.get("user_query"),
                            "assistantAnswer": d.split("\nAssistant: ", 1)[-1] if d else m.get("assistant_preview"),
                            "sdgs": json.loads(m.get("sdgs", "[]")),
                            "language": m.get("language", "en"),
                            "sourceMode": m.get("source_mode", "chromadb-rag"),
                            "timestamp": m.get("timestamp"),
                        }
                    )
                items.sort(key=lambda x: x.get("timestamp") or "", reverse=True)
                return items[:limit]
            except Exception as exc:
                print(f"[EcoAssist RAG] ChromaDB history read warning: {exc}")

        for r in self.history_records[:limit]:
            items.append(
                {
                    "id": r.get("turn_id"),
                    "conversationId": r.get("conversation_id"),
                    "userQuery": r.get("user_query"),
                    "assistantAnswer": r.get("full_answer") or r.get("assistant_preview"),
                    "sdgs": json.loads(r.get("sdgs", "[]")),
                    "language": r.get("language", "en"),
                    "sourceMode": r.get("source_mode", "local"),
                    "timestamp": r.get("timestamp"),
                }
            )
        return items

    def delete_history_turn(self, turn_id: str) -> bool:
        if self.history_col:
            try:
                self.history_col.delete(ids=[turn_id])
                return True
            except Exception:
                return False
        self.history_records = [r for r in self.history_records if r.get("turn_id") != turn_id]
        return True

    def clear_history(self) -> bool:
        if self.history_col:
            try:
                existing = self.history_col.get()
                ids = existing.get("ids", [])
                if ids:
                    self.history_col.delete(ids=ids)
                return True
            except Exception:
                return False
        self.history_records = []
        return True

    def answer(
        self,
        user_query: str,
        language: str = "en",
        history: list[dict[str, str]] | None = None,
        conversation_id: str | None = None,
    ) -> dict[str, Any]:
        retrieved = self.retrieve(user_query, top_k=3)
        top = retrieved[0] if retrieved else None

        # Deliverable #7: Unknown Query Handling (strict threshold prevents hallucinations)
        # If at least one verified domain keyword matches (English, Telugu, or Hindi), proceed to RAG.
        is_unknown = not top or (top["kw_hits"] == 0 and top["vec_score"] < 0.28)

        if is_unknown:
            unknown_msg = {
                "en": (
                    f'I could not find reliable, verified information for **"{user_query}"** '
                    "in the EcoAssist AI sustainability knowledge base.\n\n"
                    "To avoid generating unsupported answers, I only respond using verified sustainability "
                    "references stored in **ChromaDB**. Try asking about:\n"
                    "- **Water conservation** (SDG 6)\n"
                    "- **Electricity savings & solar energy** (SDG 7)\n"
                    "- **Waste management, recycling & plastic reduction** (SDG 12)\n"
                    "- **Climate change & agriculture** (SDG 13)\n"
                    "- **Sustainable cities & urban transport** (SDG 11)\n"
                    "- **Student sustainability & eco-audits** (SDG 4)"
                ),
                "te": (
                    f'**"{user_query}"** గురించి EcoAssist AI ధృవీకరించిన జ్ఞాన భాండాగారంలో (ChromaDB) తగిన సమాచారం లభించలేదు.\n\n'
                    "ఆధారం లేని సమాధానాలు ఇవ్వకుండా ఉండటానికి, నేను నీటి పొదుపు (SDG 6), విద్యుత్ & సౌర శక్తి (SDG 7), "
                    "ప్లాస్టిక్ & వ్యర్థాల నిర్వహణ (SDG 12), వాతావరణ మార్పులు (SDG 13), మరియు విద్యార్థుల స్థిరత్వ చర్యల (SDG 4) గురించి మాత్రమే స్పందిస్తాను."
                ),
                "hi": (
                    f'**"{user_query}"** के लिए EcoAssist AI के सत्यापित ज्ञान आधार (ChromaDB) में विश्वसनीय जानकारी उपलब्ध नहीं है।\n\n'
                    "असत्यापित या मनगढ़ंत उत्तर देने से बचने के लिए, मैं केवल जल संरक्षण (SDG 6), बिजली बचत व सौर ऊर्जा (SDG 7), "
                    "कचरा व प्लास्टिक प्रबंधन (SDG 12), जलवायु परिवर्तन (SDG 13), और छात्र पहल (SDG 4) से जुड़े प्रश्नों के उत्तर देता हूँ।"
                ),
            }.get(language, "I could not find relevant information in the knowledge base.")

            turn_id = self.save_history_turn(
                user_query, unknown_msg, [], language, "unknown-query-guard", conversation_id
            )
            return {
                "fallback": False,
                "provider": "chromadb-rag",
                "model": "unknown-query-guard",
                "vectorDb": self.vector_backend,
                "historyTurnId": turn_id,
                "reply": {
                    "content": unknown_msg,
                    "sdgs": [],
                    "recommendations": [],
                    "citations": [],
                    "followUps": [
                        "How can I reduce household water consumption?",
                        "What are the benefits of solar energy?",
                        "How can my family reduce plastic waste?",
                    ],
                    "reasoningSteps": [
                        "Step 1: Tokenized query using NLP pipeline & generated 256-d embedding",
                        f"Step 2: Queried ChromaDB ({self.vector_backend}) top similarity={top['score'] if top else 0}",
                        "Step 3: Below relevance threshold — triggered Unknown Query Handling (no hallucination)",
                        "Step 4: Saved query turn to ChromaDB history",
                    ],
                },
            }

        # Collect grounded context & citations from top retrieved docs
        relevant_docs = [r for r in retrieved if r["score"] >= 0.22][:2]
        if not relevant_docs:
            relevant_docs = [top]

        context_text = "\n\n".join(
            f"[{d['title']} | {d['organization']} ({d['year']}) | SDGs {d['sdgs']}]\n{d['text']}"
            for d in relevant_docs
        )
        sdgs_merged = sorted({s for d in relevant_docs for s in d["sdgs"]})
        citations = [
            {
                "sourceId": d["doc_id"],
                "title": d["title"],
                "organization": d["organization"],
                "url": d["url"],
                "year": d["year"],
            }
            for d in relevant_docs
        ]

        primary_doc = self.docs_by_id[top["doc_id"]]
        reasoning_steps = [
            "Step 1: Preprocessed query via NLP tokenizer & multilingual keyword extractor",
            f"Step 2: Retrieved {len(relevant_docs)} relevant chunk(s) from ChromaDB ({self.vector_backend}) · top score={top['score']}",
            f"Step 3: Identified UN SDGs {sdgs_merged} from retrieved metadata",
        ]

        # Auto-detect Telugu or Hindi script so replies always match the user's spoken/typed language
        if re.search(r"[\u0C00-\u0C7F]", user_query):
            language = "te"
        elif re.search(r"[\u0900-\u097F]", user_query):
            language = "hi"

        # Try live LLM synthesis (LangChain ChatOpenAI when allowed, or direct OpenAI-compatible HTTPS)
        llm_cfg = self.get_llm_config()
        if llm_cfg["configured"]:
            lang_label = "Telugu" if language == "te" else "Hindi" if language == "hi" else "English"
            lang_rule = (
                "IMPORTANT: Reply ENTIRELY in natural, clear Telugu script (తెలుగు). Do NOT mix long English sentences."
                if language == "te"
                else "IMPORTANT: Reply ENTIRELY in natural, clear Hindi script (हिन्दी)."
                if language == "hi"
                else f"Answer in {lang_label}."
            )
            sys_msg = (
                "You are EcoAssist AI, an evidence-based environmental assistant powered by RAG. "
                f"{lang_rule} "
                "Use the retrieved context below accurately. "
                "Do NOT invent statistics or unsupported facts. Label any savings as estimates. "
                "Format clearly with short paragraphs, **bold** key terms, and - bullet points.\n\n"
                f"RETRIEVED CONTEXT:\n{context_text}"
            )
            content: str | None = None
            engine_label = ""
            if HAS_LANGCHAIN_OPENAI and HAS_LANGCHAIN_CORE:
                try:
                    prompt = ChatPromptTemplate.from_messages(
                        [("system", "{sys}"), ("human", "{question}")]
                    )
                    llm = ChatOpenAI(
                        model=llm_cfg["model"],
                        api_key=llm_cfg["api_key"],
                        base_url=llm_cfg["base_url"],
                        temperature=0.25,
                        max_tokens=500,
                    )
                    result = (prompt | llm).invoke({"sys": sys_msg, "question": user_query})
                    content = str(result.content).strip()
                    engine_label = f"LangChain ({llm_cfg['provider']} · {llm_cfg['model']})"
                except Exception as exc:
                    print(f"[EcoAssist RAG] LangChain invoke warning: {exc}")

            if not content:
                try:
                    payload = json.dumps(
                        {
                            "model": llm_cfg["model"],
                            "temperature": 0.25,
                            "max_tokens": 550,
                            "messages": [
                                {"role": "system", "content": sys_msg},
                                {"role": "user", "content": user_query},
                            ],
                        }
                    ).encode("utf-8")
                    req = urllib.request.Request(
                        f"{llm_cfg['base_url']}/chat/completions",
                        data=payload,
                        headers={
                            "Content-Type": "application/json",
                            "Authorization": f"Bearer {llm_cfg['api_key']}",
                            "User-Agent": "EcoAssistAI/1.0",
                        },
                        method="POST",
                    )
                    with urllib.request.urlopen(req, timeout=25) as resp:
                        body = json.loads(resp.read().decode("utf-8"))
                        content = body["choices"][0]["message"]["content"].strip()
                        engine_label = f"Live {llm_cfg['provider'].upper()} ({llm_cfg['model']})"
                except Exception as exc:
                    err_note = str(exc)[:140]
                    reasoning_steps.append(
                        f"Step 4: Live LLM ({llm_cfg['provider']}) unavailable ({err_note}); used grounded RAG synthesis"
                    )

            if content:
                reasoning_steps.append(f"Step 4: Synthesized grounded response via {engine_label}")
                reasoning_steps.append("Step 5: Saved Q&A turn to persistent history")
                turn_id = self.save_history_turn(
                    user_query,
                    content,
                    sdgs_merged,
                    language,
                    f"live-{llm_cfg['provider']}",
                    conversation_id,
                )
                return {
                    "fallback": False,
                    "provider": llm_cfg["provider"],
                    "model": llm_cfg["model"],
                    "vectorDb": self.vector_backend,
                    "historyTurnId": turn_id,
                    "reply": {
                        "content": content,
                        "sdgs": sdgs_merged,
                        "recommendations": primary_doc.get("recommendations", []),
                        "impactEstimate": primary_doc.get("impact_estimate"),
                        "citations": citations,
                        "followUps": [
                            "How does this connect to other UN SDGs?",
                            "Calculate my estimated monthly savings",
                            "What low-cost action should I start first?",
                        ],
                        "reasoningSteps": reasoning_steps,
                    },
                }

        # Grounded Extractive RAG Synthesis (works offline / zero credits!)
        content = (
            f"**Grounded Knowledge Base Summary ({primary_doc['category']}):**\n\n"
            f"{primary_doc['text']}\n\n"
            f"*Retrieved via NLP similarity search (score: {top['score']}) from "
            f"{primary_doc['organization']} ({primary_doc['year']}).*"
        )
        reasoning_steps.append("Step 5: Persisted Q&A turn into ChromaDB conversation history")
        turn_id = self.save_history_turn(
            user_query, content, sdgs_merged, language, "chromadb-rag", conversation_id
        )

        return {
            "fallback": False,
            "provider": "chromadb-rag",
            "model": f"langchain+{self.vector_backend}",
            "vectorDb": self.vector_backend,
            "historyTurnId": turn_id,
            "reply": {
                "content": content,
                "sdgs": sdgs_merged,
                "recommendations": primary_doc.get("recommendations", []),
                "impactEstimate": primary_doc.get("impact_estimate"),
                "citations": citations,
                "followUps": [
                    "How can I reduce household water consumption?",
                    "How can I save electricity in a student hostel?",
                    "How does climate change affect agriculture?",
                ],
                "reasoningSteps": reasoning_steps,
            },
        }
