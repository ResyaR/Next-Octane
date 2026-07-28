'use client';

import { useState, useEffect as useReactEffect } from 'react';
import { get, set } from 'octanejs';
import { globalCountSignal, userStatusSignal } from './CounterDisplay';
import Button from './Button';

export function CounterButton() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleIncrement = () => {
    set(globalCountSignal, get(globalCountSignal) + 1);
  };

  const handleDecrement = () => {
    set(globalCountSignal, get(globalCountSignal) - 1);
  };

  const handleReset = () => {
    set(globalCountSignal, 100);
  };

  const handleToggleStatus = () => {
    const current = get(userStatusSignal);
    set(userStatusSignal, current === 'Aktif' ? 'Non Aktif' : 'Aktif');
  };

  const handleAsyncAction = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    set(globalCountSignal, get(globalCountSignal) + 10);
    const timer = setTimeout(() => {
      setIsSubmitting(false);
    }, 400);
    return () => clearTimeout(timer);
  };

  // Keyboard Shortcuts Listener (C, D, S, A, R)
  useReactEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toLowerCase();
      if (key === 'c') handleIncrement();
      else if (key === 'd') handleDecrement();
      else if (key === 's') handleToggleStatus();
      else if (key === 'a') handleAsyncAction();
      else if (key === 'r') handleReset();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSubmitting]);

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="grid grid-cols-2 gap-2.5 w-full">
        <Button
          onClick={handleIncrement}
          variant="btn"
          className="w-full justify-between"
        >
          <span>+1 Increment</span>
          <kbd className="bg-pink-950/80 text-pink-300 px-1.5 py-0.5 rounded text-[9px] font-mono border border-pink-700/60">C</kbd>
        </Button>

        <Button
          onClick={handleDecrement}
          variant="btn-flat"
          className="w-full justify-between"
        >
          <span>-1 Decrement</span>
          <kbd className="bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded text-[9px] font-mono border border-slate-700">D</kbd>
        </Button>

        <Button
          onClick={handleToggleStatus}
          variant="btn-outline"
          className="w-full justify-between"
        >
          <span>Toggle Status</span>
          <kbd className="bg-pink-950/80 text-pink-300 px-1.5 py-0.5 rounded text-[9px] font-mono border border-pink-700/60">S</kbd>
        </Button>

        <Button
          onClick={handleAsyncAction}
          isLoading={isSubmitting}
          variant="btn-outline"
          className="w-full justify-between text-pink-300 border-pink-500/40 hover:bg-pink-950/40"
        >
          <span>+10 Signal</span>
          <kbd className="bg-pink-950/80 text-pink-300 px-1.5 py-0.5 rounded text-[9px] font-mono border border-pink-700/60">A</kbd>
        </Button>
      </div>

      <Button
        onClick={handleReset}
        variant="btn-ghost"
        className="w-full justify-between text-slate-400 hover:text-white border border-dashed border-slate-700/80"
      >
        <span>Reset All Signals</span>
        <kbd className="bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded text-[9px] font-mono border border-slate-700">R</kbd>
      </Button>
    </div>
  );
}
