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
  confirmDeletedRows?: Array<Record<string, any>>;
  onConfirmDelete?: () => void;
  onCancelDelete?: () => void;
}

/**
 * Pure Octane Engine Table Component
 * - 100% Hook-free: Eliminates React "Invalid hook call" error inside <OctaneCompat>
 * - Native Rendering: createElement imported directly from 'octane'
 * - Hosted via <OctaneCompat component={Table} props={{ ... }} />
 */
export default function Table({
  prototypeTable,
  trProps,
  actionsSingle,
  actionsBulk,
  stateDataTable,
  data = [],
  selectedRows = [],
  fmParams,
  primaryKey = "id",
  className,
  classNameActionBulk,
  noHeader,
  noPerPage,
  noPagination,
  noTooltip,
  variant = 'striped',
  onToggleSelectAll,
  onToggleSelectRow,
  onActionClick,
  confirmDeletedRows,
  onConfirmDelete,
  onCancelDelete,
}: typePropsTable) {
  const currentData = stateDataTable ? (stateDataTable[0]?.data ?? data) : data;
  const currentSelected = stateDataTable ? (stateDataTable[0]?.selectedRows ?? selectedRows) : selectedRows;
  const currentConfirmDeleted = confirmDeletedRows ?? (stateDataTable ? stateDataTable[0]?.confirmDeletedRows : []);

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

  const actsBulk = actionsBulk?.map((act) => ({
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

  // Pagination calculations
  const perPage = fmParams?.values?.per_page ?? 50;
  const currentPage = fmParams?.values?.page ?? 1;
  const dataPaginateds = !fmParams?.values?.per_page
    ? currentData
    : currentData?.filter(
        (_, indexDR) => indexDR >= perPage * (currentPage - 1) && indexDR < perPage * currentPage
      );

  let rowNumber = 0;

  const tableChildren: any[] = [];

  // Header Rendering with Sorting UI indicators
  if (!noHeader) {
    tableChildren.push(
      createElement('thead', {
        key: 'thead-root',
        className: 'bg-slate-900/90 text-slate-400 uppercase text-[11px] font-semibold tracking-wider border-b border-slate-800',
        children: createElement('tr', {
          key: 'tr-head',
          children: prototypes?.map((col, indexCol) => {
            const sortingVal = fmParams?.values?.sortings?.[0];
            const isCurrentCol = sortingVal?.replace(/^-/, '') === col.name;
            const isDesc = sortingVal?.startsWith?.('-');

            const sortClass = isCurrentCol
              ? isDesc
                ? 'table-sorting-desc text-pink-400 font-bold'
                : 'table-sorting-asc text-sky-400 font-bold'
              : !col?.utility?.noSorting
              ? 'table-sorting-enabled hover:text-slate-200 cursor-pointer'
              : '';

            return createElement('th', {
              key: col.name || indexCol,
              className: `px-4 py-3 font-semibold text-slate-300 select-none ${sortClass} ${col.th?.className ?? ''}`,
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
                        onChange: (event: any) => onToggleSelectAll?.(event.target.checked)
                      })
                    })
                  : null,
                col.label,
                isCurrentCol ? (isDesc ? ' ↓' : ' ↑') : null
              ]
            });
          })
        })
      })
    );
  }

  // Body Rendering
  const tbodyChildren = dataPaginateds?.length
    ? dataPaginateds?.map((dataRow: any, indexDataRow: number) => {
        rowNumber++;
        const primaryValue = dataRow?.[primaryKey];
        const isSelected = (currentSelected ?? []).some(
          (sr: any) => (sr?.[primaryKey] ?? sr?.id) === primaryValue
        );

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
          children: prototypes?.map((col, indexCol) =>
            createElement('td', {
              key: col.name || indexCol,
              className: `px-4 py-3 ${col.td?.className ?? ''}`,
              title: col.td?.title ?? (col.name === '#actions' ? '#actions' : undefined),
              onMouseEnter: (e: any) => {
                col.td?.onMouseEnter?.(e);
                if (!noTooltip && !e.target.title) e.target.title = e.currentTarget.innerText;
              },
              children:
                col.name === '#actions'
                  ? createElement('div', {
                      className: 'flex items-center gap-2',
                      children: [
                        createElement('input', {
                          key: 'chk-row',
                          type: 'checkbox',
                          checked: isSelected,
                          onChange: () => onToggleSelectRow?.(dataRow)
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
            key: 'empty-td',
            colSpan: (prototypes?.length ?? 0) + 1,
            className: 'text-center text-slate-500 py-12',
            children: 'Data Kosong'
          })
        })
      ];

  tableChildren.push(
    createElement('tbody', {
      key: 'tbody-root',
      className: 'divide-y divide-slate-800/80 text-slate-300',
      children: tbodyChildren
    })
  );

  const containerChildren: any[] = [
    createElement('table', {
      key: 'octane-table-root',
      className: `w-full text-left border-collapse table-${variant}`,
      children: tableChildren
    })
  ];

  // BulkAction Bar
  if (currentSelected?.length && actsBulk.length > 0) {
    containerChildren.push(
      createElement('div', {
        key: 'bulk-action-bar',
        className: `flex items-center justify-between px-4 py-2.5 bg-pink-500/10 border-t border-pink-500/30 text-xs ${classNameActionBulk ?? ''}`,
        children: [
          createElement('span', {
            key: 'bulk-info',
            className: 'text-pink-300 font-medium',
            children: `${currentSelected.length} baris data terpilih`
          }),
          createElement('div', {
            key: 'bulk-btns',
            className: 'flex items-center gap-2',
            children: actsBulk.map((act, idx) =>
              createElement('button', {
                key: idx,
                onClick: () => act.onClick?.(currentSelected ?? []),
                className: 'px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs transition flex items-center gap-1.5',
                children: [act.icon, act.label]
              })
            )
          })
        ]
      })
    );
  }

  // Confirm Dialog Delete
  if (currentConfirmDeleted?.length) {
    containerChildren.push(
      createElement('div', {
        key: 'confirm-dialog',
        className: 'fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4',
        children: createElement('div', {
          className: 'bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl flex flex-col gap-4',
          children: [
            createElement('h4', { key: 'title', className: 'text-sm font-semibold text-white', children: 'Konfirmasi Hapus Data' }),
            createElement('p', {
              key: 'desc',
              className: 'text-xs text-slate-300',
              children: `${currentConfirmDeleted.length} baris data terpilih akan dihapus. Apakah Anda yakin ingin melakukan hal ini?`
            }),
            createElement('div', {
              key: 'btns',
              className: 'flex justify-end gap-2 mt-2',
              children: [
                createElement('button', {
                  key: 'btn-cancel',
                  onClick: () => onCancelDelete?.(),
                  className: 'px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition',
                  children: 'Batal'
                }),
                createElement('button', {
                  key: 'btn-delete',
                  onClick: () => onConfirmDelete?.(),
                  className: 'px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs transition',
                  children: 'Ya, Hapus'
                })
              ]
            })
          ]
        })
      })
    );
  }

  // Pagination Controls
  if (!noPagination && (fmParams?.paginate || !noPerPage)) {
    const page = currentPage;
    const totalPages = Math.ceil((currentData?.length || 1) / perPage);

    containerChildren.push(
      createElement('div', {
        key: 'pagination-bar',
        className: 'px-4 py-2.5 bg-slate-900/60 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono',
        children: [
          createElement('span', {
            key: 'page-info',
            children: `Halaman ${page} dari ${totalPages || 1} (${currentData?.length ?? 0} data)`
          }),
          createElement('div', {
            key: 'page-btns',
            className: 'flex items-center gap-1.5',
            children: [
              createElement('button', {
                key: 'prev-btn',
                disabled: page <= 1,
                onClick: () => fmParams?.setValues?.((prev: any) => ({ ...prev, page: Math.max(1, page - 1) })),
                className: 'px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 transition text-[11px]',
                children: '‹ Sebelum'
              }),
              createElement('button', {
                key: 'next-btn',
                disabled: page >= totalPages,
                onClick: () => fmParams?.setValues?.((prev: any) => ({ ...prev, page: page + 1 })),
                className: 'px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 transition text-[11px]',
                children: 'Sesudah ›'
              })
            ]
          })
        ]
      })
    );
  }

  return createElement('div', {
    className: `w-full overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/80 font-sans text-xs ${className ?? ''}`,
    children: containerChildren
  });
}
