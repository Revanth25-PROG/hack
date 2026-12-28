import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { RECOMMENDATIONS } from '../data/recommendations';
import { generateGroundedResponse } from '../data/aiKnowledgeEngine';
import type {
  AppNotification,
  Conversation,
  Language,
  PageId,
  Recommendation,
  SdgNumber,
  SustainabilityActivity,
  UserProfile,
} from '../types';

const STORAGE_KEY = 'ecoassist-ai-state-v1';

interface PersistedState {
  profile: UserProfile;
  language: Language;
  demoMode: boolean;
  conversations: Conversation[];
  activeConversationId: string | null;
  completedRecIds: string[];
  savedRecIds: string[];
  activities: SustainabilityActivity[];
  notifications: AppNotification[];
}

const DEFAULT_PROFILE: UserProfile = {
  name: 'Aarav',
  email: 'aarav@ecoassist.local',
  role: 'Sustainability Learner',
  location: 'Hyderabad, India',
  householdSize: 3,
  homeType: 'Apartment',
  electricityTariffInr: 7.5,
  interests: ['Water', 'Energy', 'Waste', 'Climate'],
  selectedGoals: [6, 7, 12, 13],
  environmentalConcerns: ['Summer heat & electricity bills', 'Plastic packaging', 'Water scarcity'],
};

const DEFAULT_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n1',
    title: 'Welcome to EcoAssist AI',
    message: 'Impact metrics start at zero for new accounts. Toggle Sample Data in Overview or Settings to preview charts.',
    time: 'Just now',
    read: false,
  },
  {
    id: 'n2',
    title: 'Knowledge Base Updated',
    message: 'UN SDG Targets (4, 6, 7, 11, 12, 13) and CEA India grid factor references are active.',
    time: 'Today',
    read: false,
  },
];

export const DEMO_ACTIVITIES: SustainabilityActivity[] = [
  {
    id: 'demo-1',
    title: 'Set AC thermostat to 25°C with ceiling fan (Sample)',
    category: 'Energy',
    sdgs: [7, 13],
    completedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    source: 'estimated',
    co2Kg: 15.8,
    energyKwh: 21.7,
    note: 'Sample demo entry based on BEE India advisory.',
  },
  {
    id: 'demo-2',
    title: 'Installed low-flow kitchen tap aerator (Sample)',
    category: 'Water',
    sdgs: [6, 12],
    completedAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    source: 'estimated',
    waterLiters: 480,
    co2Kg: 2.1,
    note: 'Sample demo entry based on EPA WaterSense estimate.',
  },
  {
    id: 'demo-3',
    title: 'Carried reusable tote & bottle all week (Sample)',
    category: 'Waste',
    sdgs: [12, 11],
    completedAt: new Date(Date.now() - 86400000 * 6).toISOString(),
    source: 'user-reported',
    co2Kg: 0.9,
    note: 'Sample demo entry.',
  },
  {
    id: 'demo-4',
    title: 'Replaced 4 CFL bulbs with 9W LEDs (Sample)',
    category: 'Energy',
    sdgs: [7, 13],
    completedAt: new Date(Date.now() - 86400000 * 9).toISOString(),
    source: 'estimated',
    energyKwh: 12.4,
    co2Kg: 9.0,
    note: 'Sample demo entry.',
  },
  {
    id: 'demo-5',
    title: 'Replaced 2 short car errands with metro/walk (Sample)',
    category: 'Mobility',
    sdgs: [11, 13],
    completedAt: new Date(Date.now() - 86400000 * 11).toISOString(),
    source: 'estimated',
    co2Kg: 8.4,
    note: 'Sample demo entry.',
  },
  {
    id: 'demo-6',
    title: 'Completed 1-week home sustainability audit (Sample)',
    category: 'Education',
    sdgs: [4, 12, 13],
    completedAt: new Date(Date.now() - 86400000 * 14).toISOString(),
    source: 'user-reported',
    note: 'Sample demo entry.',
  },
];

