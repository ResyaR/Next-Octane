'use client';

import { useState } from 'react';
import { OctaneCompat } from 'octane/react';
import { OctaneTestDisplay } from './OctaneTestDisplay';

export function OctaneTestSection() {
  const [testCount, setTestCount] = useState(42);
  const [engineMode, setEngineMode] = useState<'Standard' | 'Turbo' | 'Hyper'>('Standard');

  return (
    <section className="w-full flex flex-col gap-6">
      <OctaneCompat>
        <OctaneTestDisplay
          count={testCount}
          setCount={setTestCount}
          engineMode={engineMode}
          setEngineMode={setEngineMode}
        />
      </OctaneCompat>
    </section>
  );
}
