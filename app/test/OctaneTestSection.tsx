'use client';

import { useState } from 'react';
import { createElement as createOctaneElement } from 'octane';
import { OctaneCompat } from 'octane/react';
import Table, { typePrototypeTable } from '../components/Table';
import { OctaneTestCard } from './OctaneTestCard';

export function OctaneTestSection() {
  const [testCount, setTestCount] = useState(42);
  const [engineMode, setEngineMode] = useState<'Standard' | 'Turbo' | 'Hyper'>('Standard');

  const [tableData, setTableData] = useState([
    { id: 'USR-001', name: 'Dominic Gannaway', email: 'dominic@octanejs.dev', role: 'Core Engine Creator', department: 'Framework Architecture', status: 'Aktif' },
    { id: 'USR-002', name: 'Resya R', email: 'resya@octane.dev', role: 'Lead Frontend Engineer', department: 'Engineering', status: 'Aktif' },
    { id: 'USR-003', name: 'Sarah Connor', email: 'sarah@cyberdyne.io', role: 'Security & QA Specialist', department: 'Quality Assurance', status: 'Aktif' },
    { id: 'USR-004', name: 'Alex Rivera', email: 'alex@antigravity.ai', role: 'AI Systems Architect', department: 'Product AI', status: 'Cuti' },
    { id: 'USR-005', name: 'Marcus Vance', email: 'marcus@vance.net', role: 'DevOps & Cloud Lead', department: 'Infrastructure', status: 'Aktif' },
    { id: 'USR-006', name: 'Elena Rostova', email: 'elena@rostova.org', role: 'UI/UX Principal Designer', department: 'Design System', status: 'Non Aktif' },
  ]);

  const [selectedRows, setSelectedRows] = useState<Array<Record<string, any>>>([]);

  const prototypes: typePrototypeTable[] = [
    { name: '#numRow', label: 'No.', render: (_: any, idx?: number) => `#${idx ?? 1}` },
    { name: 'id', label: 'ID Pengguna' },
    { name: 'name', label: 'Nama Lengkap' },
    { name: 'email', label: 'Email' },
    { name: 'role', label: 'Jabatan' },
    { name: 'department', label: 'Departemen' },
    {
      name: 'status',
      label: 'Status',
      render: (row: any) =>
        createOctaneElement('span', {
          className: `px-2.5 py-0.5 rounded text-[11px] font-medium border ${
            row.status === 'Aktif'
              ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
              : row.status === 'Cuti'
              ? 'bg-amber-500/10 text-amber-300 border-amber-500/20'
              : 'bg-slate-800 text-slate-400 border-slate-700'
          }`,
          children: row.status
        })
    },
    { name: '#actions', label: 'Aksi' }
  ];

  const actionsSingle = [
    { label: 'detail', onClick: (row: any) => alert(`[Aksi Octane Table] Detail: ${row.name}`) },
    { label: 'edit', onClick: (row: any) => alert(`[Aksi Octane Table] Edit: ${row.name}`) },
    {
      label: 'hapus',
      onClick: (row: any) => {
        if (confirm(`Hapus data ${row.name}?`)) {
          setTableData(prev => prev.filter(r => r.id !== row.id));
          setSelectedRows(prev => prev.filter(r => r.id !== row.id));
        }
      }
    },
  ];

  const handleToggleSelectAll = (checked: boolean) => {
    setSelectedRows(checked ? [...tableData] : []);
  };

  const handleToggleSelectRow = (row: Record<string, any>) => {
    setSelectedRows(prev => {
      const exists = prev.some(r => r.id === row.id);
      if (exists) return prev.filter(r => r.id !== row.id);
      return [...prev, row];
    });
  };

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

      {/* Pure Octane Engine Table Component (Table.tsx) Hosted via OctaneCompat */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-pink-400 animate-pulse" />
            <h3 className="text-base font-semibold text-white tracking-tight">
              Tabel Pengguna Enterprise (Pure Octane Table.tsx via &lt;OctaneCompat /&gt;)
            </h3>
          </div>
          <span className="text-xs font-mono text-pink-400 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-full">
            Table.tsx (Octane Engine)
          </span>
        </div>

        <OctaneCompat
          component={Table}
          props={{
            prototypeTable: prototypes,
            actionsSingle: actionsSingle as any,
            data: tableData,
            selectedRows,
            primaryKey: 'id',
            onToggleSelectAll: handleToggleSelectAll,
            onToggleSelectRow: handleToggleSelectRow,
          }}
        />
      </div>
    </section>
  );
}
