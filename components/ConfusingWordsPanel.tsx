'use client';

import { useState, useEffect } from 'react';
import { BookOpen, Plus, Trash2, CheckCircle, Circle, BarChart3 } from 'lucide-react';
import { ConfusingWordsGroup } from '@/lib/types';
import { 
  getConfusingWordsGroups, 
  deleteConfusingWordsGroup,
  toggleMastered,
  markGroupAsPracticed
} from '@/lib/confusingWordsUtils';
import { format } from 'date-fns';
import AddConfusingWordsModal from './AddConfusingWordsModal';

interface ConfusingWordsPanelProps {
  refreshTrigger?: number;
}

export default function ConfusingWordsPanel({ refreshTrigger = 0 }: ConfusingWordsPanelProps) {
  const [groups, setGroups] = useState<ConfusingWordsGroup[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'active' | 'mastered'>('all');

  useEffect(() => {
    loadGroups();
  }, [refreshTrigger]);

  const loadGroups = () => {
    const data = getConfusingWordsGroups();
    setGroups(data);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this word group?')) {
      deleteConfusingWordsGroup(id);
      loadGroups();
    }
  };

  const handleToggleMastered = (id: string) => {
    toggleMastered(id);
    loadGroups();
  };

  const handlePractice = (id: string) => {
    markGroupAsPracticed(id);
    loadGroups();
  };

  const filteredGroups = groups.filter(group => {
    if (filter === 'active') return !group.mastered;
    if (filter === 'mastered') return group.mastered;
    return true;
  });

  const stats = {
    total: groups.length,
    active: groups.filter(g => !g.mastered).length,
    mastered: groups.filter(g => g.mastered).length
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <BookOpen className="w-6 h-6 text-orange-600" />
          <h3 className="text-xl font-bold text-gray-800">Confusing Words</h3>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Words</span>
        </button>
      </div>

      {/* Stats */}
      {groups.length > 0 && (
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-blue-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-blue-700">{stats.total}</div>
            <div className="text-xs text-blue-600">Total</div>
          </div>
          <div className="bg-orange-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-orange-700">{stats.active}</div>
            <div className="text-xs text-orange-600">Practicing</div>
          </div>
          <div className="bg-green-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-green-700">{stats.mastered}</div>
            <div className="text-xs text-green-600">Mastered</div>
          </div>
        </div>
      )}

      {/* Filter */}
      {groups.length > 0 && (
        <div className="flex items-center space-x-2 mb-4">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'active'
                ? 'bg-orange-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Practicing
          </button>
          <button
            onClick={() => setFilter('mastered')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'mastered'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Mastered
          </button>
        </div>
      )}

      {/* Groups List */}
      {filteredGroups.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-2">No confusing words yet</p>
          <p className="text-sm text-gray-400 mb-4">
            Add words you often mix up in pronunciation
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
          >
            Add Your First Group
          </button>
        </div>
      ) : (
        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
          {filteredGroups.map((group) => (
            <div
              key={group.id}
              className={`border rounded-lg p-4 transition-all ${
                group.mastered
                  ? 'border-green-200 bg-green-50'
                  : 'border-gray-200 bg-gray-50 hover:border-orange-300'
              }`}
            >
              {/* Words Grid - Side by Side */}
              <div className="grid gap-3 mb-3" style={{ gridTemplateColumns: `repeat(${group.words.length}, 1fr)` }}>
                {group.words.map((word, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg border-2 ${
                      group.mastered
                        ? 'border-green-300 bg-white'
                        : 'border-orange-300 bg-white'
                    }`}
                  >
                    <div className="font-bold text-lg text-gray-800 mb-1">{word.word}</div>
                    {word.pronunciation && (
                      <div className="text-sm text-primary-600 font-mono">{word.pronunciation}</div>
                    )}
                  </div>
                ))}
              </div>

              {/* Notes */}
              {group.notes && (
                <div className="bg-white rounded-lg p-3 mb-3 border border-gray-200">
                  <div className="text-sm text-gray-700">{group.notes}</div>
                </div>
              )}

              {/* Stats & Actions */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span className="flex items-center">
                    <BarChart3 className="w-3 h-3 mr-1" />
                    {group.practiceCount} practices
                  </span>
                  <span>
                    Added {format(new Date(group.addedDate), 'MMM dd, yyyy')}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handlePractice(group.id)}
                    className="p-1.5 hover:bg-blue-100 rounded-lg transition-colors"
                    title="Mark as practiced"
                  >
                    <BarChart3 className="w-4 h-4 text-blue-600" />
                  </button>
                  <button
                    onClick={() => handleToggleMastered(group.id)}
                    className="p-1.5 hover:bg-green-100 rounded-lg transition-colors"
                    title={group.mastered ? 'Mark as not mastered' : 'Mark as mastered'}
                  >
                    {group.mastered ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <Circle className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                  <button
                    onClick={() => handleDelete(group.id)}
                    className="p-1.5 hover:bg-red-100 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Modal */}
      <AddConfusingWordsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={loadGroups}
      />
    </div>
  );
}
