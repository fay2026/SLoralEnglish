/**
 * localStorage utility functions for managing recordings
 */

import { Recording } from './types';

const STORAGE_KEY = 'sloral_recordings';

/**
 * Get all recordings from localStorage
 */
export function getRecordings(): Recording[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
}

/**
 * Save a new recording to localStorage
 */
export function saveRecording(recording: Recording): boolean {
  try {
    const recordings = getRecordings();
    recordings.unshift(recording); // Add to beginning
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recordings));
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
  }
}

/**
 * Delete a recording by ID
 */
export function deleteRecording(id: string): boolean {
  try {
    const recordings = getRecordings();
    const filtered = recordings.filter(r => r.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error deleting from localStorage:', error);
    return false;
  }
}

/**
 * Get a single recording by ID
 */
export function getRecordingById(id: string): Recording | null {
  const recordings = getRecordings();
  return recordings.find(r => r.id === id) || null;
}

/**
 * Clear all recordings
 */
export function clearAllRecordings(): boolean {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
}

/**
 * Get storage size in bytes
 */
export function getStorageSize(): number {
  if (typeof window === 'undefined') return 0;
  
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? new Blob([data]).size : 0;
  } catch (error) {
    return 0;
  }
}

