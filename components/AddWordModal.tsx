'use client';

import { useState } from 'react';
import { X, BookmarkPlus } from 'lucide-react';

interface AddWordModalProps {
  word: string;
  contextSentence: string;
  onAdd: (word: string, notes: string, contextSentence: string) => void;
  onClose: () => void;
}

export default function AddWordModal({ word, contextSentence, onAdd, onClose }: AddWordModalProps) {
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (notes.trim()) {
      onAdd(word, notes.trim(), contextSentence);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 relative animate-scale-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-2">
            <BookmarkPlus className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-800">Add to Vocabulary</h2>
          </div>
          <p className="text-sm text-gray-600">
            Save this word with your notes or translation
          </p>
        </div>

        {/* Word Display */}
        <div className="bg-blue-50 rounded-xl p-4 mb-6 border-l-4 border-blue-400">
          <h3 className="text-xs font-semibold text-blue-700 mb-2 uppercase">Selected Word:</h3>
          <p className="text-2xl font-bold text-gray-800 mb-3">{word}</p>
          <div className="bg-white rounded-lg p-3 border border-blue-200">
            <p className="text-sm text-gray-700 leading-relaxed">
              <span className="font-semibold text-gray-800">Context:</span> {contextSentence}
            </p>
          </div>
        </div>

        {/* Notes Input Form */}
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              📝 Your Notes / Translation / Meaning:
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., 象征 (symbol), represents something..."
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none resize-none min-h-[100px] text-gray-800"
              autoFocus
            />
            <p className="text-xs text-gray-500 mt-2">
              💡 Tip: Add translation, definition, or example usage
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!notes.trim()}
              className={`flex-1 px-6 py-3 rounded-xl font-semibold transition-all ${
                notes.trim()
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 shadow-lg'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              Add to Vocabulary
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

