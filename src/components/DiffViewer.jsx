import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle } from './Card';
import { Button } from './Button';

function tokenize(code) {
  return code.split(/(\s+|[{}()\[\];,.])/g).filter(Boolean);
}

function computeDiff(original, optimized) {
  const originalTokens = tokenize(original);
  const optimizedTokens = tokenize(optimized);

  const diff = [];
  let i = 0, j = 0;

  while (i < originalTokens.length || j < optimizedTokens.length) {
    if (i >= originalTokens.length) {
      diff.push({ type: 'added', value: optimizedTokens[j], line: j });
      j++;
    } else if (j >= optimizedTokens.length) {
      diff.push({ type: 'removed', value: originalTokens[i], line: i });
      i++;
    } else if (originalTokens[i] === optimizedTokens[j]) {
      diff.push({ type: 'unchanged', value: originalTokens[i], line: i });
      i++;
      j++;
    } else {
      const foundInOriginal = optimizedTokens.slice(j, j + 5).includes(originalTokens[i]);
      const foundInOptimized = originalTokens.slice(i, i + 5).includes(optimizedTokens[j]);

      if (!foundInOriginal) {
        diff.push({ type: 'added', value: optimizedTokens[j], line: j });
        j++;
      } else if (!foundInOptimized) {
        diff.push({ type: 'removed', value: originalTokens[i], line: i });
        i++;
      } else {
        diff.push({ type: 'changed', from: originalTokens[i], to: optimizedTokens[j] });
        i++;
        j++;
      }
    }
  }

  return diff;
}

export function DiffViewer({ original, optimized, loading }) {
  const [viewMode, setViewMode] = useState('split');
  const [expanded, setExpanded] = useState(true);

  const diff = useMemo(() => {
    if (!original || !optimized) return [];
    return computeDiff(original, optimized);
  }, [original, optimized]);

  const stats = useMemo(() => {
    const additions = diff.filter(d => d.type === 'added').length;
    const deletions = diff.filter(d => d.type === 'removed').length;
    const changes = diff.filter(d => d.type === 'changed').length;
    return { additions, deletions, changes };
  }, [diff]);

  if (!original && !loading) {
    return null;
  }

  return (
    <Card className="mt-6" hover={false}>
      <CardHeader>
        <CardTitle>Diff Viewer</CardTitle>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded bg-green-500/20 border border-green-500" />
              <span className="text-gray-400">{stats.additions} +</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded bg-red-500/20 border border-red-500" />
              <span className="text-gray-400">{stats.deletions} -</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded bg-yellow-500/20 border border-yellow-500" />
              <span className="text-gray-400">{stats.changes} ~</span>
            </span>
          </div>

          <div className="flex border border-liquid-border rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('split')}
              className={`px-3 py-1.5 text-sm transition-colors ${
                viewMode === 'split' ? 'bg-liquid-accent text-white' : 'bg-liquid-primary text-gray-400 hover:text-white'
              }`}
            >
              Split
            </button>
            <button
              onClick={() => setViewMode('unified')}
              className={`px-3 py-1.5 text-sm transition-colors ${
                viewMode === 'unified' ? 'bg-liquid-accent text-white' : 'bg-liquid-primary text-gray-400 hover:text-white'
              }`}
            >
              Unified
            </button>
          </div>

          <Button variant="ghost" size="sm" onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Collapse' : 'Expand'}
          </Button>
        </div>
      </CardHeader>

      {expanded && (
        <>
          {viewMode === 'split' ? (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-gray-500 mb-2 px-2">Original</div>
                <pre className="bg-black/30 rounded-xl p-4 overflow-x-auto scrollbar-thin max-h-96">
                  <code className="text-sm text-gray-300">{original}</code>
                </pre>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-2 px-2">Optimized</div>
                <pre className="bg-black/30 rounded-xl p-4 overflow-x-auto scrollbar-thin max-h-96">
                  <code className="text-sm">
                    {optimized?.split('\n').map((line, i) => (
                      <div key={i} className={line !== original?.split('\n')[i] ? 'text-green-400 bg-green-500/10 -mx-4 px-4' : 'text-gray-300'}>
                        <span className="w-8 inline-block text-gray-600 select-none">{i + 1}</span>
                        {line}
                      </div>
                    ))}
                  </code>
                </pre>
              </div>
            </div>
          ) : (
            <pre className="bg-black/30 rounded-xl p-4 overflow-x-auto scrollbar-thin max-h-96">
              <code className="text-sm">
                {diff.map((item, i) => {
                  if (item.type === 'added') {
                    return (
                      <span key={i} className="bg-green-500/20 text-green-400 px-0.5 rounded">
                        {item.value}
                      </span>
                    );
                  }
                  if (item.type === 'removed') {
                    return (
                      <span key={i} className="bg-red-500/20 text-red-400 line-through px-0.5 rounded">
                        {item.value}
                      </span>
                    );
                  }
                  if (item.type === 'changed') {
                    return (
                      <span key={i}>
                        <span className="bg-red-500/20 text-red-400 line-through px-0.5 rounded">{item.from}</span>
                        <span className="bg-green-500/20 text-green-400 px-0.5 rounded">{item.to}</span>
                      </span>
                    );
                  }
                  return <span key={i} className="text-gray-300">{item.value}</span>;
                })}
              </code>
            </pre>
          )}
        </>
      )}
    </Card>
  );
}
