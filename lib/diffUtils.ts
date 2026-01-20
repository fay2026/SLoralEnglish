/**
 * Text difference utility for highlighting changes
 */

import * as Diff from 'diff';

export interface TextDiff {
  value: string;
  added?: boolean;
  removed?: boolean;
}

/**
 * Compare two texts and return differences
 */
export function getTextDifferences(original: string, corrected: string): TextDiff[] {
  return Diff.diffWords(original, corrected);
}

/**
 * Highlight differences in HTML format
 */
export function highlightDifferences(original: string, corrected: string): {
  originalHtml: string;
  correctedHtml: string;
} {
  const diffs = getTextDifferences(original, corrected);
  
  let originalHtml = '';
  let correctedHtml = '';

  diffs.forEach((part) => {
    const escaped = escapeHtml(part.value);
    
    if (part.removed) {
      originalHtml += `<span class="bg-red-100 text-red-800 line-through">${escaped}</span>`;
    } else if (part.added) {
      correctedHtml += `<span class="bg-green-100 text-green-800">${escaped}</span>`;
    } else {
      originalHtml += escaped;
      correctedHtml += escaped;
    }
  });

  return { originalHtml, correctedHtml };
}

/**
 * Escape HTML special characters
 */
function escapeHtml(text: string): string {
  const map: { [key: string]: string } = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

/**
 * Calculate similarity percentage between two texts
 * Returns a more accurate score that accounts for word-level changes
 * Based on Levenshtein distance for better accuracy
 */
export function calculateSimilarity(original: string, corrected: string): number {
  // If texts are identical, return 100%
  if (original.trim() === corrected.trim()) {
    return 100;
  }
  
  const orig = original.trim();
  const corr = corrected.trim();
  
  // Use Levenshtein distance for character-level similarity
  const distance = levenshteinDistance(orig, corr);
  const maxLength = Math.max(orig.length, corr.length);
  
  // Calculate similarity as percentage
  const similarity = maxLength > 0 ? ((maxLength - distance) / maxLength) * 100 : 0;
  
  // Round to nearest integer
  return Math.round(similarity);
}

/**
 * Calculate Levenshtein distance between two strings
 * Returns the minimum number of single-character edits needed
 */
function levenshteinDistance(str1: string, str2: string): number {
  const m = str1.length;
  const n = str2.length;
  
  // Create a 2D array for dynamic programming
  const dp: number[][] = Array(m + 1)
    .fill(null)
    .map(() => Array(n + 1).fill(0));
  
  // Initialize base cases
  for (let i = 0; i <= m; i++) {
    dp[i][0] = i;
  }
  for (let j = 0; j <= n; j++) {
    dp[0][j] = j;
  }
  
  // Fill the dp table
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,     // deletion
          dp[i][j - 1] + 1,     // insertion
          dp[i - 1][j - 1] + 1  // substitution
        );
      }
    }
  }
  
  return dp[m][n];
}

