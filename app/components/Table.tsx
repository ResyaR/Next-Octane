import {
  useState,
  useEffect,
  useRef,
  isValidElement,
  cloneElement,
  Children
} from 'react';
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
 * Official Octane UI Engine Table Component
 * - Function Rendering: createElement imported directly from 'octane'
 * - Component Hosting: Hosted inside <OctaneCompat component={Table} />
 * - Features: 100% parity with original React Table (fetching, sorting, pagination, popup menu, bulk action, delete confirm)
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
  const [internalDataTable, setInternalDataTable] = useState<typeDataTable>({});
  const [DataTable, setDataTable] = stateDataTable ?? [internalDataTable, setInternalDataTable];
  const [ShortAction, setShortAction] = useState<{ x: number; y: number; indexItem: number; show: boolean }>({
    y: 0,
    x: 0,
    indexItem: -1,
    show: false
  });
  const refShortAction = useRef<HTMLDivElement | null>(null);

  // 1. Fetch data otomatis dari URL
  function loadDataTable() {
    if (url) {
      setDataTable((prev: any) => ({ ...prev, statusCode: 202 }));
      fetch(url)
        .then(async (res) => {
          if (!res.ok) {
            const isJson = res.headers.get("content-type")?.includes("application/json");
            const resVal = await (isJson ? res.json() : res.text());
            if (onFailedLoad) onFailedLoad(resVal);
            setDataTable((prev: any) => ({ ...prev, statusCode: res.status }));
          } else {
            let { data: resData, paginate } = await res.json();
            if (!paginate) paginate = { page: 1, per_page: 10, total: 0, total_pages: 1 };
            if (!resData) resData = [];
            setDataTable((prev: any) => ({ ...prev, selectedRows: [], data: resData, paginate, statusCode: res.status }));
          }
        })
        .catch(() => {
          setDataTable((prev: any) => ({ ...prev, statusCode: 500 }));
        });
    }
  }

  // 6. Delete Handler with Confirm Dialog
  function handleDelete() {
    if (onDelete) {
      onDelete((noReload) => {
        setDataTable((prev: any) => ({ ...(prev ?? {}), confirmDeletedRows: [] }));
        if (!noReload) loadDataTable();
      });
    } else if (url) {
      const ids = DataTable.confirmDeletedRows
        ?.map((sr: any) => (isValidElement(sr) ? sr.key : sr[primaryKey]))
        ?.filter(Boolean)
        ?.join(',');

      fetch(url, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids })
      }).then(async (res) => {
        if (res.ok) {
          setDataTable((prev: any) => ({ ...(prev ?? {}), confirmDeletedRows: [] }));
          loadDataTable();
        }
      });
    } else {
      setDataTable((prev: any) => ({ ...(prev ?? {}), confirmDeletedRows: [] }));
    }
  }

  useEffect(() => {
    const timeout = setTimeout(loadDataTable, 300);
    return () => clearTimeout(timeout);
  }, [url, fmParams?.values]);

  useEffect(() => {
    setDataTable((prev: any) => {
      const visibilityColumns: Record<string, any> = {};
      const utilities = { ...(prev?.utilities ?? {}) };
      for (const pt of prototypeTable) {
        if (pt.name) {
          if (!pt.hide) visibilityColumns[pt.name] = prev?.visibilityColumns?.[pt.name] ?? true;
          utilities[pt.name] = { name: pt.name, label: pt.label, ...(pt.utility ?? {}) };
        }
      }

      const changeVisibility = Object.keys(visibilityColumns).join(',') !== Object.keys(prev?.visibilityColumns ?? {}).join(',');
      const changeUtility = Object.keys(utilities).join(',') !== Object.keys(prev?.utilities ?? {}).join(',');
      if (changeVisibility || changeUtility) return { ...prev, utilities, loadDataTable, visibilityColumns };
      return prev;
    });
  }, [prototypeTable]);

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

  const canBulk = actsBulk.length > 0;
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

  const effectiveData = DataTable.data ?? data;
  const effectiveSelected = DataTable.selectedRows ?? selectedRows;

  // 3. Client-side vs Server-side pagination slicing
  const perPage = fmParams?.values?.per_page ?? 50;
  const currentPage = fmParams?.values?.page ?? 1;
  const dataPaginateds = url || !fmParams?.values?.per_page
    ? effectiveData
    : effectiveData?.filter(
        (_, indexDR) => indexDR >= perPage * (currentPage - 1) && indexDR < perPage * currentPage
      );

  let rowNumber = 0;

  const activeRow = ShortAction.show && ShortAction.indexItem >= 0 ? dataPaginateds?.[ShortAction.indexItem] : null;

  const evaluatedSingleActions = actsSingle
    .map(({ href, onClick, hide, ...act }) => {
      const isHidden = typeof hide === 'function' ? hide(activeRow) : hide;
      const resolvedHref = typeof href === 'function' ? (activeRow ? href(activeRow) : undefined) : href;
      return {
        ...act,
        hide: isHidden,
        href: resolvedHref,
        onClick: () => {
          if (onClick) onClick(activeRow);
          else if (act.label === 'pilih') setDataTable((prev: any) => ({ ...prev, selectedRows: activeRow ? [activeRow] : [] }));
          else if (act.label === 'hapus') setDataTable((prev: any) => ({ ...(prev ?? {}), confirmDeletedRows: activeRow ? [activeRow] : [] }));
        }
      };
    })
    .filter((act) => !act.hide);

  // 4. Short Action Button Helper
  const BtnAction = ({ indexDataRow, isSelected, dataRow, children, primaryValue }: any) =>
    createElement('span', {
      className: 'flex items-center',
      children: [
        children,
        effectiveSelected?.length
          ? createElement('span', {
              key: 'chk-box',
              className: 'h-7 w-7 shrink-0 flex items-center justify-center',
              children: createElement('input', {
                type: 'checkbox',
                checked: isSelected,
                onChange: () => {
                  if (onToggleSelectRow) onToggleSelectRow(dataRow);
                  else {
                    setDataTable((prev: any) => {
                      const newSelectedRows = (prev?.selectedRows ?? []).filter(
                        (rowSelected: any) => (isValidElement(rowSelected) ? rowSelected.key : rowSelected?.[primaryKey]) !== primaryValue
                      );
                      if (!isSelected) newSelectedRows.push(dataRow);
                      return { ...prev, selectedRows: newSelectedRows };
                    });
                  }
                }
              })
            })
          : createElement('span', {
              key: 'action-dots',
              className: `h-7 w-7 shrink-0 flex items-center justify-center rounded-full cursor-pointer transition ${
                ShortAction?.show && ShortAction?.indexItem === indexDataRow
                  ? 'bg-pink-500/20 text-pink-300'
                  : 'hover:bg-slate-800 text-slate-400 hover:text-white'
              }`,
              onClick: (event: any) => {
                const btnElement = event.currentTarget;
                if (!btnElement) return;
                const rect = btnElement.getBoundingClientRect();
                setShortAction({
                  x: rect.left,
                  y: rect.top + rect.height,
                  show: !(ShortAction.show && ShortAction.indexItem === indexDataRow),
                  indexItem: indexDataRow
                });
              },
              children: '⋮'
            })
      ]
    });

  const tableChildren: any[] = [];

  // Header Rendering with 2. Sorting UI indicators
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

            // 2. Sorting UI indicator classes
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
                        checked: Boolean(
                          effectiveSelected?.length &&
                            effectiveSelected?.length === dataPaginateds?.length
                        ),
                        onChange: (event: any) => {
                          if (onToggleSelectAll) onToggleSelectAll(event.target.checked);
                          else {
                            setDataTable((prev: any) => ({
                              ...prev,
                              selectedRows: event.target.checked ? dataPaginateds ?? [] : []
                            }));
                          }
                        }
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

  // 9. Render ReactNode/element sebagai custom row & 7. Automatic Tooltip
  const tbodyChildren = (!DataTable?.statusCode || DataTable?.statusCode === 200) && dataPaginateds?.length
    ? dataPaginateds?.map((dataRow: any, indexDataRow: number) => {
        // 9. Custom Element Row parsing (isValidElement)
        if (isValidElement(dataRow)) {
          const replaceActionNode = (node: any): any => {
            if (!isValidElement(node)) return node;
            if ((node.props as any)?.className?.includes('x-action')) {
              return createElement(BtnAction, {
                key: node.key || indexDataRow,
                indexDataRow: indexDataRow,
                isSelected: false,
                dataRow: dataRow,
                primaryValue: null,
                children: (node.props as any).children
              });
            }
            if (!(node.props as any)?.children) return node;
            return cloneElement(node as any, {}, Children.map((node.props as any).children, replaceActionNode));
          };
          return cloneElement(dataRow, { key: indexDataRow } as any, Children.map((dataRow as any).props.children, replaceActionNode));
        }

        rowNumber++;
        const primaryValue = dataRow?.[primaryKey];
        const isSelected =
          (effectiveSelected ?? []).findIndex(
            (sr: any) => (isValidElement(sr) ? sr.key : sr[primaryKey]) === primaryValue
          ) >= 0;

        return createElement('tr', {
          key: primaryValue || indexDataRow,
          className: `transition hover:bg-slate-900/70 ${
            isSelected || (ShortAction?.show && ShortAction?.indexItem === indexDataRow)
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
              // 7. Automatic Tooltip on hover
              onMouseEnter: (e: any) => {
                col.td?.onMouseEnter?.(e);
                if (!noTooltip && !e.target.title) e.target.title = e.currentTarget.innerText;
              },
              children:
                col.name === '#actions'
                  ? createElement(BtnAction, {
                      key: `btn-act-${indexDataRow}`,
                      indexDataRow: indexDataRow,
                      isSelected: isSelected,
                      dataRow: dataRow,
                      primaryValue: primaryValue,
                      children: col?.render?.(
                        dataRow,
                        ((fmParams?.values?.page || 1) - 1) * (fmParams?.values?.per_page || 10) + rowNumber
                      )
                    })
                  : col.render
                  ? col?.render?.(
                      dataRow,
                      ((fmParams?.values?.page || 1) - 1) * (fmParams?.values?.per_page || 10) + rowNumber
                    )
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
            children:
              DataTable?.statusCode === 202
                ? createElement('div', {
                    key: 'loading-div',
                    className: 'flex items-center justify-center gap-2 text-pink-400',
                    children: [
                      createElement('span', { key: 'spin', className: 'h-4 w-4 rounded-full border-2 border-pink-400 border-t-transparent animate-spin' }),
                      createElement('span', { key: 'spin-lbl', children: 'Memuat data Octane...' })
                    ]
                  })
                : !DataTable?.statusCode || DataTable?.statusCode === 200
                ? 'Data Kosong'
                : createElement('div', {
                    key: 'err-div',
                    className: 'flex flex-col items-center gap-3',
                    children: [
                      createElement('span', { key: 'err-lbl', className: 'text-sm text-rose-400', children: 'Terjadi kesalahan saat memuat data' }),
                      createElement('button', {
                        key: 'err-btn',
                        onClick: loadDataTable,
                        className: 'px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition flex items-center gap-1.5',
                        children: 'Muat Ulang'
                      })
                    ]
                  })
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

  // 4. Short Action Popup Menu (titik tiga + posisi floating dropdown)
  if (ShortAction.show && evaluatedSingleActions.length > 0) {
    containerChildren.push(
      createElement('div', {
        key: 'short-action-popup',
        ref: refShortAction,
        className: `fixed z-50 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-1 text-xs text-slate-200 ${classNameActionSingle ?? ''}`,
        style: { top: `${ShortAction.y}px`, left: `${ShortAction.x - 120}px` },
        children: evaluatedSingleActions.map((act, idx) =>
          createElement('button', {
            key: idx,
            onClick: () => {
              act.onClick();
              setShortAction((prev) => ({ ...prev, show: false }));
            },
            className: 'w-full px-4 py-2 text-left hover:bg-slate-800 flex items-center gap-2 text-slate-300 hover:text-white transition',
            children: [act.icon, createElement('span', { key: 'lbl', children: act.label })]
          })
        )
      })
    );
  }

  // 5. BulkAction Bar
  if (effectiveSelected?.length && actsBulk.length > 0) {
    containerChildren.push(
      createElement('div', {
        key: 'bulk-action-bar',
        className: `flex items-center justify-between px-4 py-2.5 bg-pink-500/10 border-t border-pink-500/30 text-xs ${classNameActionBulk ?? ''}`,
        children: [
          createElement('span', {
            key: 'bulk-info',
            className: 'text-pink-300 font-medium',
            children: `${effectiveSelected.length} baris data terpilih`
          }),
          createElement('div', {
            key: 'bulk-btns',
            className: 'flex items-center gap-2',
            children: actsBulk.map((act, idx) =>
              createElement('button', {
                key: idx,
                onClick: () => act.onClick?.(effectiveSelected ?? []),
                className: 'px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs transition flex items-center gap-1.5',
                children: [act.icon, act.label]
              })
            )
          })
        ]
      })
    );
  }

  // 6. Confirm Dialog Delete
  if (DataTable.confirmDeletedRows?.length) {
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
              children: `${DataTable.confirmDeletedRows.length} baris data terpilih akan dihapus. Apakah Anda yakin ingin melakukan hal ini?`
            }),
            createElement('div', {
              key: 'btns',
              className: 'flex justify-end gap-2 mt-2',
              children: [
                createElement('button', {
                  key: 'btn-cancel',
                  onClick: () => setDataTable((prev: any) => ({ ...(prev ?? {}), confirmDeletedRows: [] })),
                  className: 'px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition',
                  children: 'Batal'
                }),
                createElement('button', {
                  key: 'btn-delete',
                  onClick: handleDelete,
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

  // 3. Pagination Controls
  if (!noPagination && (DataTable.paginate || !noPerPage)) {
    const page = DataTable.paginate?.page ?? currentPage;
    const totalPages = DataTable.paginate?.total_pages ?? Math.ceil((effectiveData?.length || 1) / perPage);

    containerChildren.push(
      createElement('div', {
        key: 'pagination-bar',
        className: 'px-4 py-2.5 bg-slate-900/60 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono',
        children: [
          createElement('span', {
            key: 'page-info',
            children: `Halaman ${page} dari ${totalPages || 1} (${DataTable.paginate?.total ?? effectiveData?.length ?? 0} data)`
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
