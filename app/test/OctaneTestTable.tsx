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
    className: 'w-full rounded-2xl border border-slate-800 bg-slate-900/90 backdrop-blur-xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl mt-4 font-sans',
    children: [
      /* Header Controls */
      createElement('div', {
        key: 'header-controls',
        className: 'flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4',
        children: [
          createElement('div', {
            key: 'header-title-box',
            className: 'flex flex-col gap-1',
            children: [
              createElement('div', {
                key: 'title-row',
                className: 'flex items-center gap-2',
                children: [
                  createElement('span', { key: 'dot', className: 'h-2.5 w-2.5 rounded-full bg-pink-400 animate-pulse' }),
                  createElement('h3', { key: 'title', className: 'text-lg font-bold text-white tracking-tight', children: 'Tabel Pengguna Octane Engine' })
                ]
              }),
              createElement('p', { key: 'subtitle', className: 'text-xs text-slate-400', children: 'Tabel data pengguna standar yang diproses & dirender via <OctaneCompat />' })
            ]
          }),

          /* Filter Buttons & Refresh */
          createElement('div', {
            key: 'filter-buttons-box',
            className: 'flex flex-wrap items-center gap-2',
            children: [
              ...['Semua', 'Aktif', 'Cuti', 'Non Aktif'].map(status =>
                createElement('button', {
                  key: `btn-${status}`,
                  onClick: () => onFilterChange(status),
                  className: `px-3 py-1 rounded-full text-xs font-mono transition ${
                    filterStatus === status
                      ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40 font-semibold'
                      : 'bg-slate-800/80 text-slate-400 hover:text-white border border-slate-700/60'
                  }`,
                  children: status
                })
              ),
              createElement('button', {
                key: 'btn-refresh',
                onClick: onRefresh,
                className: 'ml-2 px-3 py-1 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-medium text-xs transition active:scale-95 shadow-md shadow-pink-950/30',
                children: '🔄 Muat Ulang Data'
              })
            ]
          })
        ]
      }),

      /* Table Container */
      createElement('div', {
        key: 'table-container',
        className: 'w-full overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/80 font-mono text-xs',
        children: [
          createElement('table', {
            key: 'main-table',
            className: 'w-full text-left border-collapse',
            children: [
              /* Table Head */
              createElement('thead', {
                key: 'table-head',
                className: 'bg-slate-900/90 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800',
                children: [
                  createElement('tr', {
                    key: 'head-row',
                    children: [
                      createElement('th', { key: 'h-id', className: 'p-3.5', children: 'ID Pengguna' }),
                      createElement('th', { key: 'h-name', className: 'p-3.5', children: 'Nama Lengkap' }),
                      createElement('th', { key: 'h-email', className: 'p-3.5', children: 'Email' }),
                      createElement('th', { key: 'h-role', className: 'p-3.5', children: 'Peran / Jabatan' }),
                      createElement('th', { key: 'h-dept', className: 'p-3.5', children: 'Departemen' }),
                      createElement('th', { key: 'h-status', className: 'p-3.5 text-right', children: 'Status' }),
                    ]
                  })
                ]
              }),

              /* Table Body */
              createElement('tbody', {
                key: 'table-body',
                className: 'divide-y divide-slate-800/60 text-slate-300',
                children: filteredPeople.map((person) =>
                  createElement('tr', {
                    key: person.id,
                    className: 'hover:bg-slate-900/50 transition',
                    children: [
                      createElement('td', { key: 'c-id', className: 'p-3.5 text-pink-400 font-semibold', children: person.id }),
                      createElement('td', { key: 'c-name', className: 'p-3.5 font-medium text-white', children: person.name }),
                      createElement('td', { key: 'c-email', className: 'p-3.5 text-slate-400', children: person.email }),
                      createElement('td', { key: 'c-role', className: 'p-3.5 text-slate-200', children: person.role }),
                      createElement('td', { key: 'c-dept', className: 'p-3.5 text-slate-400', children: person.department }),
                      createElement('td', {
                        key: 'c-status',
                        className: 'p-3.5 text-right',
                        children: createElement('span', {
                          key: 'badge-span',
                          className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium border ${
                            person.status === 'Aktif'
                              ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                              : person.status === 'Cuti'
                              ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                              : 'bg-slate-800 text-slate-400 border-slate-700'
                          }`,
                          children: [
                            createElement('span', {
                              key: 'dot',
                              className: `h-1.5 w-1.5 rounded-full ${
                                person.status === 'Aktif'
                                  ? 'bg-emerald-400 animate-pulse'
                                  : person.status === 'Cuti'
                                  ? 'bg-amber-400'
                                  : 'bg-slate-500'
                              }`
                            }),
                            createElement('span', {
                              key: 'label',
                              children: person.status
                            })
                          ]
                        })
                      })
                    ]
                  })
                )
              })
            ]
          })
        ]
      })
    ]
  });
}