function createDefaultState(): PersistedState {
  return {
    profile: DEFAULT_PROFILE,
    language: 'te',
    demoMode: false,
    conversations: [],
    activeConversationId: null,
    completedRecIds: [],
    savedRecIds: [],
    activities: [],
    notifications: DEFAULT_NOTIFICATIONS,
  };
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...createDefaultState(),
      ...parsed,
      profile: {
        ...DEFAULT_PROFILE,
        ...(parsed.profile ?? {}),
      },
    };
  } catch {
    return createDefaultState();
  }
}

interface AppContextValue {
  page: PageId;
  setPage: (p: PageId) => void;
  selectedSdg: SdgNumber | null;
  setSelectedSdg: (sdg: SdgNumber | null) => void;
  globalSearch: string;
  setGlobalSearch: (s: string) => void;
  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => void;
  language: Language;
  setLanguage: (l: Language) => void;
  demoMode: boolean;
  setDemoMode: (v: boolean) => void;
  conversations: Conversation[];
  activeConversation: Conversation | null;
  startNewConversation: (navigate?: boolean) => void;
  openConversation: (id: string) => void;
  deleteConversation: (id: string) => void;
  clearActiveConversation: () => void;
  sendMessage: (text: string) => Promise<void>;
  apiStatus: {
    configured: boolean;
    provider: string;
    model: string;
    vectorDb?: string;
    knowledgeChunks?: number;
    historyTurns?: number;
  };
  setMessageFeedback: (convId: string, msgId: string, fb: 'up' | 'down') => void;
  completedRecIds: string[];
  savedRecIds: string[];
  toggleCompleteRec: (rec: Recommendation) => void;
  toggleSaveRec: (recId: string) => void;
  activities: SustainabilityActivity[];
  visibleActivities: SustainabilityActivity[];
  addActivity: (act: Omit<SustainabilityActivity, 'id' | 'completedAt'>) => void;
  removeActivity: (id: string) => void;
  totals: {
    co2Kg: number;
    waterLiters: number;
    energyKwh: number;
    actionsCount: number;
    isSampleData: boolean;
  };
  notifications: AppNotification[];
  markAllNotificationsRead: () => void;
  resetAllData: () => void;
  exportAllData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadState);
  const [page, setPage] = useState<PageId>('overview');
  const [selectedSdg, setSelectedSdg] = useState<SdgNumber | null>(null);
  const [globalSearch, setGlobalSearch] = useState('');
  const [apiStatus, setApiStatus] = useState<{
    configured: boolean;
    provider: string;
    model: string;
    vectorDb?: string;
    knowledgeChunks?: number;
    historyTurns?: number;
  }>({ configured: false, provider: 'local', model: 'local-grounded-engine' });

  useEffect(() => {
    fetch('/api/status')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data.provider === 'string') {
          setApiStatus({
            configured: Boolean(data.configured),
            provider: data.provider,
            model: String(data.model || 'local-grounded-engine'),
            vectorDb: typeof data.vectorDb === 'string' ? data.vectorDb : undefined,
            knowledgeChunks: typeof data.knowledgeChunks === 'number' ? data.knowledgeChunks : undefined,
            historyTurns: typeof data.historyTurns === 'number' ? data.historyTurns : undefined,
          });
        }
      })
      .catch(() => {
        // stay on local status when backend is offline
      });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const activeConversation = useMemo(
    () => state.conversations.find((c) => c.id === state.activeConversationId) ?? null,
    [state.conversations, state.activeConversationId],
  );

  const visibleActivities = useMemo(() => {
    if (state.activities.length > 0) return state.activities;
    if (state.demoMode) return DEMO_ACTIVITIES;
    return [];
  }, [state.activities, state.demoMode]);

  const totals = useMemo(() => {
    const isSampleData = state.activities.length === 0 && state.demoMode;
    let co2Kg = 0;
    let waterLiters = 0;
    let energyKwh = 0;
    for (const act of visibleActivities) {
      co2Kg += act.co2Kg ?? 0;
      waterLiters += act.waterLiters ?? 0;
      energyKwh += act.energyKwh ?? 0;
    }
    return {
      co2Kg: Math.round(co2Kg * 10) / 10,
      waterLiters: Math.round(waterLiters),
      energyKwh: Math.round(energyKwh * 10) / 10,
      actionsCount: visibleActivities.length,
      isSampleData,
    };
  }, [visibleActivities, state.activities.length, state.demoMode]);

  const updateProfile = (patch: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const setLanguage = (language: Language) => {
    setState((prev) => ({ ...prev, language }));
  };

  const setDemoMode = (demoMode: boolean) => {
    setState((prev) => ({ ...prev, demoMode }));
  };

  const startNewConversation = (navigate = true) => {
    setState((prev) => ({ ...prev, activeConversationId: null }));
    if (navigate) setPage('assistant');
  };

  const openConversation = (id: string) => {
    setState((prev) => ({ ...prev, activeConversationId: id }));
    setPage('assistant');
  };

  const deleteConversation = (id: string) => {
    setState((prev) => ({
      ...prev,
      conversations: prev.conversations.filter((c) => c.id !== id),
      activeConversationId: prev.activeConversationId === id ? null : prev.activeConversationId,
    }));
  };

  const clearActiveConversation = () => {
    setState((prev) => {
      if (!prev.activeConversationId) return prev;
      return {
        ...prev,
        conversations: prev.conversations.filter((c) => c.id !== prev.activeConversationId),
        activeConversationId: null,
      };
    });
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now = new Date().toISOString();
    const userMsg = {
      id: `msg-${Date.now()}-u`,
      role: 'user' as const,
      content: trimmed,
      timestamp: now,
      language: state.language,
    };

    const existingConv = state.conversations.find((c) => c.id === state.activeConversationId);
    const convId = existingConv?.id ?? `conv-${Date.now()}`;

    // Append user message immediately for responsive UX
    setState((prev) => {
      const existing = prev.conversations.find((c) => c.id === convId);
      if (existing) {
        const updated: Conversation = {
          ...existing,
          updatedAt: now,
          language: prev.language,
          messages: [...existing.messages, userMsg],
        };
        return {
          ...prev,
          conversations: [updated, ...prev.conversations.filter((c) => c.id !== existing.id)],
        };
      }
      const newConv: Conversation = {
        id: convId,
        title: trimmed.length > 56 ? `${trimmed.slice(0, 56)}…` : trimmed,
        createdAt: now,
        updatedAt: now,
        language: prev.language,
        sdgs: [],
        messages: [userMsg],
      };
      return {
        ...prev,
        activeConversationId: newConv.id,
        conversations: [newConv, ...prev.conversations],
      };
    });

    // Try server-side xAI Grok / Groq API proxy first, fallback cleanly to local engine
    let aiMsg = generateGroundedResponse(trimmed, state.language);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          language: state.language,
          history: (existingConv?.messages ?? []).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (!data.fallback && data.reply?.content) {
          aiMsg = {
            id: data.historyTurnId || `msg-${Date.now()}-a`,
            role: 'assistant',
            content: data.reply.content,
            timestamp: new Date().toISOString(),
            language: state.language,
            sdgs: data.reply.sdgs,
            recommendations: data.reply.recommendations,
            impactEstimate: data.reply.impactEstimate,
            citations: data.reply.citations,
            followUps: data.reply.followUps,
            reasoningSteps: data.reply.reasoningSteps,
            feedback: null,
          };
        }
      }
    } catch {
      // keep local grounded fallback
    }

    setState((prev) => ({
      ...prev,
      conversations: prev.conversations.map((c) =>
        c.id !== convId
          ? c
          : {
              ...c,
              updatedAt: new Date().toISOString(),
              sdgs: Array.from(new Set([...c.sdgs, ...(aiMsg.sdgs ?? [])])),
              messages: [...c.messages, aiMsg],
            },
      ),
    }));
  };

  const setMessageFeedback = (convId: string, msgId: string, fb: 'up' | 'down') => {
    setState((prev) => ({
      ...prev,
      conversations: prev.conversations.map((c) =>
        c.id !== convId
          ? c
          : {
              ...c,
              messages: c.messages.map((m) =>
                m.id !== msgId ? m : { ...m, feedback: m.feedback === fb ? null : fb },
              ),
            },
      ),
    }));
  };

  const toggleCompleteRec = (rec: Recommendation) => {
    setState((prev) => {
      const isDone = prev.completedRecIds.includes(rec.id);
      if (isDone) {
        return {
          ...prev,
          completedRecIds: prev.completedRecIds.filter((id) => id !== rec.id),
          activities: prev.activities.filter((a) => a.id !== `rec-act-${rec.id}`),
        };
      }
      // Log monthly prorated estimate clearly marked as estimated
      const newActivity: SustainabilityActivity = {
        id: `rec-act-${rec.id}`,
        title: rec.title,
        category: rec.category,
        sdgs: rec.sdgs,
        completedAt: new Date().toISOString(),
        source: 'estimated',
        co2Kg: rec.expectedBenefit.co2KgPerYear
          ? Math.round((rec.expectedBenefit.co2KgPerYear / 12) * 10) / 10
          : undefined,
        waterLiters: rec.expectedBenefit.waterLitersPerYear
          ? Math.round(rec.expectedBenefit.waterLitersPerYear / 12)
          : undefined,
        energyKwh: rec.expectedBenefit.energyKwhPerYear
          ? Math.round((rec.expectedBenefit.energyKwhPerYear / 12) * 10) / 10
          : undefined,
        note: 'Estimated monthly prorated share from completed recommendation.',
      };
      return {
        ...prev,
        completedRecIds: [...prev.completedRecIds, rec.id],
        activities: [newActivity, ...prev.activities],
      };
    });
  };

  const toggleSaveRec = (recId: string) => {
    setState((prev) => ({
      ...prev,
      savedRecIds: prev.savedRecIds.includes(recId)
        ? prev.savedRecIds.filter((id) => id !== recId)
        : [...prev.savedRecIds, recId],
    }));
  };

  const addActivity = (act: Omit<SustainabilityActivity, 'id' | 'completedAt'>) => {
    const newAct: SustainabilityActivity = {
      ...act,
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      completedAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      activities: [newAct, ...prev.activities],
    }));
  };

  const removeActivity = (id: string) => {
    setState((prev) => {
      const recId = id.startsWith('rec-act-') ? id.replace('rec-act-', '') : null;
      return {
        ...prev,
        activities: prev.activities.filter((a) => a.id !== id),
        completedRecIds:
          recId && RECOMMENDATIONS.some((r) => r.id === recId)
            ? prev.completedRecIds.filter((rid) => rid !== recId)
            : prev.completedRecIds,
      };
    });
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const resetAllData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(createDefaultState());
    setSelectedSdg(null);
    setGlobalSearch('');
  };

  const exportAllData = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ecoassist-ai-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const value: AppContextValue = {
    page,
    setPage,
    selectedSdg,
    setSelectedSdg,
    globalSearch,
    setGlobalSearch,
    profile: state.profile,
    updateProfile,
    language: state.language,
    setLanguage,
    demoMode: state.demoMode,
    setDemoMode,
    conversations: state.conversations,
    activeConversation,
    startNewConversation,
    openConversation,
    deleteConversation,
    clearActiveConversation,
    sendMessage,
    apiStatus,
    setMessageFeedback,
    completedRecIds: state.completedRecIds,
    savedRecIds: state.savedRecIds,
    toggleCompleteRec,
    toggleSaveRec,
    activities: state.activities,
    visibleActivities,
    addActivity,
    removeActivity,
    totals,
    notifications: state.notifications,
    markAllNotificationsRead,
    resetAllData,
    exportAllData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
