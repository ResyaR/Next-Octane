import { createElement } from 'octane';

export interface typeUtilityTable {
  noFilter?: boolean;
  noSorting?: boolean;
  name?: string;
  label?: any;
  type?: string;
  selectConfig?: {
    options?: Array<string | number | { label: any; value: any }>;
    optionFromApi?: {
      primaryKey?: string;
      url: string;
      render: (data: Record<string, any>[]) => ({ label: any; value: string | number }[]);
    };
    onSearch?: (value: string) => any;
    noSearch?: boolean;
    noUnset?: boolean;
  };
}

export interface typeDataTable {
  id?: string;
  data?: Array<Record<string, any> | any>;
  selectedRows?: Array<Record<string, any> | any>;
  statusCode?: number;
  loadDataTable?: () => any;
  confirmDeletedRows?: Array<Record<string, any> | any>;
  visibilityColumns?: Record<string, boolean>;
  utilities?: Record<string, typeUtilityTable>;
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
  th?: any;
  td?: any;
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
  trProps?: any;
  actionsSingle?: typeSingleActionTable[];
  actionsBulk?: typeBulkActionTable[];
  stateDataTable?: [typeDataTable, (action: any) => void];
  data?: Array<Record<string, any>>;
  selectedRows?: Array<Record<string, any>>;
  url?: string;
  onFailedLoad?: (resJson: any) => any;
  fmParams?: any;
  primaryKey?: string;
  className?: string;
  classNameActionSingle?: string;
  classNameActionBulk?: string;
  onDelete?: (onSuccess: (noReload?: boolean) => any) => any;
  noHeader?: boolean;
  noPerPage?: boolean;
  noPagination?: boolean;
  noTooltip?: boolean;
  variant?: 'striped' | 'carded' | 'grided' | 'none';
  onToggleSelectAll?: (checked: boolean) => void;
  onToggleSelectRow?: (row: Record<string, any>) => void;
  onActionClick?: (actionLabel: string, row: Record<string, any>) => void;
}

/**
 * Official Octane Engine Table Component
 * Exactly matches your original React Table props & data structure
 * Built using native Octane element descriptors (createElement from 'octane')
 */
