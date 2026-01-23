'use client';

import { useState } from 'react';
import { BookOpen, BookMarked, History } from 'lucide-react';
import ConfusingWordsPanel from './ConfusingWordsPanel';
import VocabularyPanel from './VocabularyPanel';
import HistoryPanel from './HistoryPanel';

type TabType = 'confusing' | 'vocabulary' | 'history';

interface RightSidebarTabsProps {
  confusingWordsRefresh?: number;
  vocabularyRefresh?: number;
  historyRefresh?: number;
}

export default function RightSidebarTabs({
  confusingWordsRefresh = 0,
  vocabularyRefresh = 0,
  historyRefresh = 0,
}: RightSidebarTabsProps) {
  const [activeTab, setActiveTab] = useState<TabType>('confusing');

  const tabs = [
    {
      id: 'confusing' as TabType,
      label: 'Confusing Words',
      icon: BookOpen,
      component: <ConfusingWordsPanel refreshTrigger={confusingWordsRefresh} />,
    },
    {
      id: 'vocabulary' as TabType,
      label: 'My Vocabulary',
      icon: BookMarked,
      component: <VocabularyPanel refreshTrigger={vocabularyRefresh} />,
    },
    {
      id: 'history' as TabType,
      label: 'Practice History',
      icon: History,
      component: <HistoryPanel refreshTrigger={historyRefresh} />,
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden flex flex-col h-full">
      {/* Vertical Tab Navigation - Left Side */}
      <div className="flex flex-row h-full">
        <div className="w-48 border-r border-gray-200 bg-gray-50 flex flex-col flex-shrink-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-3 px-4 py-4 font-medium transition-colors border-l-4 ${
                  isActive
                    ? 'border-orange-600 text-orange-600 bg-white'
                    : 'border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                }`}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-orange-600' : 'text-gray-500'}`} />
                <span className="text-sm text-left">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content - Right Side */}
        <div className="flex-1 overflow-hidden min-w-0 flex flex-col">
          <div className="flex-1 overflow-y-auto min-h-0">
            {tabs.find(tab => tab.id === activeTab)?.component}
          </div>
        </div>
      </div>
    </div>
  );
}
