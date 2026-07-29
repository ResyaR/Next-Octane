import { createElement } from 'octane';

export interface typeOctaneTableProps {
  prototypes: Array<{
    name: string;
    label: any;
    render?: (row: any, index: number) => any;
  }>;
  data: Array<Record<string, any>>;
  selectedRows?: Array<Record<string, any>>;
  primaryKey?: string;
  onToggleSelectAll?: (checked: boolean) => void;
  onToggleSelectRow?: (row: Record<string, any>) => void;
  onActionClick?: (actionLabel: string, row: Record<string, any>) => void;
}

export function OctaneTableIsland({
  prototypes,
  data,
  selectedRows = [],
  primaryKey = 'id',
  onToggleSelectAll,
  onToggleSelectRow,
  onActionClick
}: typeOctaneTableProps) {
  const isAllSelected = Boolean(data?.length && selectedRows?.length === data?.length);

  return createElement('div', {
    className: 'w-full overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/90 font-sans text-xs shadow-2xl',
    children: [
      createElement('table', {
        key: 'octane-tbl',
        className: 'w-full text-left border-collapse',
        children: [
          // Header
          createElement('thead', {
            key: 'thead',
            className: 'bg-slate-900/90 text-slate-400 uppercase text-[11px] font-semibold tracking-wider border-b border-slate-800',
            children: createElement('tr', {
              key: 'tr-h',
              children: prototypes.map((col, idx) =>
                createElement('th', {
                  key: col.name || idx,
                  className: 'px-4 py-3 font-semibold text-slate-300',
                  children: col.name === '#actions' ? (
                    createElement('div', {
                      className: 'flex items-center gap-2',
                      children: [
                        createElement('input', {
                          type: 'checkbox',
                          checked: isAllSelected,
                          onChange: (e: any) => onToggleSelectAll?.(e.target.checked)
                        }),
                        createElement('span', { children: col.label })
                      ]
                    })
                  ) : (
                    col.label
                  )
                })
              )
            })
          }),

          // Body
          createElement('tbody', {
            key: 'tbody',
            className: 'divide-y divide-slate-800/80 text-slate-300',
            children: data?.length ? (
              data.map((row, rowIdx) => {
                const pkValue = row[primaryKey];
                const isSelected = selectedRows.some((r) => r[primaryKey] === pkValue);

                return createElement('tr', {
                  key: pkValue || rowIdx,
                  className: `transition hover:bg-slate-900/70 ${
                    isSelected ? 'bg-pink-500/10 border-l-2 border-l-pink-500' : rowIdx % 2 === 1 ? 'bg-slate-900/30' : 'bg-transparent'
                  }`,
                  children: prototypes.map((col, colIdx) =>
                    createElement('td', {
                      key: col.name || colIdx,
                      className: 'px-4 py-3',
                      children: col.name === '#actions' ? (
                        createElement('div', {
                          className: 'flex items-center gap-2',
                          children: [
                            createElement('input', {
                              type: 'checkbox',
                              checked: isSelected,
                              onChange: () => onToggleSelectRow?.(row)
                            }),
                            createElement('button', {
                              onClick: () => onActionClick?.('detail', row),
                              className: 'px-2 py-1 text-[11px] rounded bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 transition',
                              children: 'Detail'
                            }),
                            createElement('button', {
                              onClick: () => onActionClick?.('edit', row),
                              className: 'px-2 py-1 text-[11px] rounded bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 transition',
                              children: 'Edit'
                            }),
                            createElement('button', {
                              onClick: () => onActionClick?.('hapus', row),
                              className: 'px-2 py-1 text-[11px] rounded bg-slate-800 hover:bg-slate-700 text-rose-300 border border-slate-700 transition',
                              children: 'Hapus'
                            })
                          ]
                        })
                      ) : col.render ? (
                        col.render(row, rowIdx + 1)
                      ) : (
                        row[col.name]
                      )
                    })
                  )
                });
              })
            ) : (
              createElement('tr', {
                key: 'empty',
                children: createElement('td', {
                  colSpan: prototypes.length,
                  className: 'text-center text-slate-500 py-12',
                  children: 'Data Kosong'
                })
              })
            )
          })
        ]
      }),

      // Octane Footer Status Bar
      createElement('div', {
        key: 'footer-status',
        className: 'px-4 py-2.5 bg-slate-900/60 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-mono',
        children: [
          createElement('span', { children: `Total Baris: ${data?.length || 0} | Terpilih: ${selectedRows?.length || 0}` }),
          createElement('span', { className: 'text-pink-400 font-semibold', children: '⚡ Powered by Octane UI Engine' })
        ]
      })
    ]
  });
}
