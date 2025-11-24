// Database Types
export interface User {
  id: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface DictionaryEntry {
  id: string;
  english: string;
  korean: string;
  romanization: string;
  part_of_speech: "noun" | "verb" | "adjective" | "adverb" | "phrase" | "other";
  example_sentence_en?: string;
  example_sentence_ko?: string;
  category?: string;
  difficulty_level?: "beginner" | "intermediate" | "advanced";
  created_at: string;
}

export interface Bookmark {
  id: string;
  user_id: string;
  dictionary_entry_id: string;
  created_at: string;
  dictionary_entry?: DictionaryEntry;
}

export interface PhrasebookEntry {
  id: string;
  category:
    | "campus"
    | "dormitory"
    | "immigration"
    | "bank"
    | "transport"
    | "hospital";
  english: string;
  korean: string;
  romanization: string;
  audio_url?: string;
  created_at: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  words_learned: number;
  current_streak: number;
  longest_streak: number;
  level: "beginner" | "intermediate" | "advanced";
  last_activity_date: string;
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  id: string;
  user_id: string;
  role: "user" | "assistant";
  content: string;
  mode?: "chat" | "correction" | "conversation" | "explain";
  created_at: string;
}

export interface GrammarLesson {
  id: string;
  title: string;
  description: string;
  content: string;
  level: "beginner" | "intermediate" | "advanced";
  order: number;
  created_at: string;
}

export interface Quiz {
  id: string;
  lesson_id?: string;
  type: "multiple_choice" | "fill_blank" | "arrange" | "listening";
  question: string;
  options?: string[];
  correct_answer: string;
  explanation?: string;
  created_at: string;
}

export interface QuizResult {
  id: string;
  user_id: string;
  quiz_id: string;
  is_correct: boolean;
  user_answer: string;
  created_at: string;
}
