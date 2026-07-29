export interface OctaneTestCardProps {
  count: number;
  engineMode: 'Standard' | 'Turbo' | 'Hyper';
  onIncrement: () => void;
  onDecrement: () => void;
  onToggleMode: () => void;
  onReset: () => void;
}

export function OctaneTestCard({
  count,
  engineMode,
  onIncrement,
  onDecrement,
  onToggleMode,
  onReset,
}: OctaneTestCardProps) {
  const getBadgeStyle = (mode: string) => {
    switch (mode) {
      case 'Hyper':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      case 'Turbo':
        return 'bg-pink-500/20 text-pink-300 border-pink-500/40';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="w-full rounded-2xl border border-slate-800 bg-slate-900/90 backdrop-blur-xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-pink-400 animate-pulse" />
          <span className="text-xs font-mono font-medium text-pink-300">
            Octane Compat Hosted Island (#test-node)
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-mono">Engine Mode:</span>
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono border font-semibold ${getBadgeStyle(engineMode)}`}>
            {engineMode}
          </span>
        </div>
      </div>

      {/* Main Grid Metrics */}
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
            Engine Version
          </span>
          <span className="text-sm font-semibold font-mono text-slate-200">
            Octane ^0.1.18
          </span>
        </div>

        <div className="flex flex-col gap-1 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
          <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">
            Compatibility Wrapper
          </span>
          <span className="text-sm font-semibold font-mono text-emerald-400">
            &lt;OctaneCompat /&gt;
          </span>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800/80">
        <button
          onClick={onIncrement}
          className="px-4 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-medium text-xs transition active:scale-95 shadow-lg shadow-pink-950/40"
        >
          +1 Increment
        </button>
        <button
          onClick={onDecrement}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs transition active:scale-95 border border-slate-700"
        >
          -1 Decrement
        </button>
        <button
          onClick={onToggleMode}
          className="px-4 py-2 rounded-xl bg-purple-600/30 hover:bg-purple-600/40 text-purple-300 font-medium text-xs transition border border-purple-500/40 active:scale-95"
        >
          Toggle Mode ({engineMode})
        </button>
        <button
          onClick={onReset}
          className="px-4 py-2 rounded-xl bg-transparent hover:bg-slate-800 text-slate-400 hover:text-white font-medium text-xs transition border border-dashed border-slate-800"
        >
          Reset Playground
        </button>
      </div>
    </div>
  );
}
