'use client';

import { useRef, useEffect as useReactEffect, useState } from 'react';
import { createSignal, createEffect, get } from 'octanejs';

// OctaneJS Signals defined directly inside component file
export const globalCountSignal = createSignal(100);
export const userStatusSignal = createSignal("Aktif");

export function CounterDisplay() {
  const [activeTab, setActiveTab] = useState<'state' | 'code'>('state');
  const countRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useReactEffect(() => {
    const disposeCount = createEffect(() => {
      const val = get(globalCountSignal);
      if (countRef.current) countRef.current.textContent = String(val);
    }, [globalCountSignal]);

    const disposeStatus = createEffect(() => {
      const status = get(userStatusSignal);
      if (statusRef.current) statusRef.current.textContent = status;
      if (dotRef.current) {
        if (status === 'Aktif') {
          dotRef.current.className = 'h-2 w-2 rounded-full bg-pink-400 animate-pulse';
        } else {
          dotRef.current.className = 'h-2 w-2 rounded-full bg-slate-500';
        }
      }
    }, [userStatusSignal]);

    return () => {
      if (typeof disposeCount === 'function') (disposeCount as () => void)();
      if (typeof disposeStatus === 'function') (disposeStatus as () => void)();
    };
  }, []);

  return (
    <div className="w-full rounded-2xl border border-slate-800/80 bg-slate-950/90 backdrop-blur-2xl shadow-2xl shadow-pink-950/20 overflow-hidden font-mono text-xs">
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/80 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-2">
            <span className="h-3 w-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="h-3 w-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>

          <button
            onClick={() => setActiveTab('state')}
            className={`px-3 py-1 rounded-full text-[11px] font-medium transition ${
              activeTab === 'state'
                ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Live Node State
          </button>

          <button
            onClick={() => setActiveTab('code')}
            className={`px-3 py-1 rounded-full text-[11px] font-medium transition ${
              activeTab === 'code'
                ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            CounterDisplay.tsx
          </button>
        </div>

        <div className="flex items-center gap-2 text-[10px] text-pink-400">
          <span className="h-1.5 w-1.5 rounded-full bg-pink-400 animate-pulse" />
          <span>0x VDOM Overhead</span>
        </div>
      </div>

      <div className="p-6 sm:p-8 min-h-[260px] flex flex-col justify-between">
        {activeTab === 'state' ? (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3.5 py-1 text-[11px] text-slate-300 border border-slate-800">
                <div ref={dotRef} className="h-2 w-2 rounded-full bg-pink-400 animate-pulse" />
                <span>Engine Status:</span>
                <span ref={statusRef} className="font-bold text-pink-300 font-mono">
                  Aktif
                </span>
              </div>
              <span className="text-[10px] text-slate-500">Node #01</span>
            </div>

            <div className="flex flex-col items-start gap-1">
              <span className="text-[10px] uppercase text-slate-500 tracking-wider">
                Live Signal Count
              </span>
              <span
                ref={countRef}
                className="text-6xl sm:text-7xl font-black font-mono tracking-tighter text-white drop-shadow-[0_0_30px_rgba(236,72,153,0.3)] select-none"
              >
                100
              </span>
            </div>
          </div>
        ) : (
          <pre className="text-slate-300 leading-relaxed text-[11px] overflow-x-auto p-2">
            <span className="text-pink-400">import</span> &#123; createSignal, createEffect, get, set &#125; <span className="text-pink-400">from</span> <span className="text-sky-300">'octanejs'</span>;<br /><br />
            <span className="text-slate-500">// Combined OctaneJS Signals</span><br />
            <span className="text-pink-400">export const</span> globalCountSignal = <span className="text-purple-300">createSignal</span>(<span className="text-amber-400">100</span>);<br />
            <span className="text-pink-400">export const</span> userStatusSignal = <span className="text-purple-300">createSignal</span>(<span className="text-sky-300">"Aktif"</span>);<br /><br />
            <span className="text-slate-500">// Direct Node Mutation Effect</span><br />
            <span className="text-purple-300">createEffect</span>(() =&gt; &#123;<br />
            &nbsp;&nbsp;console.<span className="text-purple-300">log</span>(<span className="text-sky-300">'Count:'</span>, <span className="text-purple-300">get</span>(globalCountSignal));<br />
            &#125;, [globalCountSignal]);
          </pre>
        )}

        <div className="pt-4 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-500">
          <span>OctaneJS Engine Primitive</span>
          <span className="text-pink-400">Combined Component & Signals</span>
        </div>
      </div>
    </div>
  );
}
