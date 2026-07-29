import { createElement } from 'octane';

export interface PersonItem {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: 'Aktif' | 'Cuti' | 'Non Aktif';
}

export interface OctaneTestTableProps {
  people: PersonItem[];
  filterStatus: string;
  onFilterChange: (status: string) => void;
  onRefresh: () => void;
}

export function OctaneTestTable({
  people,
  filterStatus,
  onFilterChange,
  onRefresh,
}: OctaneTestTableProps) {
  const filteredPeople = filterStatus === 'Semua'
    ? people
    : people.filter(p => p.status === filterStatus);

  return createElement('div', {
    className: 'w-full rounded-xl border border-slate-800 bg-slate-900/90 p-6 flex flex-col gap-5 font-sans shadow-lg',
    children: [
      /* Top Bar: Title & Action Controls */
      createElement('div', {
        key: 'top-bar',
        className: 'flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4',
        children: [
          createElement('div', {
            key: 'title-info',
            className: 'flex flex-col gap-1',
            children: [
              createElement('h3', { key: 'head-title', className: 'text-base font-semibold text-white tracking-tight', children: 'Daftar Pengguna Sistem' }),
              createElement('p', { key: 'sub-title', className: 'text-xs text-slate-400', children: 'Kelola data pengguna, peran, departemen, dan status operasional.' })
            ]
          }),

          createElement('div', {
            key: 'action-group',
            className: 'flex items-center gap-3',
            children: [
              createElement('div', {
                key: 'filter-wrapper',
                className: 'flex items-center gap-2 text-xs text-slate-400',
                children: [
                  createElement('span', { key: 'filter-lbl', children: 'Status:' }),
                  createElement('select', {
                    key: 'filter-select',
                    value: filterStatus,
                    onChange: (e: any) => onFilterChange(e.target.value),
                    className: 'bg-slate-950 text-slate-200 border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-medium focus:outline-none focus:border-slate-500 transition',
                    children: ['Semua', 'Aktif', 'Cuti', 'Non Aktif'].map(st =>
                      createElement('option', { key: st, value: st, children: st })
                    )
                  })
                ]
              }),

              createElement('button', {
                key: 'btn-refresh-formal',
                onClick: onRefresh,
                className: 'px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs border border-slate-700 transition active:scale-95',
                children: 'Muat Ulang'
              })
            ]
          })
        ]
      }),

      /* Formal Standard Table */
      createElement('div', {
        key: 'table-formal-wrapper',
        className: 'w-full overflow-x-auto rounded-lg border border-slate-800 bg-slate-950/60 text-xs',
        children: [
          createElement('table', {
            key: 'formal-table',
            className: 'w-full text-left border-collapse',
            children: [
              /* Table Header */
              createElement('thead', {
                key: 'formal-thead',
                className: 'bg-slate-900/90 text-slate-400 uppercase text-[11px] font-semibold tracking-wider border-b border-slate-800',
                children: [
                  createElement('tr', {
                    key: 'head-row-formal',
                    children: [
                      createElement('th', { key: 'th-id', className: 'px-4 py-3 font-semibold text-slate-300', children: 'ID' }),
                      createElement('th', { key: 'th-name', className: 'px-4 py-3 font-semibold text-slate-300', children: 'Nama' }),
                      createElement('th', { key: 'th-email', className: 'px-4 py-3 font-semibold text-slate-300', children: 'Email' }),
                      createElement('th', { key: 'th-role', className: 'px-4 py-3 font-semibold text-slate-300', children: 'Jabatan' }),
                      createElement('th', { key: 'th-dept', className: 'px-4 py-3 font-semibold text-slate-300', children: 'Departemen' }),
                      createElement('th', { key: 'th-status', className: 'px-4 py-3 font-semibold text-slate-300 text-right', children: 'Status' }),
                    ]
                  })
                ]
              }),

              /* Table Body */
              createElement('tbody', {
                key: 'formal-tbody',
                className: 'divide-y divide-slate-800/80 text-slate-300',
                children: filteredPeople.map((person, idx) =>
                  createElement('tr', {
                    key: person.id,
                    className: `transition hover:bg-slate-900/70 ${idx % 2 === 1 ? 'bg-slate-900/30' : 'bg-transparent'}`,
                    children: [
                      createElement('td', { key: 'td-id', className: 'px-4 py-3 font-mono font-medium text-slate-400', children: person.id }),
                      createElement('td', { key: 'td-name', className: 'px-4 py-3 font-medium text-white', children: person.name }),
                      createElement('td', { key: 'td-email', className: 'px-4 py-3 text-slate-400', children: person.email }),
                      createElement('td', { key: 'td-role', className: 'px-4 py-3 text-slate-300', children: person.role }),
                      createElement('td', { key: 'td-dept', className: 'px-4 py-3 text-slate-400', children: person.department }),
                      createElement('td', {
                        key: 'td-status',
                        className: 'px-4 py-3 text-right',
                        children: createElement('span', {
                          key: 'badge-formal',
                          className: `inline-block px-2.5 py-0.5 rounded text-[11px] font-medium border ${
                            person.status === 'Aktif'
                              ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                              : person.status === 'Cuti'
                              ? 'bg-amber-500/10 text-amber-300 border-amber-500/20'
                              : 'bg-slate-800 text-slate-400 border-slate-700'
                          }`,
                          children: person.status
                        })
                      })
                    ]
                  })
                )
              })
            ]
          })
        ]
      }),

      /* Footer Info */
      createElement('div', {
        key: 'table-footer',
        className: 'flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-800/60',
        children: [
          createElement('span', { key: 'foot-count', children: `Menampilkan ${filteredPeople.length} dari ${people.length} pengguna` }),
          createElement('span', { key: 'foot-engine', className: 'text-slate-400 font-mono text-[11px]', children: 'Powered by Octane Engine' })
        ]
      })
    ]
  });
}
