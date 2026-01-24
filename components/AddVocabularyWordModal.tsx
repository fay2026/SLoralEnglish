'use client';

import { useState } from 'react';
import { X, BookmarkPlus, Sparkles } from 'lucide-react';
import { VocabularyItem } from '@/lib/types';
import { saveVocabularyItem, isWordInVocabulary } from '@/lib/vocabularyUtils';
import { v4 as uuidv4 } from 'uuid';

interface AddVocabularyWordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
}

export default function AddVocabularyWordModal({ 
  isOpen, 
  onClose, 
  onSave 
}: AddVocabularyWordModalProps) {
  const [word, setWord] = useState('');
  const [notes, setNotes] = useState('');
  const [contextSentence, setContextSentence] = useState('');
  const [pronunciation, setPronunciation] = useState('');
  const [isAutoFilling, setIsAutoFilling] = useState(false);

  if (!isOpen) return null;

  const fetchWordData = async (trimmedWord: string) => {
    const response = await fetch('/api/vocabulary-lookup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ word: trimmedWord })
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to lookup word information');
    }

    return data;
  };

  const handleAutoFill = async () => {
    const trimmedWord = word.trim();
    
    if (!trimmedWord) {
      alert('Please enter a word first');
      return;
    }

    setIsAutoFilling(true);

    try {
      const data = await fetchWordData(trimmedWord);

      // Update fields with AI-generated data
      if (data.pronunciation) {
        setPronunciation(data.pronunciation);
      }
      if (data.definition && !notes.trim()) {
        // Only auto-fill notes if empty
        setNotes(data.definition);
      }
      if (data.example && !contextSentence.trim()) {
        // Only auto-fill context if empty
        setContextSentence(data.example);
      }

    } catch (error) {
      console.error('Auto-fill error:', error);
      alert(error instanceof Error ? error.message : 'Failed to auto-fill word information');
    } finally {
      setIsAutoFilling(false);
    }
  };

  const handleAutoFillNotes = async () => {
    const trimmedWord = word.trim();
    
    if (!trimmedWord) {
      alert('Please enter a word first');
      return;
    }

    setIsAutoFilling(true);

    try {
      const data = await fetchWordData(trimmedWord);

      if (data.pronunciation && !pronunciation) {
        setPronunciation(data.pronunciation);
      }
      if (data.definition) {
        setNotes(data.definition);
      }

    } catch (error) {
      console.error('Auto-fill error:', error);
      alert(error instanceof Error ? error.message : 'Failed to auto-fill notes');
    } finally {
      setIsAutoFilling(false);
    }
  };

  const handleAutoFillContext = async () => {
    const trimmedWord = word.trim();
    
    if (!trimmedWord) {
      alert('Please enter a word first');
      return;
    }

    setIsAutoFilling(true);

    try {
      const data = await fetchWordData(trimmedWord);

      if (data.pronunciation && !pronunciation) {
        setPronunciation(data.pronunciation);
      }
      if (data.example) {
        setContextSentence(data.example);
      }

    } catch (error) {
      console.error('Auto-fill error:', error);
      alert(error instanceof Error ? error.message : 'Failed to auto-fill example');
    } finally {
      setIsAutoFilling(false);
    }
  };

  const handleSave = () => {
    // Validate
    const trimmedWord = word.trim();
    const trimmedNotes = notes.trim();
    
    if (!trimmedWord) {
      alert('Please enter a word');
      return;
    }

    if (!trimmedNotes) {
      alert('Please enter notes or translation');
      return;
    }

    // Check if word already exists
    if (isWordInVocabulary(trimmedWord)) {
      const confirmed = confirm(`"${trimmedWord}" already exists in your vocabulary. Do you want to update it?`);
      if (!confirmed) return;
    }

    // Create new vocabulary item
    const newItem: VocabularyItem = {
      id: uuidv4(),
      word: trimmedWord,
      notes: trimmedNotes,
      contextSentence: contextSentence.trim() || 'Manually added',
      addedDate: new Date().toISOString(),
      practiceCount: 0,
      mastered: false
    };

    // Save
    saveVocabularyItem(newItem);
    
    // Reset form
    setWord('');
    setNotes('');
    setContextSentence('');
    setPronunciation('');
    onSave();
    onClose();
  };

  const handleClose = () => {
    setWord('');
    setNotes('');
    setContextSentence('');
    setPronunciation('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-modal-in">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BookmarkPlus className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-800">Add Word to Vocabulary</h2>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Word Input with Auto-Fill Button */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-semibold text-gray-700">
                Word <span className="text-red-500">*</span>
              </label>
              <button
                onClick={handleAutoFill}
                disabled={isAutoFilling || !word.trim()}
                className="flex items-center space-x-1 text-sm text-purple-600 hover:text-purple-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-lg transition-colors"
              >
                <Sparkles className={`w-4 h-4 ${isAutoFilling ? 'animate-spin' : ''}`} />
                <span>{isAutoFilling ? 'Loading...' : 'Auto-Fill'}</span>
              </button>
            </div>
            <input
              type="text"
              value={word}
              onChange={(e) => setWord(e.target.value)}
              placeholder="e.g., symbolize, beautiful, appreciate..."
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-base"
              autoFocus
            />
            <p className="text-xs text-purple-600 flex items-center space-x-1 mt-1">
              <Sparkles className="w-3 h-3" />
              <span>Tip: Enter a word, then click "Auto-Fill" to get pronunciation, definition & example!</span>
            </p>
          </div>

          {/* Pronunciation Display (Optional, Auto-filled) */}
          {pronunciation && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                🔊 Pronunciation (IPA)
              </label>
              <div className="px-4 py-3 bg-blue-50 border-2 border-blue-200 rounded-lg text-base font-mono text-blue-800">
                {pronunciation}
              </div>
            </div>
          )}

          {/* Notes Input */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-semibold text-gray-700">
                📝 Your Notes / Translation / Meaning <span className="text-red-500">*</span>
              </label>
              <button
                onClick={handleAutoFillNotes}
                disabled={isAutoFilling || !word.trim()}
                className="flex items-center space-x-1 text-sm text-purple-600 hover:text-purple-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-lg transition-colors"
              >
                <Sparkles className={`w-4 h-4 ${isAutoFilling ? 'animate-spin' : ''}`} />
                <span>{isAutoFilling ? 'Loading...' : 'Auto-Fill'}</span>
              </button>
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., 象征 (symbol), represents something important..."
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-base resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              💡 Tip: Add translation, definition, or example usage to help you remember
            </p>
          </div>

          {/* Context Sentence Input (Optional) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-semibold text-gray-700">
                📄 Context / Example Sentence (Optional)
              </label>
              <button
                onClick={handleAutoFillContext}
                disabled={isAutoFilling || !word.trim()}
                className="flex items-center space-x-1 text-sm text-purple-600 hover:text-purple-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-lg transition-colors"
              >
                <Sparkles className={`w-4 h-4 ${isAutoFilling ? 'animate-spin' : ''}`} />
                <span>{isAutoFilling ? 'Loading...' : 'Auto-Fill'}</span>
              </button>
            </div>
            <textarea
              value={contextSentence}
              onChange={(e) => setContextSentence(e.target.value)}
              placeholder="e.g., The dove symbolizes peace around the world."
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-base resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              Add an example sentence to see the word in context
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 px-6 py-4 flex items-center justify-end space-x-3 border-t border-gray-200">
          <button
            onClick={handleClose}
            className="px-5 py-2.5 text-gray-700 hover:bg-gray-200 rounded-lg font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!word.trim() || !notes.trim()}
            className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
              word.trim() && notes.trim()
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 shadow-md hover:shadow-lg'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Add to Vocabulary
          </button>
        </div>
      </div>
    </div>
  );
}
