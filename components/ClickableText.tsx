'use client';

import { useState } from 'react';

interface ClickableTextProps {
  text: string;
  onWordClick: (word: string, sentence: string) => void;
}

export default function ClickableText({ text, onWordClick }: ClickableTextProps) {
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);

  // Split text into sentences (rough split by periods, question marks, exclamation marks)
  const sentences = text.split(/([.!?]+\s+)/).filter(s => s.trim());
  
  const handleWordClick = (word: string, sentenceContext: string) => {
    // Clean the word (remove punctuation)
    const cleanWord = word.replace(/[.,!?;:"'\-()]/g, '').trim();
    if (cleanWord.length > 0) {
      onWordClick(cleanWord, sentenceContext);
    }
  };

  return (
    <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
      {sentences.map((sentence, sentenceIdx) => {
        // Skip punctuation-only segments
        if (!sentence.trim() || /^[.!?]+\s*$/.test(sentence)) {
          return <span key={sentenceIdx}>{sentence}</span>;
        }

        const words = sentence.split(/(\s+)/);
        
        return (
          <span key={sentenceIdx}>
            {words.map((word, wordIdx) => {
              // If it's just whitespace, return as-is
              if (/^\s+$/.test(word)) {
                return <span key={wordIdx}>{word}</span>;
              }

              // If it's a real word
              const cleanWord = word.replace(/[.,!?;:"'\-()]/g, '').trim();
              if (cleanWord.length === 0) {
                return <span key={wordIdx}>{word}</span>;
              }

              const isHovered = hoveredWord === `${sentenceIdx}-${wordIdx}`;

              return (
                <span
                  key={wordIdx}
                  onClick={() => handleWordClick(word, sentence.trim())}
                  onMouseEnter={() => setHoveredWord(`${sentenceIdx}-${wordIdx}`)}
                  onMouseLeave={() => setHoveredWord(null)}
                  className={`cursor-pointer transition-all inline-block ${
                    isHovered 
                      ? 'bg-purple-100 text-purple-800 px-1 rounded scale-105 font-semibold' 
                      : 'hover:bg-purple-50 px-1 rounded'
                  }`}
                  title="Click to add to vocabulary"
                >
                  {word}
                </span>
              );
            })}
          </span>
        );
      })}
    </div>
  );
}

