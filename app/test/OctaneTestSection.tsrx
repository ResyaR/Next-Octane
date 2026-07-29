import { useState } from 'octane';
import Table, { typePrototypeTable } from '../components/Table.tsrx';
import { OctaneTestCard } from './OctaneTestCard.tsrx';

export function OctaneTestSection() {
  const [testCount, setTestCount] = useState(42);
  const [engineMode, setEngineMode] = useState<'Standard' | 'Turbo' | 'Hyper'>('Standard');

  const [tableData, setTableData] = useState([
    { id: 'ANIM-001', name: 'Harimau Sumatra', email: 'sumatran.tiger@jungle.wild', role: 'Apex Predator', department: 'Mamalia Karnivora', status: 'Aktif' },
    { id: 'ANIM-002', name: 'Elang Jawa', email: 'javan.eagle@sky.wild', role: 'Sky Hunter', department: 'Unggas Aves', status: 'Aktif' },
    { id: 'ANIM-003', name: 'Komodo Dragon', email: 'komodo@komodoisland.wild', role: 'Reptile King', department: 'Reptilia', status: 'Aktif' },
    { id: 'ANIM-004', name: 'Orangutan Borneo', email: 'orangutan@borneo.forest', role: 'Canopy Specialist', department: 'Primata', status: 'Cuti' },
    { id: 'ANIM-005', name: 'Penyu Hijau', email: 'green.turtle@ocean.deep', role: 'Ocean Navigator', department: 'Reptilia Laut', status: 'Aktif' },
    { id: 'ANIM-006', name: 'Badak Jawa', email: 'rhino@ujungkulon.park', role: 'Forest Guardian', department: 'Mamalia Herbivora', status: 'Non Aktif' },
  ]);

  const [selectedRows, setSelectedRows] = useState<Array<Record<string, any>>>([]);

  const prototypes: typePrototypeTable[] = [
    { name: '#numRow', label: 'No.', render: (_: any, idx?: number) => `#${idx ?? 1}` },
    { name: 'id', label: 'ID Satwa' },
    { name: 'name', label: 'Nama Hewan' },
    { name: 'email', label: 'Email Habitat' },
    { name: 'role', label: 'Peran Ekosistem' },
    { name: 'department', label: 'Kategori Spesies' },
    {
      name: 'status',
      label: 'Status Conservation',
      render: (row: any) => (
        <span className={`px-2.5 py-0.5 rounded text-[11px] font-medium border ${
          row.status === 'Aktif'
            ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
            : row.status === 'Cuti'
            ? 'bg-amber-500/10 text-amber-300 border-amber-500/20'
            : 'bg-slate-800 text-slate-400 border-slate-700'
        }`}>
          {row.status}
        </span>
      )
    },
    { name: '#actions', label: 'Aksi' }
  ];

  const actionsSingle = [
    { label: 'detail', onClick: (row: any) => alert(`[Octane .tsrx Table] Detail Satwa: ${row.name}`) },
    { label: 'edit', onClick: (row: any) => alert(`[Octane .tsrx Table] Edit Satwa: ${row.name}`) },
    {
      label: 'hapus',
      onClick: (row: any) => {
        if (confirm(`Hapus data ${row.name}?`)) {
          setTableData((prev: any[]) => prev.filter((r: any) => r.id !== row.id));
          setSelectedRows((prev: any[]) => prev.filter((r: any) => r.id !== row.id));
        }
      }
    },
  ];

  const handleToggleSelectAll = (checked: boolean) => {
    setSelectedRows(checked ? [...tableData] : []);
  };

  const handleToggleSelectRow = (row: Record<string, any>) => {
    setSelectedRows((prev: any[]) => {
      const exists = prev.some((r: any) => r.id === row.id);
      if (exists) return prev.filter((r: any) => r.id !== row.id);
      return [...prev, row];
    });
  };

  const handleIncrement = () => setTestCount((prev: number) => prev + 1);
  const handleDecrement = () => setTestCount((prev: number) => prev - 1);
  const handleToggleMode = () => {
    setEngineMode((prev: string) => (prev === 'Standard' ? 'Turbo' : prev === 'Turbo' ? 'Hyper' : 'Standard'));
  };
  const handleReset = () => {
    setTestCount(42);
    setEngineMode('Standard');
  };

  return (
    <section className="w-full flex flex-col gap-8">
      {/* Native Octane Component to Octane Component Rendering */}
      <OctaneTestCard
        count={testCount}
        engineMode={engineMode}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onToggleMode={handleToggleMode}
        onReset={handleReset}
      />

      {/* Native Octane Component to Octane Table Rendering */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-pink-400 animate-pulse" />
            <h3 className="text-base font-semibold text-white tracking-tight">
              Tabel Satwa & Spesies (Native Octane Table.tsrx)
            </h3>
          </div>
          <span className="text-xs font-mono text-pink-400 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-full">
            Table.tsrx (Compiled by Octane Loader)
          </span>
        </div>

        <Table
          prototypeTable={prototypes}
          actionsSingle={actionsSingle as any}
          data={tableData}
          selectedRows={selectedRows}
          primaryKey="id"
          onToggleSelectAll={handleToggleSelectAll}
          onToggleSelectRow={handleToggleSelectRow}
        />
      </div>
    </section>
  );
}
