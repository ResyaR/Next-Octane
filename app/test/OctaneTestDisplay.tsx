'use client';

import { useState, useMemo } from 'react';

export function OctaneTestDisplay({
  count = 42,
  setCount,
  engineMode = 'Standard',
  setEngineMode,
}: {
  count?: number;
  setCount?: (val: number | ((prev: number) => number)) => void;
  engineMode?: 'Standard' | 'Turbo' | 'Hyper';
  setEngineMode?: (val: 'Standard' | 'Turbo' | 'Hyper') => void;
}) {
  const [activeTab, setActiveTab] = useState<'preview' | 'specs'>('preview');

  const modeBadgeColor = useMemo(() => {
    switch (engineMode) {
      case 'Hyper':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      case 'Turbo':
        return 'bg-pink-500/20 text-pink-300 border-pink-500/40';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  }, [engineMode]);

  return (
    <div className="w-full rounded-2xl border border-slate-800 bg-slate-900/90 backdrop-blur-xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('preview')}
            className={`px-3 py-1 rounded-full text-xs font-mono transition ${
              activeTab === 'preview'
                ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Live Preview
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            className={`px-3 py-1 rounded-full text-xs font-mono transition ${
              activeTab === 'specs'
                ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Octane Specs
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-mono">Engine Mode:</span>
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono border font-semibold ${modeBadgeColor}`}>
            {engineMode}
          </span>
        </div>
      </div>

      {/* Main Content Area */}
      {activeTab === 'preview' ? (
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">
                State Count
              </span>
              <span className="text-4xl font-extrabold font-mono text-pink-400">
                {count}
              </span>
            </div>

            <div className="flex flex-col gap-1 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">
                Engine Runtime
              </span>
              <span className="text-sm font-semibold font-mono text-slate-200">
                Octane ^0.1.18
              </span>
            </div>

            <div className="flex flex-col gap-1 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">
                Subtree Host
              </span>
              <span className="text-sm font-semibold font-mono text-emerald-400">
                OctaneCompat Island
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setCount?.(prev => prev + 1)}
              className="px-4 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-medium text-xs transition active:scale-95 shadow-lg shadow-pink-950/40"
            >
              +1 Increment
            </button>
            <button
              onClick={() => setCount?.(prev => prev - 1)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs transition active:scale-95 border border-slate-700"
            >
              -1 Decrement
            </button>
            <button
              onClick={() => setEngineMode?.(engineMode === 'Hyper' ? 'Standard' : engineMode === 'Turbo' ? 'Hyper' : 'Turbo')}
              className="px-4 py-2 rounded-xl bg-purple-600/30 hover:bg-purple-600/40 text-purple-300 font-medium text-xs transition border border-purple-500/40 active:scale-95"
            >
              Toggle Mode ({engineMode})
            </button>
            <button
              onClick={() => {
                setCount?.(42);
                setEngineMode?.('Standard');
              }}
              className="px-4 py-2 rounded-xl bg-transparent hover:bg-slate-800 text-slate-400 hover:text-white font-medium text-xs transition border border-dashed border-slate-800"
            >
              Reset Playground
            </button>
          </div>
        </div>
      ) : (
        <pre className="text-xs font-mono text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto leading-relaxed">
          <span className="text-pink-400">import</span> &#123; OctaneCompat &#125; <span className="text-pink-400">from</span> <span className="text-sky-300">'octane/react'</span>;<br /><br />
          <span className="text-slate-500">// Octane Engine Subtree Island hosted inside Next.js 16</span><br />
          <span className="text-purple-300">&lt;OctaneCompat&gt;</span><br />
          &nbsp;&nbsp;<span className="text-sky-300">&lt;OctaneTestDisplay count=&#123;count&#125; engineMode=&#123;engineMode&#125; /&gt;</span><br />
          <span className="text-purple-300">&lt;/OctaneCompat&gt;</span>
        </pre>
      )}
    </div>
  );
}
