/**
 * Vocabulary storage utilities for managing vocabulary items in localStorage
 */

import { VocabularyItem } from './types';

const VOCABULARY_STORAGE_KEY = 'sloralenglish_vocabulary';

/**
 * Get all vocabulary items from localStorage
 */
export function getVocabulary(): VocabularyItem[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(VOCABULARY_STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch (error) {
    console.error('Error reading vocabulary from localStorage:', error);
    return [];
  }
}

/**
 * Save a new vocabulary item
 */
export function saveVocabularyItem(item: VocabularyItem): void {
  if (typeof window === 'undefined') return;
  
  try {
    const vocabulary = getVocabulary();
    
    // Check if word already exists
    const existingIndex = vocabulary.findIndex(v => 
      v.word.toLowerCase() === item.word.toLowerCase()
    );
    
    if (existingIndex >= 0) {
      // Update existing item
      vocabulary[existingIndex] = item;
    } else {
      // Add new item
      vocabulary.unshift(item); // Add to beginning
    }
    
    localStorage.setItem(VOCABULARY_STORAGE_KEY, JSON.stringify(vocabulary));
  } catch (error) {
    console.error('Error saving vocabulary item:', error);
  }
}

/**
 * Remove a vocabulary item by id
 */
export function removeVocabularyItem(id: string): void {
  if (typeof window === 'undefined') return;
  
  try {
    const vocabulary = getVocabulary();
    const filtered = vocabulary.filter(item => item.id !== id);
    localStorage.setItem(VOCABULARY_STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error removing vocabulary item:', error);
  }
}

/**
 * Update practice count and last practiced date
 */
export function updatePracticeStatus(id: string): void {
  if (typeof window === 'undefined') return;
  
  try {
    const vocabulary = getVocabulary();
    const item = vocabulary.find(v => v.id === id);
    
    if (item) {
      item.practiceCount += 1;
      item.lastPracticed = new Date().toISOString();
      
      // Auto-mark as mastered after 5 practices
      if (item.practiceCount >= 5) {
        item.mastered = true;
      }
      
      localStorage.setItem(VOCABULARY_STORAGE_KEY, JSON.stringify(vocabulary));
    }
  } catch (error) {
    console.error('Error updating practice status:', error);
  }
}

/**
 * Toggle mastered status
 */
export function toggleMastered(id: string): void {
  if (typeof window === 'undefined') return;
  
  try {
    const vocabulary = getVocabulary();
    const item = vocabulary.find(v => v.id === id);
    
    if (item) {
      item.mastered = !item.mastered;
      localStorage.setItem(VOCABULARY_STORAGE_KEY, JSON.stringify(vocabulary));
    }
  } catch (error) {
    console.error('Error toggling mastered status:', error);
  }
}

/**
 * Clear all vocabulary items
 */
export function clearVocabulary(): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(VOCABULARY_STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing vocabulary:', error);
  }
}

/**
 * Check if a word already exists in vocabulary
 */
export function isWordInVocabulary(word: string): boolean {
  const vocabulary = getVocabulary();
  return vocabulary.some(item => 
    item.word.toLowerCase() === word.toLowerCase()
  );
}

