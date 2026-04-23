import React from 'react';
import { Card } from './Card';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 mb-6">
      <Card padding="sm" className="mx-4">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-liquid-accent to-liquid-glow flex items-center justify-center shadow-liquid">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-liquid-dark animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">AI Code Reviewer</h1>
              <p className="text-xs text-gray-500">Powered by Advanced AI</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="liquid-button-secondary p-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>

            <div className="flex items-center gap-3 pl-4 border-l border-liquid-border">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-white">Developer</p>
                <p className="text-xs text-gray-500">Pro Plan</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold shadow-liquid">
                D
              </div>
            </div>
          </div>
        </div>
      </Card>
    </nav>
  );
}
