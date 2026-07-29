import { useState, useEffect } from 'octane';
import Button from './Button.tsrx';

export function CounterButton(&{
  count = 100,
  setCount,
  userStatus = "Aktif",
  setUserStatus
}: {
  count?: number;
  setCount?: (val: number | ((prev: number) => number)) => void;
  userStatus?: string;
  setUserStatus?: (val: string | ((prev: string) => string)) => void;
}) @{
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleIncrement() {
    setCount?.((prev: number) => prev + 1);
  }

  function handleDecrement() {
    setCount?.((prev: number) => prev - 1);
  }

  function handleReset() {
    setCount?.(100);
    setUserStatus?.('Aktif');
  }

  function handleToggleStatus() {
    setUserStatus?.((prev: string) => (prev === 'Aktif' ? 'Non Aktif' : 'Aktif'));
  }

  function handleAsyncAction() {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setCount?.((prev: number) => prev + 10);
    setTimeout(() => {
      setIsSubmitting(false);
    }, 400);
  }

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toLowerCase();
      if (key === 'c') handleIncrement();
      else if (key === 'd') handleDecrement();
      else if (key === 's') handleToggleStatus();
      else if (key === 'a') handleAsyncAction();
      else if (key === 'r') handleReset();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  <div class="flex flex-col gap-3 w-full">
    <div class="grid grid-cols-2 gap-2.5 w-full">
      <Button onClick={handleIncrement} variant="btn" class="w-full justify-between">
        <span>+1 Increment</span>
        <kbd class="bg-pink-950/80 text-pink-300 px-1.5 py-0.5 rounded text-[9px] font-mono border border-pink-700/60">C</kbd>
      </Button>

      <Button onClick={handleDecrement} variant="btn-flat" class="w-full justify-between">
        <span>-1 Decrement</span>
        <kbd class="bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded text-[9px] font-mono border border-slate-700">D</kbd>
      </Button>

      <Button onClick={handleToggleStatus} variant="btn-outline" class="w-full justify-between">
        <span>Toggle Status</span>
        <kbd class="bg-pink-950/80 text-pink-300 px-1.5 py-0.5 rounded text-[9px] font-mono border border-pink-700/60">S</kbd>
      </Button>

      <Button onClick={handleAsyncAction} isLoading={isSubmitting} variant="btn-outline" class="w-full justify-between text-pink-300 border-pink-500/40 hover:bg-pink-950/40">
        <span>+10 Octane</span>
        <kbd class="bg-pink-950/80 text-pink-300 px-1.5 py-0.5 rounded text-[9px] font-mono border border-pink-700/60">A</kbd>
      </Button>
    </div>

    <Button onClick={handleReset} variant="btn-ghost" class="w-full justify-between text-slate-400 hover:text-white border border-dashed border-slate-700/80">
      <span>Reset All State</span>
      <kbd class="bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded text-[9px] font-mono border border-slate-700">R</kbd>
    </Button>
  </div>
}
