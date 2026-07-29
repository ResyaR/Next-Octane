'use client';

import { useState } from 'react';
import { OctaneCompat } from 'octane/react';
import { OctaneTestCard } from './OctaneTestCard';
import { OctaneTestTable, PersonItem } from './OctaneTestTable';

export function OctaneTestSection() {
  const [testCount, setTestCount] = useState(42);
  const [engineMode, setEngineMode] = useState<'Standard' | 'Turbo' | 'Hyper'>('Standard');
  const [filterStatus, setFilterStatus] = useState<string>('Semua');

  const [people, setPeople] = useState<PersonItem[]>([
    { id: 'USR-001', name: 'Dominic Gannaway', email: 'dominic@octanejs.dev', role: 'Core Engine Creator', department: 'Framework Architecture', status: 'Aktif' },
    { id: 'USR-002', name: 'Resya R', email: 'resya@octane.dev', role: 'Lead Frontend Engineer', department: 'Engineering', status: 'Aktif' },
    { id: 'USR-003', name: 'Sarah Connor', email: 'sarah@cyberdyne.io', role: 'Security & QA Specialist', department: 'Quality Assurance', status: 'Aktif' },
    { id: 'USR-004', name: 'Alex Rivera', email: 'alex@antigravity.ai', role: 'AI Systems Architect', department: 'Product AI', status: 'Cuti' },
    { id: 'USR-005', name: 'Marcus Vance', email: 'marcus@vance.net', role: 'DevOps & Cloud Lead', department: 'Infrastructure', status: 'Aktif' },
    { id: 'USR-006', name: 'Elena Rostova', email: 'elena@rostova.org', role: 'UI/UX Principal Designer', department: 'Design System', status: 'Non Aktif' },
  ]);

  const handleIncrement = () => setTestCount(prev => prev + 1);
  const handleDecrement = () => setTestCount(prev => prev - 1);
  const handleToggleMode = () => {
    setEngineMode(prev => (prev === 'Standard' ? 'Turbo' : prev === 'Turbo' ? 'Hyper' : 'Standard'));
  };
  const handleReset = () => {
    setTestCount(42);
    setEngineMode('Standard');
    setFilterStatus('Semua');
  };

  const handleRefreshPeople = () => {
    setPeople(prev => [...prev].sort(() => Math.random() - 0.5));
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

      {/* Official Octane Standard People Table Island Hosted via OctaneCompat */}
      <OctaneCompat
        component={OctaneTestTable}
        props={{
          people,
          filterStatus,
          onFilterChange: setFilterStatus,
          onRefresh: handleRefreshPeople,
        }}
      />
    </section>
  );
}
