export type Language = 'en' | 'te' | 'hi';

export type PageId =
  | 'overview'
  | 'assistant'
  | 'sdgs'
  | 'recommendations'
  | 'calculator'
  | 'sustainability'
  | 'history'
  | 'sources'
  | 'settings';

export type SdgNumber = 4 | 6 | 7 | 11 | 12 | 13;

export interface SdgTarget {
  code: string;
  title: string;
  description: string;
}

export interface SdgDefinition {
  number: SdgNumber;
  title: string;
  shortTitle: string;
  color: string;
  bgTint: string;
  textColor: string;
  borderColor: string;
  officialDescription: string;
  environmentalRelevance: string;
  targets: SdgTarget[];
  topics: string[];
  exampleActions: string[];
  sourceIds: string[];
}

export interface KnowledgeSource {
  id: string;
  title: string;
  organization: string;
  year: number;
  category: 'Policy & SDGs' | 'Climate Science' | 'Water & Sanitation' | 'Clean Energy' | 'Circular Economy' | 'Urban Sustainability' | 'Education';
  url: string;
  summary: string;
  sdgs: SdgNumber[];
  keyDataPoints: string[];
  evidenceLevel: 'Primary Official' | 'Peer-Reviewed Assessment' | 'Government Standard';
}

export type Difficulty = 'Easy' | 'Moderate' | 'Advanced';

export interface Recommendation {
  id: string;
  title: string;
  explanation: string;
  whyRelevant: string;
  category: 'Water' | 'Energy' | 'Waste' | 'Mobility' | 'Education' | 'Food & Consumption' | 'Climate';
  sdgs: SdgNumber[];
  expectedBenefit: {
    label: string;
    co2KgPerYear?: number;
    waterLitersPerYear?: number;
    energyKwhPerYear?: number;
    disclaimer: string;
  };
  difficulty: Difficulty;
  estimatedCost: string;
  feasibilityScore: number;
  impactScore: number;
  evidenceLevel: 'High' | 'Moderate';
  actionSteps: string[];
  sourceIds: string[];
  tags: string[];
}

export interface ImpactEstimate {
  co2KgPerYear?: number;
  waterLitersPerYear?: number;
  energyKwhPerYear?: number;
  note: string;
}

export interface CitationRef {
  sourceId: string;
  title: string;
  organization: string;
  url: string;
  year: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  language: Language;
  sdgs?: SdgNumber[];
  recommendations?: {
    title: string;
    detail: string;
    sdg: SdgNumber;
  }[];
  impactEstimate?: ImpactEstimate;
  citations?: CitationRef[];
  followUps?: string[];
  reasoningSteps?: string[];
  feedback?: 'up' | 'down' | null;
}

export interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  language: Language;
  sdgs: SdgNumber[];
  messages: ChatMessage[];
}

export interface SustainabilityActivity {
  id: string;
  title: string;
  category: Recommendation['category'] | 'Calculator Log';
  sdgs: SdgNumber[];
  completedAt: string;
  source: 'user-reported' | 'estimated';
  co2Kg?: number;
  waterLiters?: number;
  energyKwh?: number;
  note?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  location: string;
  householdSize: number;
  homeType: 'Apartment' | 'Independent House' | 'Student Hostel' | 'Shared Flat';
  electricityTariffInr: number;
  interests: Recommendation['category'][];
  selectedGoals: SdgNumber[];
  environmentalConcerns: string[];
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}
