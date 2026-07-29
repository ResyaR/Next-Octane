import { useState } from 'octane';

export function CounterDisplay({
  count = 100,
  userStatus = "Aktif"
}: {
  count?: number;
  userStatus?: string;
}) {
  const [activeTab, setActiveTab] = useState<'state' | 'code'>('state');

  const isStateTab = activeTab === 'state';

  return (
    <div className="w-full rounded-2xl border border-slate-800/80 bg-slate-950/90 backdrop-blur-2xl shadow-2xl shadow-pink-950/20 overflow-hidden font-mono text-xs">
      {/* Editor Tab Header */}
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
              isStateTab
                ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Live Node State
          </button>

          <button
            onClick={() => setActiveTab('code')}
            className={`px-3 py-1 rounded-full text-[11px] font-medium transition ${
              !isStateTab
                ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            CounterDisplay.tsrx
          </button>
        </div>

        <div className="flex items-center gap-2 text-[10px] text-pink-400">
          <span className="h-1.5 w-1.5 rounded-full bg-pink-400 animate-pulse" />
          <span>Octane Engine Powered</span>
        </div>
      </div>

      {/* Main Body */}
      <div className="p-6 sm:p-8 min-h-[260px] flex flex-col justify-between">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3.5 py-1 text-[11px] text-slate-300 border border-slate-800">
              <div className={`h-2 w-2 rounded-full ${userStatus === 'Aktif' ? 'bg-pink-400 animate-pulse' : 'bg-slate-500'}`} />
              <span>Engine Status:</span>
              <span className="font-bold text-pink-300 font-mono">
                {userStatus}
              </span>
            </div>
            <span className="text-[10px] text-slate-500">Node #01</span>
          </div>

          <div className="flex flex-col items-start gap-1">
            <span className="text-[10px] uppercase text-slate-500 tracking-wider">
              Live State Count
            </span>
            <span className="text-6xl sm:text-7xl font-black font-mono tracking-tighter text-white drop-shadow-[0_0_30px_rgba(236,72,153,0.3)] select-none">
              {count}
            </span>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-500">
          <span>Octane Engine .tsrx Primitive</span>
          <span className="text-pink-400">Official Octane UI Engine</span>
        </div>
      </div>
    </div>
  );
}
