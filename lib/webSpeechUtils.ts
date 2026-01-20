/**
 * Web Speech API utilities (100% FREE - runs in browser!)
 * Alternative to Azure Speech API
 */

/**
 * Check if Web Speech API is supported
 */
export function isWebSpeechSupported(): boolean {
  return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
}

/**
 * Create a speech recognition instance
 */
export function createSpeechRecognizer(): SpeechRecognition | null {
  if (!isWebSpeechSupported()) return null;

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognizer = new SpeechRecognition();

  // Configure for best results
  recognizer.continuous = false; // Stop after user finishes
  recognizer.interimResults = false; // Only final results
  recognizer.lang = 'en-US'; // English
  recognizer.maxAlternatives = 1;

  return recognizer;
}

/**
 * Transcribe audio using Web Speech API (FREE!)
 */
export async function transcribeWithWebSpeech(
  mediaStream: MediaStream
): Promise<string> {
  return new Promise((resolve, reject) => {
    const recognizer = createSpeechRecognizer();

    if (!recognizer) {
      reject(new Error('Web Speech API not supported in this browser'));
      return;
    }

    recognizer.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      resolve(transcript);
    };

    recognizer.onerror = (event) => {
      reject(new Error(`Speech recognition error: ${event.error}`));
    };

    recognizer.onend = () => {
      // If no result was received, reject
      reject(new Error('No speech detected'));
    };

    // Start recognition
    recognizer.start();
  });
}

/**
 * Real-time transcription with interim results
 */
export function createRealtimeRecognizer(
  onInterim: (text: string) => void,
  onFinal: (text: string) => void,
  onError: (error: string) => void
): SpeechRecognition | null {
  const recognizer = createSpeechRecognizer();
  
  if (!recognizer) return null;

  recognizer.continuous = true;
  recognizer.interimResults = true;

  recognizer.onresult = (event) => {
    let interimTranscript = '';
    let finalTranscript = '';

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        finalTranscript += transcript + ' ';
      } else {
        interimTranscript += transcript;
      }
    }

    if (interimTranscript) {
      onInterim(interimTranscript);
    }
    if (finalTranscript) {
      onFinal(finalTranscript);
    }
  };

  recognizer.onerror = (event) => {
    onError(event.error);
  };

  return recognizer;
}

// TypeScript declarations for Web Speech API
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
}

interface SpeechRecognitionEvent extends Event {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
  length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message: string;
}

