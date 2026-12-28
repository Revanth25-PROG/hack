import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Bot,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Globe,
  Leaf,
  Loader2,
  MessageSquarePlus,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Square,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LANGUAGE_OPTIONS, UI_COPY } from '../data/i18n';
import { useApp } from '../store/useAppStore';
import type { ChatMessage, Language } from '../types';
import { SdgBadge } from './SdgBadge';

function renderRichText(text: string) {
  // Simple safe markdown renderer for bold & line breaks/bullets
  return text.split('\n').map((line, i) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={i} className="h-2" />;

    const parts = trimmed.split(/(\*\*.*?\*\*)/g).map((seg, j) => {
      if (seg.startsWith('**') && seg.endsWith('**')) {
        return (
          <strong key={j} className="font-semibold text-[#172B24]">
            {seg.slice(2, -2)}
          </strong>
        );
      }
      return <span key={j}>{seg}</span>;
    });

    if (trimmed.startsWith('- ')) {
      return (
        <div key={i} className="flex items-start gap-2 pl-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] mt-2 shrink-0" />
          <span>{parts.slice(0).map((p, k) => (k === 0 && typeof p.props.children === 'string' ? <span key={k}>{p.props.children.replace(/^-\s/, '')}</span> : p))}</span>
        </div>
      );
    }

    return (
      <p key={i} className="leading-relaxed">
        {parts}
      </p>
    );
  });
}

