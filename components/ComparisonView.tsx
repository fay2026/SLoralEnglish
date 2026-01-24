'use client';

import { useState } from 'react';
import { ArrowRight, Award } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { ErrorItem, VocabularyItem } from '@/lib/types';
import ErrorCard from './ErrorCard';
import ClickableText from './ClickableText';
import AddWordModal from './AddWordModal';
import { saveVocabularyItem } from '@/lib/vocabularyUtils';
import { calculateSimilarity } from '@/lib/diffUtils';

interface ComparisonViewProps {
  originalText: string;
  correctedText: string;
  errors: ErrorItem[];
  onVocabularyAdded?: () => void;
}

export default function ComparisonView({ 
  originalText, 
  correctedText, 
  errors,
  onVocabularyAdded
}: ComparisonViewProps) {
  const [showModal, setShowModal] = useState(false);
  const [selectedWord, setSelectedWord] = useState<{ word: string; context: string } | null>(null);

  // Simple error-count-based scoring system
  const errorCount = errors.length;
  let similarity: number;
  
  if (errorCount === 0) {
    similarity = 100; // Perfect!
  } else if (errorCount === 1) {
    similarity = 95; // One minor error
  } else if (errorCount === 2) {
    similarity = 90; // 2 errors
  } else if (errorCount === 3) {
    similarity = 85; // 3 errors
  } else if (errorCount === 4) {
    similarity = 80; // 4 errors
  } else if (errorCount === 5) {
    similarity = 75; // 5 errors
  } else if (errorCount === 6) {
    similarity = 70; // 6 errors
  } else if (errorCount >= 7 && errorCount <= 10) {
    similarity = 65; // 7-10 errors
  } else if (errorCount >= 11 && errorCount <= 15) {
    similarity = 55; // 11-15 errors
  } else {
    similarity = 50; // 15+ errors
  }

  const handleWordClick = (word: string, context: string) => {
    setSelectedWord({ word, context });
    setShowModal(true);
  };

  const handleAddWord = (word: string, notes: string, contextSentence: string) => {
    const vocabularyItem: VocabularyItem = {
      id: uuidv4(),
      word: word,
      notes: notes,
      contextSentence: contextSentence,
      addedDate: new Date().toISOString(),
      practiceCount: 0,
      mastered: false,
    };

    saveVocabularyItem(vocabularyItem);
    
    if (onVocabularyAdded) {
      onVocabularyAdded();
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Bar */}
      <div className="bg-gradient-to-r from-primary-500 to-purple-500 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-1">Analysis Complete!</h3>
            <p className="text-primary-100">
              {errorCount === 0 
                ? '🎉 Perfect! No errors found.' 
                : `Found ${errorCount} area${errorCount > 1 ? 's' : ''} to improve`}
            </p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center w-20 h-20 bg-white rounded-full mb-2">
              <span className="text-3xl font-bold text-primary-600">
                {similarity}%
              </span>
            </div>
            <p className="text-sm text-primary-100">Accuracy</p>
          </div>
        </div>
      </div>

      {/* Side-by-Side Comparison */}
      <div className="space-y-4 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-6">
        {/* Original */}
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-400">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <span className="w-8 h-8 bg-red-100 text-red-700 rounded-full flex items-center justify-center text-sm font-bold mr-2">
              1
            </span>
            Your Speech
          </h3>
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
            {originalText}
          </p>
        </div>

        {/* Arrow Indicator for Mobile */}
        <div className="flex justify-center lg:hidden">
          <div className="bg-primary-100 rounded-full p-2">
            <ArrowRight className="w-5 h-5 text-primary-600 transform rotate-90" />
          </div>
        </div>

        {/* Corrected - with clickable words */}
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-400">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <span className="w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-bold mr-2">
              2
            </span>
            Native Speaker Level
          </h3>
          <div className="mb-3">
            <ClickableText text={correctedText} onWordClick={handleWordClick} />
          </div>
          <div className="mt-4 text-xs text-purple-600 bg-purple-50 p-3 rounded-lg border border-purple-200">
            💡 <span className="font-semibold">Tip:</span> Click any word to add it to your vocabulary list!
          </div>
        </div>
      </div>

      {/* Errors Section */}
      {errorCount > 0 ? (
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <span className="text-2xl mr-2">📚</span>
            Learning Points ({errorCount})
          </h3>
          <div className="space-y-4">
            {errors.map((error, index) => (
              <ErrorCard 
                key={index} 
                error={error} 
                index={index}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl shadow-md p-8 border border-green-200">
          <div className="text-center">
            <Award className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-green-800 mb-2">
              Excellent Work!
            </h3>
            <p className="text-green-700 text-lg">
              Your English is perfect. Keep up the great work! 🎉
            </p>
          </div>
        </div>
      )}

      {/* Add Word Modal */}
      {showModal && selectedWord && (
        <AddWordModal
          word={selectedWord.word}
          contextSentence={selectedWord.context}
          onAdd={handleAddWord}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}

