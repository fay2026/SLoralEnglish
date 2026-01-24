/**
 * Type definitions for SLoralEnglish application
 */

export type ErrorType = 'grammar' | 'vocabulary' | 'pronunciation' | 'structure';

export interface ErrorItem {
  type: ErrorType;
  original: string;
  corrected: string;
  explanation: string;
  position?: number;
}

export interface Recording {
  id: string;
  date: string;
  duration: number;
  originalText: string;
  correctedText: string;
  errors: ErrorItem[];
  audioUrl?: string;
}

export interface AudioRecorderState {
  isRecording: boolean;
  isPaused: boolean;
  duration: number;
  audioBlob: Blob | null;
}

export interface TranscriptionResponse {
  success: boolean;
  text?: string;
  error?: string;
}

export interface CorrectionResponse {
  success: boolean;
  correctedText?: string;
  errors?: ErrorItem[];
  error?: string;
}

export interface VocabularyItem {
  id: string;
  word: string;                    // The word itself (e.g., "symbol")
  notes: string;                   // User's notes/translation
  contextSentence: string;         // The sentence where word was found
  addedDate: string;
  practiceCount: number;
  lastPracticed?: string;
  mastered: boolean;
}

export interface ConfusingWord {
  word: string;                    // The word (e.g., "see")
  pronunciation: string;           // Pronunciation guide (e.g., "/siː/")
}

export interface ConfusingWordsGroup {
  id: string;
  words: ConfusingWord[];          // Array of 2+ confusing words
  notes: string;                   // User's notes about differences
  addedDate: string;
  practiceCount: number;
  lastPracticed?: string;
  mastered: boolean;
}
