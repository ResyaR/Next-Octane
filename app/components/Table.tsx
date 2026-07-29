import { createElement } from 'octane';

export interface typeUtilityTable {
  noFilter?: boolean;
  noSorting?: boolean;
  name?: string;
  label?: any;
  type?: string;
}

export interface typeDataTable {
  id?: string;
  data?: Array<Record<string, any>>;
  selectedRows?: Array<Record<string, any>>;
  statusCode?: number;
  confirmDeletedRows?: Array<Record<string, any>>;
  paginate?: {
    page?: number;
    per_page?: number;
    total?: number;
    total_pages?: number;
  };
}

export interface typePrototypeTable {
  name: '#actions' | '#numRow' | (string & {});
  render?: ((dataRow: Record<string, any>, numRow?: number) => any);
  label?: any;
  utility?: typeUtilityTable;
  hide?: boolean;
}

export interface typeSingleActionTable {
  onClick?: (dataRow: any) => any;
  href?: string | ((dataRow: any) => string);
  icon?: any;
  label?: (string & {}) | 'pilih' | 'hapus' | 'edit' | 'detail';
  className?: string;
  hide?: boolean | ((dataRow: any) => boolean);
}

export interface typeBulkActionTable {
  onClick?: (dataRows: any[]) => any;
  href?: string | ((dataRows: any[]) => string);
  icon?: any;
  label?: (string & {}) | 'hapus';
  className?: string;
  hide?: boolean;
}

export interface typePropsTable {
  prototypeTable: typePrototypeTable[];
  actionsSingle?: typeSingleActionTable[];
  actionsBulk?: typeBulkActionTable[];
  data?: Array<Record<string, any>>;
  selectedRows?: Array<Record<string, any>>;
  primaryKey?: string;
  className?: string;
  noHeader?: boolean;
  variant?: 'striped' | 'carded' | 'grided' | 'none';
  onToggleSelectAll?: (checked: boolean) => void;
  onToggleSelectRow?: (row: Record<string, any>) => void;
  onActionClick?: (actionLabel: string, row: Record<string, any>) => void;
}

/**
 * Official Octane Engine Table Component
 * Built using native Octane element descriptors (createElement from 'octane')
 */
export default function Table({
  prototypeTable,
  actionsSingle,
  actionsBulk,
  data = [],
  selectedRows = [],
  primaryKey = 'id',
  className,
  noHeader,
  onToggleSelectAll,
  onToggleSelectRow,
  onActionClick
}: typePropsTable) {
  const isAllSelected = Boolean(data?.length && selectedRows?.length === data?.length);

  const canBulk = Boolean(actionsBulk && actionsBulk.length > 0);

  const prototypes = prototypeTable
    .map((pt) => ({
      ...(pt.name === '#actions'
        ? {
            utility: { noFilter: true, noSorting: true },
            label: pt.label ?? 'Aksi'
          }
        : pt.name === '#numRow'
        ? {
            label: 'No.',
            utility: { noFilter: true, noSorting: true },
            render: (_: any, no: any) => createElement('span', { className: 'text-slate-400 text-xs', children: `#${no}` })
          }
        : {}),
      ...pt
    }))
    .filter((pt) => !pt.hide && pt.name);

  return createElement('div', {
    className: `w-full overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/90 font-sans text-xs shadow-2xl ${className ?? ''}`,
    children: [
      createElement('table', {
        key: 'octane-table-root',
        className: 'w-full text-left border-collapse',
        children: [
          // Header
          !noHeader &&
            createElement('thead', {
              key: 'thead-root',
              className: 'bg-slate-900/90 text-slate-400 uppercase text-[11px] font-semibold tracking-wider border-b border-slate-800',
              children: createElement('tr', {
                key: 'tr-head',
                children: prototypes.map((col, indexCol) =>
                  createElement('th', {
                    key: col.name || indexCol,
                    className: 'px-4 py-3 font-semibold text-slate-300',
                    children:
                      col.name === '#actions' && canBulk
                        ? createElement('div', {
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
                        : col.label
                  })
                )
              })
            }),

          // Body
          createElement('tbody', {
            key: 'tbody-root',
            className: 'divide-y divide-slate-800/80 text-slate-300',
            children: data?.length
              ? data.map((row, rowIdx) => {
                  const pkValue = row[primaryKey];
                  const isSelected = selectedRows.some((r) => r[primaryKey] === pkValue);

                  return createElement('tr', {
                    key: pkValue || rowIdx,
                    className: `transition hover:bg-slate-900/70 ${
                      isSelected
                        ? 'bg-pink-500/10 border-l-2 border-l-pink-500'
                        : rowIdx % 2 === 1
                        ? 'bg-slate-900/30'
                        : 'bg-transparent'
                    }`,
                    children: prototypes.map((col, colIdx) =>
                      createElement('td', {
                        key: col.name || colIdx,
                        className: 'px-4 py-3',
                        children:
                          col.name === '#actions'
                            ? createElement('div', {
                                className: 'flex items-center gap-2',
                                children: [
                                  createElement('input', {
                                    type: 'checkbox',
                                    checked: isSelected,
                                    onChange: () => onToggleSelectRow?.(row)
                                  }),
                                  actionsSingle?.length
                                    ? actionsSingle.map((act, actIdx) =>
                                        createElement('button', {
                                          key: actIdx,
                                          onClick: () => act.onClick ? act.onClick(row) : onActionClick?.(act.label || 'action', row),
                                          className: `px-2 py-1 text-[11px] rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 transition ${
                                            act.label === 'hapus'
                                              ? 'text-rose-300'
                                              : act.label === 'edit'
                                              ? 'text-emerald-300'
                                              : act.label === 'detail'
                                              ? 'text-amber-300'
                                              : 'text-sky-300'
                                          }`,
                                          children: act.label
                                        })
                                      )
                                    : createElement('button', {
                                        onClick: () => onActionClick?.('detail', row),
                                        className: 'px-2 py-1 text-[11px] rounded bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 transition',
                                        children: 'Detail'
                                      })
                                ]
                              })
                            : col.render
                            ? col.render(row, rowIdx + 1)
                            : row[col.name]
                      })
                    )
                  });
                })
              : [
                  createElement('tr', {
                    key: 'empty-row',
                    className: 'empty-row col-span-full',
                    children: createElement('td', {
                      colSpan: prototypes.length + 1,
                      className: 'text-center text-slate-500 py-12',
                      children: 'Data Kosong'
                    })
                  })
                ]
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
