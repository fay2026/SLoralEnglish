/**
 * Text-to-Speech utilities using local audio files as primary source
 * Falls back to browser TTS if local audio is not available
 */

type AccentPreference = 'american' | 'british';

let accentPreference: AccentPreference = 'american'; // Default to American
let useLocalAudio = true; // Set to false to skip local audio and use browser TTS directly

/**
 * Get available voices and find best American male voice (for browser fallback)
 */
export function getAmericanMaleVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    return null;
  }

  const voices = window.speechSynthesis.getVoices();
  
  // Priority order for American male voices
  const priorities = [
    'Alex', // macOS American male
    'Microsoft David', // Windows American male
    'Google US English Male',
    'en-US-Male',
  ];

  // Try to find prioritized voices
  for (const priority of priorities) {
    const voice = voices.find(v => 
      v.name.includes(priority) || 
      (v.lang.includes('en-US') && v.name.toLowerCase().includes('male'))
    );
    if (voice) return voice;
  }

  // Fallback: any en-US voice
  const usVoice = voices.find(v => v.lang.includes('en-US'));
  if (usVoice) return usVoice;

  // Last resort: any English voice
  return voices.find(v => v.lang.startsWith('en')) || voices[0] || null;
}

// Track currently playing audio elements for stopping
let currentAudioElements: HTMLAudioElement[] = [];

/**
 * Set accent preference (American or British)
 */
export function setAccentPreference(accent: AccentPreference): void {
  accentPreference = accent;
}

/**
 * Get current accent preference
 */
export function getAccentPreference(): AccentPreference {
  return accentPreference;
}

/**
 * Speak a word using local audio files (primary), with browser TTS fallback
 */
export async function speakWord(
  word: string, 
  options: {
    rate?: number;  // 0.1 to 10 for browser TTS (not used for local audio)
    pitch?: number; // 0 to 2 for browser TTS (not used for local audio)
    volume?: number; // 0 to 1
    accent?: AccentPreference; // Override global accent preference
    onEnd?: () => void;
    onError?: (error: any) => void;
  } = {}
): Promise<void> {
  const effectiveAccent = options.accent || accentPreference;

  // Try local audio files first
  if (useLocalAudio) {
    try {
      const response = await fetch(
        `/api/local-audio?word=${encodeURIComponent(word)}&accent=${effectiveAccent}`,
        { method: 'GET' }
      );

      const data = await response.json();

      if (data.success && data.audioUrl) {
        // Play audio from the URL
        const audio = new Audio(data.audioUrl);
        
        // Track this audio element for stopping
        currentAudioElements.push(audio);
        
        // Remove from tracking when done
        const cleanup = () => {
          const index = currentAudioElements.indexOf(audio);
          if (index > -1) {
            currentAudioElements.splice(index, 1);
          }
        };
        
        if (options.volume !== undefined) {
          audio.volume = options.volume;
        }
        
        if (options.onEnd) {
          audio.onended = () => {
            cleanup();
            options.onEnd!();
          };
        } else {
          audio.onended = cleanup;
        }
        
        audio.onerror = () => {
          cleanup();
          console.warn('Local audio playback failed, falling back to browser TTS');
          // Fall through to browser TTS
          fallbackToBrowserTTS(word, options);
        };
        
        audio.play().catch(() => {
          cleanup();
          console.warn('Local audio play failed, falling back to browser TTS');
          fallbackToBrowserTTS(word, options);
        });
        
        return;
      } else {
        // If local audio not found, fall back to browser TTS
        console.warn('Local audio file not found, falling back to browser TTS:', data.error);
      }
    } catch (error) {
      console.warn('Local audio request failed, falling back to browser TTS:', error);
    }
  }

  // Fallback to browser TTS
  fallbackToBrowserTTS(word, options);
}

/**
 * Fallback to browser TTS
 */
function fallbackToBrowserTTS(
  word: string,
  options: {
    rate?: number;
    pitch?: number;
    volume?: number;
    onEnd?: () => void;
    onError?: (error: any) => void;
  }
): void {

  if (typeof window === 'undefined' || !window.speechSynthesis) {
    const error = 'Speech synthesis not supported';
    console.error(error);
    if (options.onError) options.onError(error);
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(word);
  
  // Set voice to American male (or British if preference is British)
  const voice = getAmericanMaleVoice();
  if (voice) {
    utterance.voice = voice;
  }

  // Set options (browser TTS uses different ranges)
  utterance.rate = options.rate ?? 1.0;
  utterance.pitch = options.pitch ?? 1.0;
  utterance.volume = options.volume ?? 1.0;
  utterance.lang = 'en-US';

  // Event handlers
  if (options.onEnd) {
    utterance.onend = options.onEnd;
  }
  
  if (options.onError) {
    utterance.onerror = options.onError;
  }

  window.speechSynthesis.speak(utterance);
}

/**
 * Speak multiple words in sequence with pauses
 */
export async function speakWordsSequence(
  words: string[],
  options: {
    rate?: number;
    pauseDuration?: number; // milliseconds between words
    onWordStart?: (word: string, index: number) => void;
    onComplete?: () => void;
  } = {}
): Promise<void> {
  const pauseDuration = options.pauseDuration ?? 800;

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    
    if (options.onWordStart) {
      options.onWordStart(word, i);
    }

    await new Promise<void>((resolve) => {
      speakWord(word, {
        rate: options.rate,
        onEnd: () => resolve(),
        onError: () => resolve() // Continue even if error
      });
    });

    // Pause between words
    if (i < words.length - 1) {
      await new Promise(resolve => setTimeout(resolve, pauseDuration));
    }
  }

  if (options.onComplete) {
    options.onComplete();
  }
}

/**
 * Stop any ongoing speech (both local audio and browser TTS)
 */
export function stopSpeaking(): void {
  // Stop all local audio elements
  currentAudioElements.forEach(audio => {
    audio.pause();
    audio.currentTime = 0;
  });
  currentAudioElements = [];
  
  // Stop browser TTS
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Check if speech synthesis is supported
 */
export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

/**
 * Initialize voices (needed on some browsers)
 */
export function initializeVoices(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      resolve();
      return;
    }

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      resolve();
      return;
    }

    window.speechSynthesis.onvoiceschanged = () => {
      resolve();
    };

    // Timeout after 1 second
    setTimeout(resolve, 1000);
  });
}
