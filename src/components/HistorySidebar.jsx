import React, { useState } from 'react';
import { Card, CardHeader, CardTitle } from './Card';
import { Button } from './Button';

function formatTimeAgo(date) {
  const now = new Date();
  const diff = now - new Date(date);
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}

function LanguageIcon({ language }) {
  const icons = {
    javascript: '🟨',
    python: '🐍',
    java: '☕',
    cpp: '⚡',
    typescript: '🔷',
    go: '🔵',
    rust: '🦀',
  };
  return <span>{icons[language] || '📄'}</span>;
}

function HistoryItem({ item, isActive, onClick, onDelete }) {
  return (
    <div
      onClick={onClick}
      className={`group p-3 rounded-xl cursor-pointer transition-all duration-200 ${
        isActive
          ? 'bg-liquid-accent/20 border border-liquid-glow shadow-liquid-inner'
          : 'hover:bg-white/5 border border-transparent'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="text-lg flex-shrink-0">
            <LanguageIcon language={item.language} />
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {item.title || `${item.language} Code`}
            </p>
            <p className="text-xs text-gray-500">
              {formatTimeAgo(item.timestamp)}
            </p>
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(item.id);
          }}
          className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded transition-all"
        >
          <svg className="w-4 h-4 text-gray-400 hover:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>

      {item.bugs?.length > 0 && (
        <div className="mt-2 flex items-center gap-2 text-xs">
          <span className="px-2 py-0.5 bg-red-500/20 text-red-400 rounded-full">
            {item.bugs.length} issues
          </span>
        </div>
      )}
    </div>
  );
}

export function HistorySidebar({ history, currentId, onSelect, onDelete, loading }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isExpanded, setIsExpanded] = useState(true);

  const filteredHistory = history.filter(item => {
    const query = searchQuery.toLowerCase();
    return (
      item.language.toLowerCase().includes(query) ||
      (item.title && item.title.toLowerCase().includes(query))
    );
  });

  if (!isExpanded) {
    return (
      <Card className="fixed bottom-4 right-4 w-12 h-12 flex items-center justify-center !rounded-full shadow-liquid-strong z-40" hover={false}>
        <button onClick={() => setIsExpanded(true)}>
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
      </Card>
    );
  }

  return (
    <Card className="fixed bottom-4 right-4 w-80 max-h-96 flex flex-col shadow-liquid-strong z-40" hover={false}>
      <CardHeader>
        <CardTitle className="text-base">Review History</CardTitle>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsExpanded(false)}
            className="p-1 hover:bg-white/10 rounded transition-colors"
          >
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </CardHeader>

      <div className="px-4 pb-3">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search history..."
            className="liquid-input w-full text-sm py-2 pl-9"
          />
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin px-4 pb-4 space-y-2">
        {loading ? (
          <div className="space-y-2">
            <div className="h-16 bg-liquid-primary rounded-xl animate-pulse" />
            <div className="h-16 bg-liquid-primary rounded-xl animate-pulse" />
          </div>
        ) : filteredHistory.length > 0 ? (
          filteredHistory.map((item) => (
            <HistoryItem
              key={item.id}
              item={item}
              isActive={item.id === currentId}
              onClick={() => onSelect(item)}
              onDelete={onDelete}
            />
          ))
        ) : (
          <div className="text-center py-8 text-gray-500 text-sm">
            <svg className="w-8 h-8 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {searchQuery ? 'No matches found' : 'No history yet'}
          </div>
        )}
      </div>
    </Card>
  );
}
