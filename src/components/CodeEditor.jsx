import React, { useState, useCallback } from 'react';
import { Card, CardHeader, CardTitle } from './Card';
import { Button } from './Button';

const LANGUAGES = [
  { value: 'javascript', label: 'JavaScript', icon: '🟨' },
  { value: 'python', label: 'Python', icon: '🐍' },
  { value: 'java', label: 'Java', icon: '☕' },
  { value: 'cpp', label: 'C++', icon: '⚡' },
  { value: 'typescript', label: 'TypeScript', icon: '🔷' },
  { value: 'go', label: 'Go', icon: '🔵' },
  { value: 'rust', label: 'Rust', icon: '🦀' },
];

export function CodeEditor({ value, onChange, language, onLanguageChange, onReview, loading }) {
  const [isFocused, setIsFocused] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newValue = value.substring(0, start) + '  ' + value.substring(end);
      onChange(newValue);
      setTimeout(() => {
        e.target.selectionStart = e.target.selectionEnd = start + 2;
      }, 0);
    }
  }, [value, onChange]);

  const selectedLanguage = LANGUAGES.find(l => l.value === language) || LANGUAGES[0];

  return (
    <Card className="h-full flex flex-col" hover={false}>
      <CardHeader>
        <CardTitle>Code Editor</CardTitle>
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
              className="liquid-button-secondary flex items-center gap-2 text-sm"
            >
              <span>{selectedLanguage.icon}</span>
              <span>{selectedLanguage.label}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showLanguageDropdown && (
              <div className="absolute right-0 top-full mt-2 bg-liquid-primary border border-liquid-border rounded-xl shadow-liquid-strong z-50 min-w-[160px]">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.value}
                    onClick={() => {
                      onLanguageChange(lang.value);
                      setShowLanguageDropdown(false);
                    }}
                    className={`w-full px-4 py-2 text-left text-sm flex items-center gap-2 hover:bg-liquid-accent transition-colors ${
                      language === lang.value ? 'bg-liquid-accent text-white' : 'text-gray-300'
                    }`}
                  >
                    <span>{lang.icon}</span>
                    <span>{lang.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Button
            onClick={onReview}
            loading={loading}
            disabled={!value.trim() || loading}
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          >
            Review Code
          </Button>
        </div>
      </CardHeader>

      <div className={`flex-1 relative rounded-xl overflow-hidden border transition-all duration-300 ${
        isFocused ? 'border-liquid-glow shadow-liquid-inner' : 'border-liquid-border'
      }`}>
        <div className="absolute top-0 left-0 right-0 h-8 bg-liquid-dark flex items-center px-4 gap-2 border-b border-liquid-border">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-xs text-gray-500 ml-2">{selectedLanguage.label}</span>
        </div>

        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
          placeholder="// Paste your code here...
// The AI will analyze it for:
// • Bugs and potential issues
// • Performance optimizations
// • Code style improvements
// • Security vulnerabilities"
          className="w-full h-full pt-10 p-4 bg-liquid-dark text-gray-100 placeholder-gray-600 resize-none focus:outline-none scrollbar-thin"
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
        />

        <div className="absolute bottom-3 right-4 text-xs text-gray-500">
          {value.split('\n').length} lines • {value.length} chars
        </div>
      </div>
    </Card>
  );
}
