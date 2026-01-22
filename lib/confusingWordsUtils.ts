/**
 * Storage and utility functions for managing confusing words
 */

import { ConfusingWordsGroup } from './types';

const STORAGE_KEY = 'sloral_confusing_words';

/**
 * Get all confusing word groups from localStorage
 */
export function getConfusingWordsGroups(): ConfusingWordsGroup[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading confusing words from localStorage:', error);
    return [];
  }
}

/**
 * Save a new confusing words group
 */
export function saveConfusingWordsGroup(group: ConfusingWordsGroup): boolean {
  try {
    const groups = getConfusingWordsGroups();
    groups.unshift(group); // Add to beginning
    localStorage.setItem(STORAGE_KEY, JSON.stringify(groups));
    return true;
  } catch (error) {
    console.error('Error saving confusing words group:', error);
    return false;
  }
}

/**
 * Update an existing confusing words group
 */
export function updateConfusingWordsGroup(updatedGroup: ConfusingWordsGroup): boolean {
  try {
    const groups = getConfusingWordsGroups();
    const index = groups.findIndex(g => g.id === updatedGroup.id);
    if (index !== -1) {
      groups[index] = updatedGroup;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(groups));
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error updating confusing words group:', error);
    return false;
  }
}

/**
 * Delete a confusing words group by ID
 */
export function deleteConfusingWordsGroup(id: string): boolean {
  try {
    const groups = getConfusingWordsGroups();
    const filtered = groups.filter(g => g.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error deleting confusing words group:', error);
    return false;
  }
}

/**
 * Mark a group as practiced
 */
export function markGroupAsPracticed(id: string): boolean {
  try {
    const groups = getConfusingWordsGroups();
    const group = groups.find(g => g.id === id);
    if (group) {
      group.practiceCount++;
      group.lastPracticed = new Date().toISOString();
      return updateConfusingWordsGroup(group);
    }
    return false;
  } catch (error) {
    console.error('Error marking group as practiced:', error);
    return false;
  }
}

/**
 * Toggle mastered status
 */
export function toggleMastered(id: string): boolean {
  try {
    const groups = getConfusingWordsGroups();
    const group = groups.find(g => g.id === id);
    if (group) {
      group.mastered = !group.mastered;
      return updateConfusingWordsGroup(group);
    }
    return false;
  } catch (error) {
    console.error('Error toggling mastered status:', error);
    return false;
  }
}
