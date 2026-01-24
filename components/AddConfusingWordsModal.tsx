'use client';

import { useState } from 'react';
import { X, Plus, Trash2, Sparkles } from 'lucide-react';
import { ConfusingWordsGroup, ConfusingWord } from '@/lib/types';
import { saveConfusingWordsGroup } from '@/lib/confusingWordsUtils';
import { v4 as uuidv4 } from 'uuid';

interface AddConfusingWordsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
}

export default function AddConfusingWordsModal({ 
  isOpen, 
  onClose, 
  onSave 
}: AddConfusingWordsModalProps) {
  const [words, setWords] = useState<ConfusingWord[]>([
    { word: '', pronunciation: '' },
    { word: '', pronunciation: '' }
  ]);
  const [notes, setNotes] = useState('');
  const [isAutoFilling, setIsAutoFilling] = useState(false);

  if (!isOpen) return null;

  const handleAutoFill = async () => {
    // Get words that have text but no pronunciation
    const wordsToLookup = words
      .filter(w => w.word.trim() !== '')
      .map(w => w.word.trim());

    if (wordsToLookup.length < 2) {
      alert('Please enter at least 2 words first');
      return;
    }

    setIsAutoFilling(true);

    try {
      const response = await fetch('/api/pronunciation-lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ words: wordsToLookup })
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Failed to lookup pronunciations');
      }

      // Update words with pronunciations
      const updatedWords = words.map(word => {
        if (word.word.trim() === '') return word;
        
        const found = data.pronunciations.find(
          (p: { word: string; ipa: string }) => 
            p.word.toLowerCase() === word.word.trim().toLowerCase()
        );
        
        return {
          ...word,
          pronunciation: found ? found.ipa : word.pronunciation
        };
      });

      setWords(updatedWords);
      setNotes(data.notes || notes);

    } catch (error) {
      console.error('Auto-fill error:', error);
      alert(error instanceof Error ? error.message : 'Failed to auto-fill pronunciations');
    } finally {
      setIsAutoFilling(false);
    }
  };

  const handleAddWord = () => {
    setWords([...words, { word: '', pronunciation: '' }]);
  };

  const handleRemoveWord = (index: number) => {
    if (words.length > 2) {
      setWords(words.filter((_, i) => i !== index));
    }
  };

  const handleWordChange = (index: number, field: 'word' | 'pronunciation', value: string) => {
    const newWords = [...words];
    newWords[index][field] = value;
    setWords(newWords);
  };

  const handleSave = () => {
    // Validate
    const validWords = words.filter(w => w.word.trim() !== '');
    if (validWords.length < 2) {
      alert('Please add at least 2 words');
      return;
    }

    // Create new group
    const newGroup: ConfusingWordsGroup = {
      id: uuidv4(),
      words: validWords,
      notes: notes.trim(),
      addedDate: new Date().toISOString(),
      practiceCount: 0,
      mastered: false
    };

    // Save
    if (saveConfusingWordsGroup(newGroup)) {
      // Reset form
      setWords([
        { word: '', pronunciation: '' },
        { word: '', pronunciation: '' }
      ]);
      setNotes('');
      onSave();
      onClose();
    } else {
      alert('Failed to save confusing words');
    }
  };

  const handleClose = () => {
    setWords([
      { word: '', pronunciation: '' },
      { word: '', pronunciation: '' }
    ]);
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-modal-in">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Add Confusing Words</h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Words Section */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-semibold text-gray-700">
                Confusing Words
              </label>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleAutoFill}
                  disabled={isAutoFilling}
                  className="flex items-center space-x-1 text-sm text-purple-600 hover:text-purple-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <Sparkles className={`w-4 h-4 ${isAutoFilling ? 'animate-spin' : ''}`} />
                  <span>{isAutoFilling ? 'Loading...' : 'Auto-Fill'}</span>
                </button>
                <button
                  onClick={handleAddWord}
                  className="flex items-center space-x-1 text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Word</span>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {words.map((word, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <div className="flex-1 grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={word.word}
                      onChange={(e) => handleWordChange(index, 'word', e.target.value)}
                      placeholder={`Word ${index + 1} (e.g., "see")`}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                    />
                    <input
                      type="text"
                      value={word.pronunciation}
                      onChange={(e) => handleWordChange(index, 'pronunciation', e.target.value)}
                      placeholder={`Pronunciation (e.g., "/siː/")`}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                    />
                  </div>
                  {words.length > 2 && (
                    <button
                      onClick={() => handleRemoveWord(index)}
                      className="p-2 hover:bg-red-50 rounded-lg transition-colors mt-0.5"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-2 space-y-1">
              <p className="text-xs text-gray-500">
                Add words you often confuse in pronunciation (minimum 2 words)
              </p>
              <p className="text-xs text-purple-600 flex items-center space-x-1">
                <Sparkles className="w-3 h-3" />
                <span>Tip: Enter words first, then click "Auto-Fill" to get pronunciations & notes automatically!</span>
              </p>
            </div>
          </div>

          {/* Notes Section */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., 'see' has a long /iː/ sound, while 'say' ends with /eɪ/..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              Add notes about the differences to help you remember
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 px-6 py-4 flex items-center justify-end space-x-3 border-t border-gray-200">
          <button
            onClick={handleClose}
            className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
