import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './Card';
import { Skeleton, SkeletonCode } from './Skeleton';

const SectionIcon = ({ type }) => {
  const icons = {
    bugs: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    fixes: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    optimized: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    explanation: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };
  return icons[type] || null;
};

const SectionColors = {
  bugs: 'from-red-500/20 to-red-600/10 border-red-500/30',
  fixes: 'from-yellow-500/20 to-orange-600/10 border-yellow-500/30',
  optimized: 'from-green-500/20 to-emerald-600/10 border-green-500/30',
  explanation: 'from-blue-500/20 to-indigo-600/10 border-blue-500/30',
};

function OutputSection({ title, type, children, defaultOpen = true, loading }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  if (loading) {
    return (
      <div className="border border-liquid-border rounded-xl overflow-hidden">
        <button
          className="w-full px-4 py-3 bg-liquid-primary flex items-center justify-between"
          disabled
        >
          <div className="flex items-center gap-2">
            <Skeleton className="w-5 h-5 rounded" />
            <Skeleton className="w-32 h-4" />
          </div>
        </button>
        <div className="p-4">
          <SkeletonCode />
        </div>
      </div>
    );
  }

  return (
    <div className={`border rounded-xl overflow-hidden transition-all duration-300 ${SectionColors[type]}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-gray-300">
            <SectionIcon type={type} />
          </span>
          <span className="font-medium text-white">{title}</span>
          {children && (
            <span className="px-2 py-0.5 text-xs bg-white/10 rounded-full text-gray-300">
              {Array.isArray(children) ? children.length : 1}
            </span>
          )}
        </div>
        <svg
          className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="px-4 py-3 bg-black/20 border-t border-white/5">
          {children}
        </div>
      )}
    </div>
  );
}

function BugItem({ bug }) {
  const severityColors = {
    critical: 'bg-red-500',
    high: 'bg-orange-500',
    medium: 'bg-yellow-500',
    low: 'bg-blue-500',
  };

  return (
    <div className="p-3 bg-liquid-dark rounded-xl border border-liquid-border mb-2 last:mb-0">
      <div className="flex items-start gap-3">
        <span className={`px-2 py-1 text-xs font-medium rounded ${severityColors[bug.severity]} text-white`}>
          {bug.severity.toUpperCase()}
        </span>
        <div className="flex-1">
          <p className="text-gray-200 text-sm">{bug.description}</p>
          <p className="text-gray-500 text-xs mt-1">Line {bug.line}</p>
        </div>
      </div>
    </div>
  );
}

function FixItem({ fix }) {
  return (
    <div className="p-3 bg-liquid-dark rounded-xl border border-liquid-border mb-2 last:mb-0">
      <p className="text-gray-200 text-sm mb-2">{fix.description}</p>
      {fix.code && (
        <pre className="bg-black/30 rounded-lg p-3 overflow-x-auto">
          <code className="text-xs text-green-400">{fix.code}</code>
        </pre>
      )}
    </div>
  );
}

export function OutputPanel({ reviewResult, loading }) {
  if (!reviewResult && !loading) {
    return (
      <Card className="h-full flex items-center justify-center" hover={false}>
        <div className="text-center text-gray-500">
          <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 18v2m6-2v2M9 10v.01M15 10v.01M12 12a2 2 0 110-4 2 2 0 010 4zm0 6a2 2 0 110-4 2 2 0 010 4z" />
          </svg>
          <p className="text-lg font-medium">No review yet</p>
          <p className="text-sm mt-1">Paste your code and click "Review Code" to get started</p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <OutputSection title="Bugs Found" type="bugs" loading={loading}>
        {reviewResult?.bugs?.length > 0 ? (
          reviewResult.bugs.map((bug, index) => (
            <BugItem key={index} bug={bug} />
          ))
        ) : (
          !loading && <p className="text-green-400 text-sm">No bugs detected! Great job! 🎉</p>
        )}
      </OutputSection>

      <OutputSection title="Suggested Fixes" type="fixes" loading={loading}>
        {reviewResult?.fixes?.length > 0 ? (
          reviewResult.fixes.map((fix, index) => (
            <FixItem key={index} fix={fix} />
          ))
        ) : (
          !loading && <p className="text-gray-400 text-sm">No fixes needed</p>
        )}
      </OutputSection>

      <OutputSection title="Optimized Code" type="optimized" loading={loading}>
        {reviewResult?.optimizedCode && (
          <pre className="bg-black/30 rounded-xl p-4 overflow-x-auto scrollbar-thin">
            <code className="text-sm text-green-400">{reviewResult.optimizedCode}</code>
          </pre>
        )}
      </OutputSection>

      <OutputSection title="Explanation" type="explanation" loading={loading}>
        {reviewResult?.explanation && (
          <div className="text-gray-300 text-sm leading-relaxed">
            {reviewResult.explanation}
          </div>
        )}
      </OutputSection>
    </div>
  );
}
