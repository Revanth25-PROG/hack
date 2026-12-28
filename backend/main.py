"""
EcoAssist AI — FastAPI Backend Server (LangChain + ChromaDB + NLP RAG).
Team T45 · SustainTech Sprint 2K26
"""

from __future__ import annotations

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from knowledge_base import KNOWLEDGE_DOCS
from rag_engine import EcoAssistRAGEngine

app = FastAPI(
    title="EcoAssist AI RAG API",
    description="LangChain + ChromaDB + NLP Environmental Awareness & Recommendation API",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

engine = EcoAssistRAGEngine()


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1)
    language: str = "en"
    conversationId: str | None = None
    history: list[dict[str, str]] = []


@app.get("/api/status")
def status():
    return engine.get_status()


@app.post("/api/chat")
def chat(req: ChatRequest):
    return engine.answer(
        user_query=req.message.strip(),
        language=req.language,
        history=req.history,
        conversation_id=req.conversationId,
    )


@app.get("/api/history")
def get_history(q: str | None = Query(default=None), limit: int = Query(default=30, ge=1, le=200)):
    return {
        "vectorDb": engine.vector_backend,
        "turns": engine.get_history(query=q, limit=limit),
    }


@app.delete("/api/history/{turn_id}")
def delete_turn(turn_id: str):
    ok = engine.delete_history_turn(turn_id)
    return {"deleted": ok, "id": turn_id}


@app.delete("/api/history")
def clear_history():
    ok = engine.clear_history()
    return {"cleared": ok}


@app.get("/api/knowledge")
def list_knowledge():
    return {
        "vectorDb": engine.vector_backend,
        "documentCount": len(KNOWLEDGE_DOCS),
        "chunkCount": len(engine.chunk_records),
        "documents": [
            {
                "id": d["id"],
                "title": d["title"],
                "category": d["category"],
                "organization": d["organization"],
                "year": d["year"],
                "sdgs": d["sdgs"],
                "url": d["url"],
            }
            for d in KNOWLEDGE_DOCS
        ],
    }
