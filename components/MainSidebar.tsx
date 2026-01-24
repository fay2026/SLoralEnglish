'use client';

import { useState } from 'react';
import { Mic, BookOpen, BookMarked, History } from 'lucide-react';

type MainTabType = 'recording' | 'confusing' | 'vocabulary' | 'history';

interface MainSidebarProps {
  activeTab: MainTabType;
  onTabChange: (tab: MainTabType) => void;
}

export default function MainSidebar({ activeTab, onTabChange }: MainSidebarProps) {
  const tabs = [
    {
      id: 'recording' as MainTabType,
      label: 'Recording',
      icon: Mic,
    },
    {
      id: 'confusing' as MainTabType,
      label: 'Confusing Words',
      icon: BookOpen,
    },
    {
      id: 'vocabulary' as MainTabType,
      label: 'Vocabulary',
      icon: BookMarked,
    },
    {
      id: 'history' as MainTabType,
      label: 'Practice History',
      icon: History,
    },
  ];

  return (
    <div className="w-48 bg-gray-50 border-r border-gray-200 flex flex-col flex-shrink-0 h-full">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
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
  );
}
