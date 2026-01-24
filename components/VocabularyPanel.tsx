'use client';

import { useState, useEffect } from 'react';
import { BookMarked, Trash2, Check, X, RefreshCw, GraduationCap, Plus, Volume2 } from 'lucide-react';
import Link from 'next/link';
import { VocabularyItem } from '@/lib/types';
import { 
  getVocabulary, 
  removeVocabularyItem, 
  toggleMastered, 
  updatePracticeStatus,
  clearVocabulary 
} from '@/lib/vocabularyUtils';
import { speakWord, stopSpeaking, initializeVoices } from '@/lib/textToSpeechUtils';
import { format } from 'date-fns';
import AddVocabularyWordModal from './AddVocabularyWordModal';

interface VocabularyPanelProps {
  refreshTrigger?: number;
}

export default function VocabularyPanel({ refreshTrigger = 0 }: VocabularyPanelProps) {
  const [vocabulary, setVocabulary] = useState<VocabularyItem[]>([]);
  const [filter, setFilter] = useState<'all' | 'learning' | 'mastered'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [playingWordId, setPlayingWordId] = useState<string | null>(null);

  useEffect(() => {
    loadVocabulary();
    initializeVoices(); // Initialize TTS voices
  }, [refreshTrigger]);

  const loadVocabulary = () => {
    const items = getVocabulary();
    setVocabulary(items);
  };

  const handlePlayWord = (word: string, id: string) => {
    setPlayingWordId(id);
    speakWord(word, {
      onEnd: () => {
        setPlayingWordId(null);
      },
      onError: () => {
        setPlayingWordId(null);
      }
    });
  };

  const handleStopAudio = () => {
    stopSpeaking();
    setPlayingWordId(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Remove this word from your vocabulary list?')) {
      removeVocabularyItem(id);
      loadVocabulary();
    }
  };

  const handleToggleMastered = (id: string) => {
    toggleMastered(id);
    loadVocabulary();
  };

  const handlePractice = (id: string) => {
    updatePracticeStatus(id);
    loadVocabulary();
  };

  const handleClearAll = () => {
    if (confirm('Clear all vocabulary items? This cannot be undone!')) {
      clearVocabulary();
      loadVocabulary();
    }
  };

  const filteredVocabulary = vocabulary.filter(item => {
    if (filter === 'learning') return !item.mastered;
    if (filter === 'mastered') return item.mastered;
    return true;
  });

  const stats = {
    total: vocabulary.length,
    learning: vocabulary.filter(v => !v.mastered).length,
    mastered: vocabulary.filter(v => v.mastered).length,
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 h-full flex flex-col">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <BookMarked className="w-6 h-6 text-purple-600" />
            <h2 className="text-xl font-bold text-gray-800">My Vocabulary</h2>
          </div>
          <div className="flex items-center space-x-3">
            {vocabulary.length > 0 && (
              <button
                onClick={handleClearAll}
                className="text-xs text-gray-500 hover:text-red-600 transition-colors"
              >
                Clear All
              </button>
            )}
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Word</span>
            </button>
          </div>
        </div>
        
        {vocabulary.length > 0 && (
          <Link
            href="/practice"
            className="flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-[1.02] shadow-md font-semibold text-sm"
          >
            <GraduationCap className="w-5 h-5" />
            <span>Practice Mode</span>
          </Link>
        )}
      </div>

      {/* Stats */}
      {vocabulary.length > 0 && (
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-blue-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
            <div className="text-xs text-blue-700 font-medium">Total</div>
          </div>
          <div className="bg-orange-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-orange-600">{stats.learning}</div>
            <div className="text-xs text-orange-700 font-medium">Learning</div>
          </div>
          <div className="bg-green-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-green-600">{stats.mastered}</div>
            <div className="text-xs text-green-700 font-medium">Mastered</div>
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      {vocabulary.length > 0 && (
        <div className="flex space-x-2 mb-4">
          <button
            onClick={() => setFilter('all')}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
              filter === 'all'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All ({stats.total})
          </button>
          <button
            onClick={() => setFilter('learning')}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
              filter === 'learning'
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Learning ({stats.learning})
          </button>
          <button
            onClick={() => setFilter('mastered')}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
              filter === 'mastered'
                ? 'bg-green-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Mastered ({stats.mastered})
          </button>
        </div>
      )}

      {/* Vocabulary List */}
      <div className="flex-1 space-y-3 overflow-y-auto min-h-0">
        {filteredVocabulary.length === 0 ? (
          <div className="text-center py-12">
            <BookMarked className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">
              {vocabulary.length === 0 
                ? 'No vocabulary yet' 
                : `No ${filter} words`}
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              {vocabulary.length === 0
                ? 'Add words from error analysis or manually to build your vocabulary list!'
                : 'Try a different filter'}
            </p>
            {vocabulary.length === 0 && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
              >
                Add Your First Word
              </button>
            )}
          </div>
        ) : (
          filteredVocabulary.map((item) => (
            <div
              key={item.id}
              className={`border rounded-lg p-4 transition-all hover:shadow-md ${
                item.mastered ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'
              }`}
            >
              {/* Word Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  {item.mastered && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded font-bold">
                      ✓ Mastered
                    </span>
                  )}
                  {!item.mastered && (
                    <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded font-bold">
                      🎯 Learning
                    </span>
                  )}
                </div>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-gray-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Word Content */}
              {/* Word Display */}
              <div className="mb-3">
                <div className={`bg-blue-50 rounded-lg p-3 mb-3 border-l-4 border-blue-400 ${
                  playingWordId === item.id ? 'ring-2 ring-blue-400 shadow-lg' : ''
                }`}>
                  <div className="flex items-center justify-between">
                    <h4 
                      className="text-2xl font-bold text-gray-800 cursor-pointer hover:text-primary-600 transition-colors"
                      onClick={() => handlePlayWord(item.word, item.id)}
                      title="Click to hear pronunciation"
                    >
                      {item.word}
                    </h4>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (playingWordId === item.id) {
                          handleStopAudio();
                        } else {
                          handlePlayWord(item.word, item.id);
                        }
                      }}
                      className={`p-2 rounded-full transition-all ${
                        playingWordId === item.id
                          ? 'bg-blue-500 text-white'
                          : 'hover:bg-blue-100 text-blue-600'
                      }`}
                      title={playingWordId === item.id ? 'Stop audio' : 'Play audio'}
                    >
                      {playingWordId === item.id ? (
                        <span className="text-lg">⏹</span>
                      ) : (
                        <Volume2 className={`w-5 h-5 ${playingWordId === item.id ? 'animate-pulse' : ''}`} />
                      )}
                    </button>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <span className="text-xs text-gray-500 font-medium">📝 Your Notes:</span>
                    <p className="text-sm text-gray-800 font-semibold bg-yellow-50 p-3 rounded border-l-2 border-yellow-400">
                      {item.notes}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 font-medium">📄 Context:</span>
                    <p className="text-sm text-gray-800 leading-relaxed bg-purple-50 p-3 rounded border-l-2 border-purple-400 italic">
                      {item.contextSentence}
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <div className="text-xs text-gray-500">
                  <span className="font-semibold">Practiced: {item.practiceCount}x</span>
                  {item.lastPracticed && (
                    <span className="ml-2">
                      Last: {format(new Date(item.lastPracticed), 'MMM d')}
                    </span>
                  )}
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handlePractice(item.id)}
                    className="flex items-center space-x-1 bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-xs font-semibold hover:bg-primary-200 transition-colors"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Practice</span>
                  </button>
                  <button
                    onClick={() => handleToggleMastered(item.id)}
                    className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                      item.mastered
                        ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    {item.mastered ? (
                      <>
                        <X className="w-3 h-3" />
                        <span>Unmark</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Master</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Modal */}
      <AddVocabularyWordModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={loadVocabulary}
      />
    </div>
  );
}

