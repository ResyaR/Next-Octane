'use client';

import { useState } from 'react';
import { OctaneCompat } from 'octane/react';
import { OctaneTestCard } from './OctaneTestCard';
import { OctaneTestTable, OctaneNodeItem } from './OctaneTestTable';

export function OctaneTestSection() {
  const [testCount, setTestCount] = useState(42);
  const [engineMode, setEngineMode] = useState<'Standard' | 'Turbo' | 'Hyper'>('Standard');
  const [filterMode, setFilterMode] = useState<string>('All');

  const [nodes, setNodes] = useState<OctaneNodeItem[]>([
    { id: 'OCT-01', name: 'Virtual DOM Bypass Engine', mode: 'Hyper', opsPerSec: '1,420,000', memory: '1.2 MB', latency: '0.12 ms', status: 'Active' },
    { id: 'OCT-02', name: 'AOT Hook Slot Compiler', mode: 'Hyper', opsPerSec: '2,150,000', memory: '1.8 MB', latency: '0.08 ms', status: 'Active' },
    { id: 'OCT-03', name: 'OctaneCompat Fiber Bridge', mode: 'Turbo', opsPerSec: '890,000', memory: '2.4 MB', latency: '0.24 ms', status: 'Active' },
    { id: 'OCT-04', name: 'Keyed @for Directive Reconciler', mode: 'Hyper', opsPerSec: '3,800,000', memory: '0.9 MB', latency: '0.04 ms', status: 'Active' },
    { id: 'OCT-05', name: 'Native Event Delegator', mode: 'Turbo', opsPerSec: '940,000', memory: '1.5 MB', latency: '0.19 ms', status: 'Optimizing' },
    { id: 'OCT-06', name: 'LIS Reconciler Engine', mode: 'Standard', opsPerSec: '620,000', memory: '2.8 MB', latency: '0.45 ms', status: 'Idle' },
  ]);

  const handleIncrement = () => setTestCount(prev => prev + 1);
  const handleDecrement = () => setTestCount(prev => prev - 1);
  const handleToggleMode = () => {
    setEngineMode(prev => (prev === 'Standard' ? 'Turbo' : prev === 'Turbo' ? 'Hyper' : 'Standard'));
  };
  const handleReset = () => {
    setTestCount(42);
    setEngineMode('Standard');
    setFilterMode('All');
  };

  const handleRefreshNodes = () => {
    setNodes(prev => prev.map(n => ({
      ...n,
      opsPerSec: (Math.floor(Math.random() * 2000000) + 1000000).toLocaleString(),
      latency: (Math.random() * 0.3 + 0.05).toFixed(2) + ' ms',
    })));
  };

  return (
    <section className="w-full flex flex-col gap-8">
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

      {/* Official Octane Data Table Island Hosted via OctaneCompat */}
      <OctaneCompat
        component={OctaneTestTable}
        props={{
          nodes,
          filterMode,
          onFilterChange: setFilterMode,
          onRefresh: handleRefreshNodes,
        }}
      />
    </section>
  );
}
