'use client';

import { useState } from 'react';
import { OctaneCompat } from 'octane/react';
import { OctaneTestCard } from './OctaneTestCard';

export function OctaneTestSection() {
  const [testCount, setTestCount] = useState(42);
  const [engineMode, setEngineMode] = useState<'Standard' | 'Turbo' | 'Hyper'>('Standard');

  const handleIncrement = () => setTestCount(prev => prev + 1);
  const handleDecrement = () => setTestCount(prev => prev - 1);
  const handleToggleMode = () => {
    setEngineMode(prev => (prev === 'Standard' ? 'Turbo' : prev === 'Turbo' ? 'Hyper' : 'Standard'));
  };
  const handleReset = () => {
    setTestCount(42);
    setEngineMode('Standard');
  };

  return (
    <section className="w-full flex flex-col gap-6">
      {/* Official Octane Island Subtree Hosted via OctaneCompat */}
      <OctaneCompat
        component={OctaneTestCard}
        props={{
          count: testCount,
          engineMode,
          onIncrement: handleIncrement,
          onDecrement: handleDecrement,
          onToggleMode: handleToggleMode,
          onReset: handleReset,
        }}
      />
    </section>
  );
}
