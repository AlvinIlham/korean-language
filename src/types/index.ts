// Component Props Types
export interface SearchResult {
  id: string;
  term: string;
  translation: string;
  type: "en-ko" | "ko-en";
}

export interface AITutorMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface SpeakingPracticeResult {
  transcript: string;
  confidence: number;
  feedback?: string;
}
