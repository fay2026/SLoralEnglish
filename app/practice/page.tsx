'use client';

import { useState, useEffect } from 'react';
import { BookMarked, ArrowLeft, Check, X, RefreshCw, Trophy } from 'lucide-react';
import Link from 'next/link';
import { VocabularyItem } from '@/lib/types';
import { getVocabulary, updatePracticeStatus, toggleMastered } from '@/lib/vocabularyUtils';

export default function PracticePage() {
  const [vocabulary, setVocabulary] = useState<VocabularyItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [practiceMode, setPracticeMode] = useState<'all' | 'learning'>('learning');
  const [sessionStats, setSessionStats] = useState({ practiced: 0, mastered: 0 });

  useEffect(() => {
    loadVocabulary();
  }, [practiceMode]);

  const loadVocabulary = () => {
    const allVocab = getVocabulary();
    const filtered = practiceMode === 'learning' 
      ? allVocab.filter(v => !v.mastered)
      : allVocab;
    
    // Shuffle the vocabulary for random practice
    const shuffled = [...filtered].sort(() => Math.random() - 0.5);
    setVocabulary(shuffled);
    setCurrentIndex(0);
    setShowAnswer(false);
  };

  const currentWord = vocabulary[currentIndex];
  const hasWords = vocabulary.length > 0;
  const isLastWord = currentIndex === vocabulary.length - 1;

  const handleShowAnswer = () => {
    setShowAnswer(true);
  };

  const handleKnowIt = () => {
    if (!currentWord) return;
    
    updatePracticeStatus(currentWord.id);
    setSessionStats(prev => ({ ...prev, practiced: prev.practiced + 1 }));
    
    // Auto-master after 5 practices
    if (currentWord.practiceCount + 1 >= 5) {
      setSessionStats(prev => ({ ...prev, mastered: prev.mastered + 1 }));
    }
    
    handleNext();
  };

  const handleDontKnow = () => {
    if (!currentWord) return;
    
    updatePracticeStatus(currentWord.id);
    setSessionStats(prev => ({ ...prev, practiced: prev.practiced + 1 }));
    handleNext();
  };

  const handleMarkMastered = () => {
    if (!currentWord) return;
    
    toggleMastered(currentWord.id);
    updatePracticeStatus(currentWord.id);
    setSessionStats(prev => ({ 
      practiced: prev.practiced + 1,
      mastered: prev.mastered + 1 
    }));
    handleNext();
  };

  const handleNext = () => {
    setShowAnswer(false);
    if (isLastWord) {
      // Reload vocabulary for next round
      loadVocabulary();
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleRestart = () => {
    loadVocabulary();
    setSessionStats({ practiced: 0, mastered: 0 });
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Home</span>
          </Link>
          
          <div className="flex items-center space-x-2">
            <BookMarked className="w-6 h-6 text-purple-600" />
            <h1 className="text-2xl font-bold text-gray-800">Vocabulary Practice</h1>
          </div>
        </div>

        {/* Session Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-blue-600">{sessionStats.practiced}</div>
            <div className="text-sm text-blue-700 font-medium">Practiced</div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-green-600">{sessionStats.mastered}</div>
            <div className="text-sm text-green-700 font-medium">Mastered</div>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-purple-600">
              {hasWords ? `${currentIndex + 1}/${vocabulary.length}` : '0/0'}
            </div>
            <div className="text-sm text-purple-700 font-medium">Progress</div>
          </div>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center justify-center space-x-4 mb-8">
          <button
            onClick={() => setPracticeMode('learning')}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              practiceMode === 'learning'
                ? 'bg-orange-500 text-white shadow-lg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Learning Words Only
          </button>
          <button
            onClick={() => setPracticeMode('all')}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              practiceMode === 'all'
                ? 'bg-primary-500 text-white shadow-lg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All Words
          </button>
        </div>

        {/* Practice Card */}
        {hasWords ? (
          <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
            {/* Question - Show the Word */}
            <div className="bg-blue-50 rounded-xl p-8 mb-6 text-center border-l-4 border-blue-400">
              <h3 className="text-sm font-semibold text-blue-700 mb-3 uppercase tracking-wide">
                📖 What does this word mean?
              </h3>
              <p className="text-4xl font-bold text-gray-800 leading-relaxed mb-4">
                {currentWord.word}
              </p>
              <div className="bg-white rounded-lg p-4 mt-4">
                <p className="text-xs text-gray-500 font-medium mb-1">Context:</p>
                <p className="text-sm text-gray-700 italic">
                  {currentWord.contextSentence}
                </p>
              </div>
            </div>

            {/* Show Answer Button or Answer */}
            {!showAnswer ? (
              <div className="flex justify-center mb-6">
                <button
                  onClick={handleShowAnswer}
                  className="bg-primary-500 text-white px-12 py-4 rounded-full font-bold text-lg hover:bg-primary-600 transition-all transform hover:scale-105 shadow-lg"
                >
                  Show Answer
                </button>
              </div>
            ) : (
              <>
                {/* Answer - Show User's Notes */}
                <div className="bg-yellow-50 rounded-xl p-8 mb-6 text-center border-l-4 border-yellow-400">
                  <h3 className="text-sm font-semibold text-yellow-700 mb-3 uppercase tracking-wide">
                    ✅ Your Notes / Meaning:
                  </h3>
                  <p className="text-2xl font-bold text-gray-800 leading-relaxed mb-4">
                    {currentWord.notes}
                  </p>
                  <div className="bg-white rounded-lg p-4 mt-4">
                    <p className="text-xs text-gray-500 font-medium mb-2">📝 Word:</p>
                    <p className="text-xl font-semibold text-blue-700 mb-3">{currentWord.word}</p>
                    <p className="text-xs text-gray-500 font-medium mb-1">📄 Context:</p>
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      {currentWord.contextSentence}
                    </p>
                  </div>
                </div>

                {/* Practice Stats for this word */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6 text-center">
                  <p className="text-sm text-gray-600">
                    You've practiced this word <span className="font-bold text-gray-800">{currentWord.practiceCount} time{currentWord.practiceCount !== 1 ? 's' : ''}</span>
                    {currentWord.practiceCount >= 5 && !currentWord.mastered && (
                      <span className="ml-2 text-green-600 font-semibold">- Ready to master! 🎯</span>
                    )}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button
                    onClick={handleDontKnow}
                    className="flex items-center justify-center space-x-2 bg-red-100 text-red-700 px-6 py-4 rounded-xl hover:bg-red-200 transition-all font-semibold"
                  >
                    <X className="w-5 h-5" />
                    <span>Need More Practice</span>
                  </button>
                  
                  <button
                    onClick={handleKnowIt}
                    className="flex items-center justify-center space-x-2 bg-blue-100 text-blue-700 px-6 py-4 rounded-xl hover:bg-blue-200 transition-all font-semibold"
                  >
                    <Check className="w-5 h-5" />
                    <span>I Know It!</span>
                  </button>
                  
                  <button
                    onClick={handleMarkMastered}
                    className="flex items-center justify-center space-x-2 bg-green-100 text-green-700 px-6 py-4 rounded-xl hover:bg-green-200 transition-all font-semibold"
                  >
                    <Trophy className="w-5 h-5" />
                    <span>Mastered!</span>
                  </button>
                </div>
              </>
            )}

            {/* Progress Bar */}
            <div className="mt-8">
              <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-primary-500 h-full transition-all duration-300"
                  style={{ width: `${((currentIndex + 1) / vocabulary.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center border border-gray-100">
            <BookMarked className="w-20 h-20 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              {practiceMode === 'learning' ? 'No words to practice!' : 'No vocabulary yet!'}
            </h2>
            <p className="text-gray-600 mb-6">
              {practiceMode === 'learning' 
                ? 'Great job! You\'ve mastered all your words! 🎉' 
                : 'Add words from error analysis to start practicing!'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {practiceMode === 'learning' && (
                <button
                  onClick={() => setPracticeMode('all')}
                  className="bg-primary-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-600 transition-all"
                >
                  Practice All Words
                </button>
              )}
              <Link
                href="/"
                className="bg-gray-200 text-gray-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-300 transition-all inline-block"
              >
                Go to Home
              </Link>
            </div>
          </div>
        )}

        {/* Restart Button */}
        {hasWords && (
          <div className="flex justify-center mt-6">
            <button
              onClick={handleRestart}
              className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors font-semibold"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Restart Practice Session</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

