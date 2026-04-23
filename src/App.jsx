import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { CodeEditor } from './components/CodeEditor';
import { OutputPanel } from './components/OutputPanel';
import { DiffViewer } from './components/DiffViewer';
import { HistorySidebar } from './components/HistorySidebar';
import { generateMockReview, loadHistory, saveToHistory, deleteFromHistory } from './services/mockData';

function App() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [loading, setLoading] = useState(false);
  const [reviewResult, setReviewResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [currentReviewId, setCurrentReviewId] = useState(null);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const handleReview = useCallback(async () => {
    if (!code.trim()) return;

    setLoading(true);
    try {
      const result = await generateMockReview(language, code);
      setReviewResult(result);
      setCurrentReviewId(result.id);
      const newHistory = saveToHistory({
        ...result,
        title: code.split('\n').slice(0, 2).join(' ').substring(0, 50) || `${language} snippet`,
        originalCode: code,
      });
      setHistory(newHistory);
    } catch (error) {
      console.error('Review failed:', error);
    } finally {
      setLoading(false);
    }
  }, [code, language]);

  const handleHistorySelect = useCallback((item) => {
    setCode(item.originalCode || '');
    setLanguage(item.language);
    setReviewResult(item);
    setCurrentReviewId(item.id);
  }, []);

  const handleHistoryDelete = useCallback((id) => {
    const newHistory = deleteFromHistory(id);
    setHistory(newHistory);
    if (currentReviewId === id) {
      setReviewResult(null);
      setCurrentReviewId(null);
    }
  }, [currentReviewId]);

  const handleClearEditor = useCallback(() => {
    setCode('');
    setReviewResult(null);
    setCurrentReviewId(null);
  }, []);

  return (
    <div className="min-h-screen pb-8">
      <Navbar />

      <main className="px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="min-h-[500px]">
            <CodeEditor
              value={code}
              onChange={setCode}
              language={language}
              onLanguageChange={setLanguage}
              onReview={handleReview}
              loading={loading}
            />
          </div>

          <div className="min-h-[500px]">
            <OutputPanel reviewResult={reviewResult} loading={loading} />
          </div>
        </div>

        {reviewResult?.optimizedCode && (
          <DiffViewer
            original={code}
            optimized={reviewResult.optimizedCode}
            loading={loading}
          />
        )}
      </main>

      <HistorySidebar
        history={history}
        currentId={currentReviewId}
        onSelect={handleHistorySelect}
        onDelete={handleHistoryDelete}
        loading={loading}
      />

      {reviewResult && (
        <div className="fixed bottom-4 left-4 z-40">
          <button
            onClick={handleClearEditor}
            className="liquid-button-secondary flex items-center gap-2 text-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Clear
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
