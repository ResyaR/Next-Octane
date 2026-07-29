import Button from '../components/Button.tsrx';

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
}: OctaneTestCardProps) @{
  const badgeStyle =
    engineMode === 'Hyper' ? 'bg-purple-500/20 text-purple-300 border-purple-500/40' :
    engineMode === 'Turbo' ? 'bg-pink-500/20 text-pink-300 border-pink-500/40' :
    'bg-slate-800 text-slate-300 border-slate-700';

  <div class="w-full rounded-2xl border border-slate-800 bg-slate-900/90 backdrop-blur-xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl">
    <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
      <div class="flex items-center gap-2">
        <div class="h-2.5 w-2.5 rounded-full bg-pink-400 animate-pulse" />
        <span class="text-xs font-mono font-medium text-pink-300">
          Octane Native Island (#test-node)
        </span>
      </div>
      <div class="flex items-center gap-2">
        <span class="text-xs text-slate-400 font-mono">Engine Mode:</span>
        <span class={`px-2.5 py-0.5 rounded-full text-xs font-mono border font-semibold ${badgeStyle}`}>
          {engineMode}
        </span>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="flex flex-col gap-1 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
        <span class="text-[10px] text-slate-500 uppercase tracking-wider font-mono">State Count</span>
        <span class="text-4xl font-extrabold font-mono text-pink-400">{count}</span>
      </div>
      <div class="flex flex-col gap-1 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
        <span class="text-[10px] text-slate-500 uppercase tracking-wider font-mono">Engine Version</span>
        <span class="text-sm font-semibold font-mono text-slate-200">Octane ^0.1.18</span>
      </div>
      <div class="flex flex-col gap-1 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
        <span class="text-[10px] text-slate-500 uppercase tracking-wider font-mono">Compatibility Wrapper</span>
        <span class="text-sm font-semibold font-mono text-emerald-400">{`<OctaneCompat />`}</span>
      </div>
    </div>

    <div class="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800/80">
      <Button onClick={onIncrement} variant="btn">+1 Increment</Button>
      <Button onClick={onDecrement} variant="btn-flat">-1 Decrement</Button>
      <Button onClick={onToggleMode} variant="btn-outline">Toggle Mode ({engineMode})</Button>
      <Button onClick={onReset} variant="btn-ghost">Reset Playground</Button>
    </div>
  </div>
}