export default function Table({
  prototypeTable,
  trProps,
  actionsSingle,
  actionsBulk,
  stateDataTable,
  data = [],
  selectedRows = [],
  url,
  onFailedLoad,
  fmParams,
  primaryKey = "id",
  className,
  onDelete,
  classNameActionSingle,
  classNameActionBulk,
  noHeader,
  noPerPage,
  noPagination,
  noTooltip,
  variant = 'striped',
  onToggleSelectAll,
  onToggleSelectRow,
  onActionClick,
}: typePropsTable) {
  // If stateDataTable is passed, extract data and selectedRows
  const DataTable: typeDataTable = stateDataTable ? stateDataTable[0] : { data, selectedRows };
  const setDataTable = stateDataTable ? stateDataTable[1] : null;

  const currentData = DataTable.data ?? data;
  const currentSelected = DataTable.selectedRows ?? selectedRows;

  const isAllSelected = Boolean(currentData?.length && currentSelected?.length === currentData?.length);
  const canBulk = Boolean(actionsBulk && actionsBulk.length > 0);

  const defaultActionIcon = (label?: string) => {
    if (label === 'pilih') return createElement('span', { key: 'ic-pilih', className: 'text-emerald-400 font-bold', children: '✓' });
    if (label === 'hapus') return createElement('span', { key: 'ic-hapus', className: 'text-rose-400 font-bold', children: '✕' });
    if (label === 'edit') return createElement('span', { key: 'ic-edit', className: 'text-sky-400 font-bold', children: '✎' });
    if (label === 'detail') return createElement('span', { key: 'ic-detail', className: 'text-amber-400 font-bold', children: 'ℹ' });
    return undefined;
  };

  const actsSingle = actionsSingle?.map((act) => ({
    icon: defaultActionIcon(act.label),
    ...act
  }))?.filter((act) => act.hide !== true) ?? [];

  const prototypes = prototypeTable
    .map(({ td, th, ...pt }) => ({
      ...(pt.name === '#actions'
        ? {
            utility: { noFilter: true, noSorting: true },
            th: { className: 'max-sm:hidden w-0 py-0', ...(th ?? {}) },
            td: { className: 'max-sm:hidden w-0 py-0', ...(td ?? {}) }
          }
        : pt.name === '#numRow'
        ? {
            label: 'No.',
            utility: { noFilter: true, noSorting: true },
            th: { className: 'max-sm:hidden pr-1 w-0', ...(th ?? {}) },
            td: { className: 'max-sm:hidden pr-1 py-0', ...(td ?? {}) },
            render: (_: any, no?: number) => createElement('span', { key: 'no-cell', className: 'text-slate-400 text-xs', children: `#${no ?? 1}` })
          }
        : { td, th }),
      ...pt
    }))
    .filter((pt) => !pt.hide && pt.name);

  return createElement('div', {
    className: `w-full overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/90 font-sans text-xs shadow-2xl ${className ?? ''}`,
    children: [
      createElement('table', {
        key: 'octane-table-root',
        className: `w-full text-left border-collapse table-${variant}`,
        children: [
          // Header
          !noHeader &&
            createElement('thead', {
              key: 'thead-root',
              className: 'bg-slate-900/90 text-slate-400 uppercase text-[11px] font-semibold tracking-wider border-b border-slate-800',
              children: createElement('tr', {
                key: 'tr-head',
                children: prototypes.map((col, indexCol) => {
                  const sortingVal = fmParams?.values?.sortings?.[0];
                  const isCurrentCol = sortingVal?.replace(/^-/, '') === col.name;
                  const isDesc = sortingVal?.startsWith?.('-');

                  return createElement('th', {
                    key: col.name || indexCol,
                    className: `px-4 py-3 font-semibold text-slate-300 ${col.th?.className ?? ''}`,
                    onClick: (e: any) => {
                      col.th?.onClick?.(e);
                      if (col?.utility?.noSorting || !fmParams?.setValues) return;
                      fmParams.setValues((prev: any) => {
                        let sortings = [...(prev?.sortings ?? [])];
                        if (isCurrentCol) {
                          if (isDesc) sortings[0] = col.name;
                          else if (sortings[0]) sortings = [];
                        } else sortings[0] = `-${col.name}`;
                        return { ...prev, sortings };
                      });
                    },
                    children: [
                      col.name === '#actions' && canBulk
                        ? createElement('span', {
                            key: '#actions-check',
                            className: 'w-7 shrink-0 flex justify-center items-center mr-2 inline-flex',
                            children: createElement('input', {
                              type: 'checkbox',
                              checked: isAllSelected,
                              onChange: (event: any) => {
                                if (onToggleSelectAll) onToggleSelectAll(event.target.checked);
                                else if (setDataTable) {
                                  setDataTable((prev: any) => ({
                                    ...prev,
                                    selectedRows: event.target.checked ? currentData : []
                                  }));
                                }
                              }
                            })
                          })
                        : null,
                      col.label
                    ]
                  });
                })
              })
            }),

          // Body
          createElement('tbody', {
            key: 'tbody-root',
            className: 'divide-y divide-slate-800/80 text-slate-300',
            children: currentData?.length
              ? currentData.map((dataRow: any, indexDataRow: number) => {
                  const primaryValue = dataRow?.[primaryKey];
                  const isSelected = currentSelected.some((sr: any) => (sr?.[primaryKey] ?? sr?.id) === primaryValue);

                  return createElement('tr', {
                    key: primaryValue || indexDataRow,
                    className: `transition hover:bg-slate-900/70 ${
                      isSelected
                        ? 'bg-pink-500/10 border-l-2 border-l-pink-500'
                        : indexDataRow % 2 === 1
                        ? 'bg-slate-900/30'
                        : 'bg-transparent'
                    } ${trProps?.className ?? ''}`,
                    onClick: (e: any) => trProps?.onClick?.(e, dataRow),
                    children: prototypes.map((col, indexCol) =>
                      createElement('td', {
                        key: col.name || indexCol,
                        className: `px-4 py-3 ${col.td?.className ?? ''}`,
                        title: col.td?.title ?? (col.name === '#actions' ? '#actions' : undefined),
                        children:
                          col.name === '#actions'
                            ? createElement('div', {
                                className: 'flex items-center gap-2',
                                children: [
                                  createElement('input', {
                                    key: 'chk-row',
                                    type: 'checkbox',
                                    checked: isSelected,
                                    onChange: () => {
                                      if (onToggleSelectRow) onToggleSelectRow(dataRow);
                                      else if (setDataTable) {
                                        setDataTable((prev: any) => {
                                          const newSelected = (prev.selectedRows ?? []).filter((r: any) => r?.[primaryKey] !== primaryValue);
                                          if (!isSelected) newSelected.push(dataRow);
                                          return { ...prev, selectedRows: newSelected };
                                        });
                                      }
                                    }
                                  }),
                                  actsSingle?.length
                                    ? actsSingle.map((act, actIdx) =>
                                        createElement('button', {
                                          key: actIdx,
                                          onClick: () => {
                                            if (act.onClick) act.onClick(dataRow);
                                            else if (onActionClick) onActionClick(act.label || 'action', dataRow);
                                          },
                                          className: `px-2 py-1 text-[11px] rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 transition ${
                                            act.label === 'hapus'
                                              ? 'text-rose-300 hover:border-rose-500'
                                              : act.label === 'edit'
                                              ? 'text-emerald-300 hover:border-emerald-500'
                                              : act.label === 'detail'
                                              ? 'text-amber-300 hover:border-amber-500'
                                              : 'text-sky-300 hover:border-sky-500'
                                          } ${act.className ?? ''}`,
                                          children: [
                                            act.icon ? createElement('span', { key: 'act-icon', className: 'mr-1', children: act.icon }) : null,
                                            act.label
                                          ]
                                        })
                                      )
                                    : col.render
                                    ? col.render(dataRow, indexDataRow + 1)
                                    : null
                                ]
                              })
                            : col.render
                            ? col.render(dataRow, indexDataRow + 1)
                            : createElement('span', { key: 'val', children: dataRow[col?.name] })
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

      // Octane Footer Bar
      createElement('div', {
        key: 'footer-status',
        className: 'px-4 py-2.5 bg-slate-900/60 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-mono',
        children: [
          createElement('span', { children: `Total Data: ${currentData?.length || 0} | Terpilih: ${currentSelected?.length || 0}` }),
          createElement('span', { className: 'text-pink-400 font-semibold', children: '⚡ Octane UI Engine (OctaneCompat Island)' })
        ]
      })
    ]
  });
}