function ReasoningAccordion({ steps }: { steps: string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mb-3 rounded-xl border border-slate-100 bg-[#F8FAFC] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-3 py-2 text-[11px] font-medium text-[#64748B] hover:text-[#15803D] cursor-pointer"
      >
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#16A34A]" />
          Agentic RAG trace ({steps.length} steps)
        </span>
        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>
      {open && (
        <ol className="px-3 pb-2.5 space-y-1 text-[11px] text-[#64748B] border-t border-slate-100 pt-2">
          {steps.map((step, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="font-semibold text-[#15803D]">{i + 1}.</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

const SPEECH_LANG_MAP: Record<Language, string> = {
  en: 'en-IN',
  te: 'te-IN',
  hi: 'hi-IN',
};

function stripMarkdownForSpeech(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\([^)]{35,}\)/g, '')
    .replace(/^[-•*]\s*/gm, '')
    .replace(/^\d+[.)]\s*/gm, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/**
 * Extracts only concise main points for voice readout so speech never reads
 * entire long paragraphs.
 */
function extractMainPointsForSpeech(text: string, maxPoints = 4): string {
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  // Prefer bullet points or numbered key points
  const bulletLines = lines.filter(
    (l) => /^[-•*]\s+/.test(l) || /^\d+[.)]\s+/.test(l),
  );

  let selected: string[] = [];
  if (bulletLines.length > 0) {
    selected = bulletLines
      .slice(0, maxPoints)
      .map((l) => {
        const clean = stripMarkdownForSpeech(l);
        // Keep only the first short clause/sentence of each bullet
        const shortPart = clean.split(/[:–—]|(?<=[.!?।])\s+/)[0]?.trim() || clean;
        return shortPart.length > 110 ? `${shortPart.slice(0, 110).trim()}` : shortPart;
      })
      .filter(Boolean);
  } else {
    // Fallback: first 2–3 short sentences only
    const cleanAll = stripMarkdownForSpeech(text.replace(/\n+/g, '. '));
    selected = cleanAll
      .split(/(?<=[.!?।])\s+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 3);
  }

  return selected.join('. ');
}

interface SpeechRecognitionResultEventLike {
  results: {
    [index: number]: {
      [index: number]: { transcript: string };
    };
    length: number;
  };
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionResultEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

export function AssistantPage() {
  const {
    language,
    setLanguage,
    activeConversation,
    sendMessage,
    apiStatus,
    startNewConversation,
    clearActiveConversation,
    setMessageFeedback,
    setPage,
    setSelectedSdg,
  } = useApp();

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [voiceReplyEnabled, setVoiceReplyEnabled] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const lastSpokenIdRef = useRef<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const copy = UI_COPY[language];

  const messages = activeConversation?.messages ?? [];

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingMsgId(null);
  };

  const speakMessage = (msg: ChatMessage) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setVoiceError('Text-to-speech is not supported in this browser.');
      return;
    }
    window.speechSynthesis.cancel();
    const speechText = extractMainPointsForSpeech(msg.content, 4);
    const utterance = new SpeechSynthesisUtterance(speechText);
    const targetLang = SPEECH_LANG_MAP[msg.language || language] || 'te-IN';
    utterance.lang = targetLang;
    utterance.rate = msg.language === 'te' ? 0.95 : 1.0;

    // Pick a matching voice when available (e.g., Google తెలుగు / Microsoft Shruti for Telugu)
    const voices = window.speechSynthesis.getVoices();
    const isTelugu = (msg.language || language) === 'te';
    const exactMatch = voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase());
    const prefixMatch = voices.find((v) =>
      v.lang.toLowerCase().startsWith((msg.language || language).toLowerCase()),
    );
    const nameMatch = isTelugu
      ? voices.find((v) => /telugu|తెలుగు|shruti|mohan/i.test(v.name))
      : undefined;
    if (exactMatch) utterance.voice = exactMatch;
    else if (nameMatch) utterance.voice = nameMatch;
    else if (prefixMatch) utterance.voice = prefixMatch;

    if (isTelugu && !exactMatch && !nameMatch && !prefixMatch && voices.length > 0) {
      setVoiceError(
        'No Telugu voice installed on this device yet. Open EcoAssist AI in Microsoft Edge (built-in Telugu voice) or Chrome, or install Telugu speech pack in Windows Settings → Time & Language → Speech.',
      );
    }

    utterance.onend = () => setSpeakingMsgId(null);
    utterance.onerror = () => setSpeakingMsgId(null);
    setSpeakingMsgId(msg.id);
    window.speechSynthesis.speak(utterance);
  };

  const toggleVoiceInput = () => {
    setVoiceError(null);
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) {
      setVoiceError('Voice input requires Chrome or Edge (Web Speech API).');
      return;
    }
    try {
      stopSpeaking();
      const rec = new SR();
      rec.lang = SPEECH_LANG_MAP[language] || 'en-IN';
      rec.interimResults = false;
      rec.continuous = false;
      rec.onresult = (event) => {
        const idx = event.results.length - 1;
        const transcript = event.results[idx]?.[0]?.transcript?.trim();
        if (transcript) {
          setInput(transcript);
          void handleSend(transcript, true);
        }
      };
      rec.onerror = () => {
        setIsListening(false);
        setVoiceError('Could not capture voice. Check microphone permission.');
      };
      rec.onend = () => setIsListening(false);
      recognitionRef.current = rec;
      setIsListening(true);
      rec.start();
    } catch {
      setIsListening(false);
      setVoiceError('Microphone could not be started.');
    }
  };

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Auto-speak the latest assistant response when Voice Reply is turned on
  useEffect(() => {
    const last = messages[messages.length - 1];
    if (
      voiceReplyEnabled &&
      last &&
      last.role === 'assistant' &&
      last.id !== lastSpokenIdRef.current &&
      !loading
    ) {
      lastSpokenIdRef.current = last.id;
      speakMessage(last);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages.length, loading, voiceReplyEnabled]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, loading]);

  const handleSend = async (text?: string, fromVoice = false) => {
    const query = (text ?? input).trim();
    if (!query || loading) return;
    setVoiceError(null);
    if (!fromVoice) stopSpeaking();
    setInput('');
    setLoading(true);
    try {
      await sendMessage(query);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-7.5rem)] min-h-[560px] eco-card overflow-hidden animate-fade-in">
      {/* Assistant Header Toolbar */}
      <div className="px-4 sm:px-5 py-3 border-b border-[#E2E8F0] bg-white flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5 text-[#15803D]" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-[#172B24] truncate">
                {activeConversation ? activeConversation.title : 'EcoAssist AI Assistant'}
              </h2>
              <span
                className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-medium shrink-0 ${
                  apiStatus.vectorDb
                    ? 'bg-emerald-50 text-[#15803D] border-emerald-200'
                    : apiStatus.configured
                      ? 'bg-emerald-50 text-[#15803D] border-emerald-200'
                      : 'bg-slate-50 text-[#64748B] border-slate-200'
                }`}
              >
                {apiStatus.provider === 'groq' && apiStatus.configured
                  ? `Live Groq · ${apiStatus.model}${apiStatus.vectorDb ? ' · RAG' : ''}`
                  : apiStatus.provider === 'xai' && apiStatus.configured
                    ? `Live xAI Grok · ${apiStatus.model}${apiStatus.vectorDb ? ' · RAG' : ''}`
                    : apiStatus.vectorDb
                      ? `LangChain + ${apiStatus.vectorDb === 'chromadb-persistent' ? 'ChromaDB' : 'NLP RAG'} · ${apiStatus.knowledgeChunks ?? 0} chunks`
                      : 'Local Grounded Engine · Fallback'}
              </span>
            </div>
            <p className="text-[11px] text-[#64748B] truncate">
              Evidence-based guidance in English, తెలుగు, and हिन्दी · No fabricated citations
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex items-center">
            <Globe className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="h-8 pl-8 pr-3 rounded-lg border border-[#E2E8F0] text-xs font-medium leading-none text-[#172B24] bg-white cursor-pointer"
              aria-label="Chat language"
            >
              {LANGUAGE_OPTIONS.map((o) => (
                <option key={o.code} value={o.code}>
                  {o.nativeLabel}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={() => {
              if (voiceReplyEnabled) stopSpeaking();
              setVoiceReplyEnabled((v) => !v);
            }}
            className={`h-8 px-2.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition ${
              voiceReplyEnabled
                ? 'bg-emerald-50 border-emerald-200 text-[#15803D]'
                : 'border-[#E2E8F0] text-[#64748B] hover:bg-slate-50'
            }`}
            title={voiceReplyEnabled ? 'Auto voice reply is ON' : 'Auto voice reply is OFF'}
          >
            {voiceReplyEnabled ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">{voiceReplyEnabled ? 'Voice On' : 'Voice Off'}</span>
          </button>
          <button
            type="button"
            onClick={() => startNewConversation(false)}
            className="h-8 px-2.5 rounded-lg border border-[#E2E8F0] text-xs font-medium text-[#172B24] hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
            title={copy.newConversation}
          >
            <MessageSquarePlus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New</span>
          </button>
          {activeConversation && (
            <button
              type="button"
              onClick={clearActiveConversation}
              className="h-8 px-2.5 rounded-lg border border-[#E2E8F0] text-xs font-medium text-rose-600 hover:bg-rose-50 inline-flex items-center gap-1.5 cursor-pointer"
              title={copy.clearChat}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 bg-[#F8FAFC] space-y-5">
        {messages.length === 0 ? (
          <div className="max-w-2xl mx-auto py-4 sm:py-8 px-2 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#0F241C] text-[#84CC16] flex items-center justify-center mx-auto mb-3 shadow-sm">
              <Leaf className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-[#172B24]">
              How can I help you live more sustainably?
            </h3>
            <p className="text-sm text-[#64748B] mt-1.5 max-w-lg mx-auto">
              Ask in English, Telugu, or Hindi. Responses map directly to official UN SDGs (4, 6, 7,
              11, 12, 13) with transparent estimates and verified source citations.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-7 text-left">
              {copy.suggestedQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSend(q)}
                  className="p-3.5 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#16A34A] hover:shadow-sm transition flex items-start justify-between gap-2 group cursor-pointer"
                >
                  <span className="text-xs sm:text-[13px] font-medium text-[#172B24] leading-snug">
                    {q}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#15803D] shrink-0 mt-0.5 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg: ChatMessage) =>
            msg.role === 'user' ? (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-[85%] sm:max-w-[70%] rounded-2xl rounded-br-md bg-[#15803D] text-white px-4 py-3 text-sm leading-relaxed shadow-sm">
                  {msg.content}
                </div>
              </div>
            ) : (
              <div key={msg.id} className="flex items-start gap-3 max-w-[95%] sm:max-w-[85%]">
                <div className="w-8 h-8 rounded-xl bg-[#0F241C] text-[#84CC16] flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0 bg-white border border-[#E2E8F0] rounded-2xl rounded-tl-md p-4 shadow-sm">
                  {msg.reasoningSteps && msg.reasoningSteps.length > 0 && (
                    <ReasoningAccordion steps={msg.reasoningSteps} />
                  )}

                  <div className="text-sm text-[#172B24] space-y-1.5">
                    {renderRichText(msg.content)}
                  </div>

                  {/* SDG Tags */}
                  {msg.sdgs && msg.sdgs.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <div className="text-[11px] font-medium text-[#64748B] mb-2">
                        Related UN SDGs
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.sdgs.map((s) => (
                          <SdgBadge
                            key={s}
                            sdg={s}
                            onClick={() => {
                              setSelectedSdg(s);
                              setPage('sdgs');
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Practical Recommendations */}
                  {msg.recommendations && msg.recommendations.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <div className="text-[11px] font-medium text-[#64748B] mb-2">
                        Practical Recommendations
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {msg.recommendations.map((rec, i) => (
                          <div
                            key={i}
                            className="p-2.5 rounded-xl bg-[#F8FAFC] border border-slate-100"
                          >
                            <div className="text-xs font-semibold text-[#172B24] leading-snug">
                              {rec.title}
                            </div>
                            <p className="text-[11px] text-[#64748B] mt-1 leading-snug">
                              {rec.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Environmental Impact Estimate */}
                  {msg.impactEstimate && (
                    <div className="mt-4 rounded-xl bg-emerald-50/70 border border-emerald-200/80 p-3">
                      <div className="text-[11px] font-semibold text-[#15803D] mb-1.5">
                        Estimated Impact Range (Not Guaranteed)
                      </div>
                      <div className="flex flex-wrap gap-3 text-xs text-[#172B24] font-medium mb-1">
                        {msg.impactEstimate.waterLitersPerYear && (
                          <span>
                            ~{msg.impactEstimate.waterLitersPerYear.toLocaleString()} L water/yr
                          </span>
                        )}
                        {msg.impactEstimate.energyKwhPerYear && (
                          <span>
                            ~{msg.impactEstimate.energyKwhPerYear.toLocaleString()} kWh energy/yr
                          </span>
                        )}
                        {msg.impactEstimate.co2KgPerYear && (
                          <span>
                            ~{msg.impactEstimate.co2KgPerYear.toLocaleString()} kg CO₂/yr
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#166534]/85 leading-snug">
                        {msg.impactEstimate.note}
                      </p>
                    </div>
                  )}

                  {/* Verified Source Citations */}
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#64748B] mb-2">
                        <BookOpen className="w-3.5 h-3.5" />
                        Verified Source References
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {msg.citations.map((c) => (
                          <a
                            key={c.sourceId}
                            href={c.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 text-[11px] text-[#172B24] transition"
                          >
                            <span className="truncate max-w-[200px]">
                              {c.organization.split('(')[0].trim()} ({c.year})
                            </span>
                            <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Follow-ups */}
                  {msg.followUps && msg.followUps.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                      {msg.followUps.map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => handleSend(f)}
                          className="px-2.5 py-1 rounded-full bg-white border border-emerald-200 text-[11px] font-medium text-[#15803D] hover:bg-emerald-50 transition cursor-pointer"
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Feedback & Voice Replay Buttons */}
                  <div className="mt-3 pt-2 flex items-center justify-between text-[11px] text-slate-400">
                    <span>
                      {new Date(msg.timestamp).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          speakingMsgId === msg.id ? stopSpeaking() : speakMessage(msg)
                        }
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium hover:bg-emerald-50 cursor-pointer transition ${
                          speakingMsgId === msg.id
                            ? 'text-[#15803D] bg-emerald-50'
                            : 'text-slate-500 hover:text-[#15803D]'
                        }`}
                        aria-label={speakingMsgId === msg.id ? 'Stop speaking' : 'Listen to reply'}
                      >
                        {speakingMsgId === msg.id ? (
                          <>
                            <Square className="w-3 h-3 fill-current" />
                            <span>Stop</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Listen</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          activeConversation &&
                          setMessageFeedback(activeConversation.id, msg.id, 'up')
                        }
                        className={`p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer ${
                          msg.feedback === 'up' ? 'text-[#15803D] bg-emerald-50' : ''
                        }`}
                        aria-label="Helpful response"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          activeConversation &&
                          setMessageFeedback(activeConversation.id, msg.id, 'down')
                        }
                        className={`p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer ${
                          msg.feedback === 'down' ? 'text-rose-600 bg-rose-50' : ''
                        }`}
                        aria-label="Needs improvement"
                      >
                        <ThumbsDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ),
          )
        )}

        {loading && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#0F241C] text-[#84CC16] flex items-center justify-center shrink-0">
              <Loader2 className="w-4 h-4 animate-spin" />
            </div>
            <div className="rounded-2xl bg-white border border-[#E2E8F0] px-4 py-2.5 text-xs text-[#64748B]">
              Retrieving verified SDG sources &amp; structuring response…
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Composer */}
      <div className="p-3 sm:p-4 border-t border-[#E2E8F0] bg-white shrink-0">
        <div className="flex items-end gap-2.5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-2 focus-within:bg-white focus-within:border-[#16A34A] focus-within:ring-2 focus-within:ring-emerald-100 transition">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={2}
            placeholder={
              isListening
                ? `Listening in ${language === 'te' ? 'Telugu' : language === 'hi' ? 'Hindi' : 'English'}… speak now`
                : copy.chatPlaceholder
            }
            className="flex-1 resize-none bg-transparent px-2 py-1 text-sm text-[#172B24] placeholder:text-slate-400 focus:outline-none max-h-32"
          />
          <button
            type="button"
            onClick={toggleVoiceInput}
            disabled={loading}
            className={`h-10 w-10 rounded-xl inline-flex items-center justify-center transition cursor-pointer shrink-0 border ${
              isListening
                ? 'bg-rose-600 border-rose-600 text-white animate-pulse'
                : 'bg-white border-[#E2E8F0] text-[#172B24] hover:border-[#16A34A] hover:text-[#15803D]'
            }`}
            title={isListening ? 'Stop listening' : 'Speak your question'}
            aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => void handleSend()}
            disabled={!input.trim() || loading}
            className="h-10 px-4 rounded-xl bg-[#15803D] hover:bg-[#166534] disabled:bg-slate-200 disabled:text-slate-400 text-white text-sm font-medium inline-flex items-center gap-1.5 transition cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">{copy.send}</span>
          </button>
        </div>
        {voiceError ? (
          <p className="text-[11px] text-rose-600 mt-1.5 px-1">{voiceError}</p>
        ) : (
          <p className="text-[11px] text-[#64748B] mt-1.5 px-1">
            Press Enter to send, Shift+Enter for a new line, or click the mic to speak. Auto voice
            reply works in English, తెలుగు, and हिन्दी.
          </p>
        )}
      </div>
    </div>
  );
}
