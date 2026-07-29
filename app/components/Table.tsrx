import { useState, useEffect, useRef, createElement } from 'octane';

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
 * Converts React Element objects ({ $$typeof, type, props }) into Native Octane Element Descriptors
 * preventing "Objects are not valid as an Octane child" error when React JSX is passed into Octane Islands.
 */
function renderOctaneChild(child: any): any {
  if (child === null || child === undefined || typeof child === 'boolean' || typeof child === 'number' || typeof child === 'string') {
    return child;
  }
  if (Array.isArray(child)) {
    return child.map(renderOctaneChild);
  }
  if (typeof child === 'object' && (child.$$typeof || child.type)) {
    const { children, ...restProps } = child.props || {};
    let processedChildren = children;
    if (Array.isArray(children)) {
      processedChildren = children.map(renderOctaneChild);
    } else if (children && typeof children === 'object') {
      processedChildren = renderOctaneChild(children);
    }
    return createElement(child.type || 'div', { ...restProps, children: processedChildren });
  }
  return child;
}

/**
 * Native Octane Engine Table Component (.tsrx)
 * - Extension: .tsrx (Compiled by @octanejs/rspack-plugin/loader)
 * - Hooks: Native Octane Hooks (useState, useEffect, useRef from 'octane')
 * - Syntax: Pure JSX optimized by Octane Compiler with React child bridge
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

  const refShortAction = useRef<HTMLDivElement>(null);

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

  function handleDelete() {
    if (onDelete) {
      onDelete((noReload) => {
        setDataTable((prev: any) => ({ ...(prev ?? {}), confirmDeletedRows: [] }));
        if (!noReload) loadDataTable();
      });
    } else if (url) {
      const ids = DataTable.confirmDeletedRows
        ?.map((sr: any) => (typeof sr === 'object' && sr.key ? sr.key : sr[primaryKey]))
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

  const defaultActionIcon = (label?: string) => {
    if (label === 'pilih') return <span className="text-emerald-400 font-bold">✓</span>;
    if (label === 'hapus') return <span className="text-rose-400 font-bold">✕</span>;
    if (label === 'edit') return <span className="text-sky-400 font-bold">✎</span>;
    if (label === 'detail') return <span className="text-amber-400 font-bold">ℹ</span>;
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
            render: (_: any, no?: number) => <span className="text-slate-400 text-xs">#{no ?? 1}</span>
          }
        : { td, th }),
      ...pt
    }))
    .filter((pt) => !pt.hide && pt.name);

  const effectiveData = DataTable.data ?? data;
  const effectiveSelected = DataTable.selectedRows ?? selectedRows;

  const perPage = fmParams?.values?.per_page ?? 50;
  const currentPage = fmParams?.values?.page ?? 1;
  const dataPaginateds = url || !fmParams?.values?.per_page
    ? effectiveData
    : effectiveData?.filter(
        (_, indexDR) => indexDR >= perPage * (currentPage - 1) && indexDR < perPage * currentPage
      );

  let rowNumber = 0;

  const isAllSelected = Boolean(effectiveData?.length && effectiveSelected?.length === effectiveData?.length);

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

  return (
    <div className={`w-full overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/90 font-sans text-xs shadow-2xl ${className ?? ''}`}>
      <table className={`w-full text-left border-collapse table-${variant}`}>
        {!noHeader && (
          <thead className="bg-slate-900/90 text-slate-400 uppercase text-[11px] font-semibold tracking-wider border-b border-slate-800">
            <tr>
              {prototypes?.map((col, indexCol) => {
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

                return (
                  <th
                    key={col.name || indexCol}
                    className={`px-4 py-3 font-semibold text-slate-300 select-none ${sortClass} ${col.th?.className ?? ''}`}
                    onClick={(e: any) => {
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
                    }}
                  >
                    {col.name === '#actions' && canBulk && (
                      <span className="w-7 shrink-0 flex justify-center items-center mr-2 inline-flex">
                        <input
                          type="checkbox"
                          checked={isAllSelected}
                          onChange={(event: any) => {
                            if (onToggleSelectAll) onToggleSelectAll(event.target.checked);
                            else {
                              setDataTable((prev: any) => ({
                                ...prev,
                                selectedRows: event.target.checked ? dataPaginateds ?? [] : []
                              }));
                            }
                          }}
                        />
                      </span>
                    )}
                    {renderOctaneChild(col.label)}
                    {isCurrentCol ? (isDesc ? ' ↓' : ' ↑') : null}
                  </th>
                );
              })}
            </tr>
          </thead>
        )}
        <tbody className="divide-y divide-slate-800/80 text-slate-300">
          {(!DataTable?.statusCode || DataTable?.statusCode === 200) && dataPaginateds?.length ? (
            dataPaginateds?.map((dataRow: any, indexDataRow: number) => {
              rowNumber++;
              const primaryValue = dataRow?.[primaryKey];
              const isSelected = (effectiveSelected ?? []).some(
                (sr: any) => (sr?.[primaryKey] ?? sr?.id) === primaryValue
              );

              return (
                <tr
                  key={primaryValue || indexDataRow}
                  {...(trProps ?? {})}
                  onClick={(e: any) => trProps?.onClick?.(e, dataRow)}
                  className={`transition hover:bg-slate-900/70 ${
                    isSelected || (ShortAction?.show && ShortAction?.indexItem === indexDataRow)
                      ? 'bg-pink-500/10 border-l-2 border-l-pink-500'
                      : indexDataRow % 2 === 1
                      ? 'bg-slate-900/30'
                      : 'bg-transparent'
                  } ${trProps?.className ?? ''}`}
                >
                  {prototypes?.map((col, indexCol) => (
                    <td
                      key={col.name || indexCol}
                      {...(col.td ?? {})}
                      className={`px-4 py-3 ${col.td?.className ?? ''}`}
                      title={col.td?.title ?? (col.name === '#actions' ? '#actions' : undefined)}
                      onMouseEnter={(e: any) => {
                        col.td?.onMouseEnter?.(e);
                        if (!noTooltip && !e.target.title) e.target.title = e.currentTarget.innerText;
                      }}
                    >
                      {col.name === '#actions' ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => {
                              if (onToggleSelectRow) onToggleSelectRow(dataRow);
                              else {
                                setDataTable((prev: any) => {
                                  const newSelectedRows = (prev?.selectedRows ?? []).filter(
                                    (rowSelected: any) => rowSelected?.[primaryKey] !== primaryValue
                                  );
                                  if (!isSelected) newSelectedRows.push(dataRow);
                                  return { ...prev, selectedRows: newSelectedRows };
                                });
                              }
                            }}
                          />
                          {actsSingle?.length ? (
                            actsSingle.map((act, actIdx) => (
                              <button
                                key={actIdx}
                                onClick={() => {
                                  if (act.onClick) act.onClick(dataRow);
                                  else if (onActionClick) onActionClick(act.label || 'action', dataRow);
                                }}
                                className={`px-2 py-1 text-[11px] rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 transition ${
                                  act.label === 'hapus'
                                    ? 'text-rose-300 hover:border-rose-500'
                                    : act.label === 'edit'
                                    ? 'text-emerald-300 hover:border-emerald-500'
                                    : act.label === 'detail'
                                    ? 'text-amber-300 hover:border-amber-500'
                                    : 'text-sky-300 hover:border-sky-500'
                                } ${act.className ?? ''}`}
                              >
                                {act.icon && <span className="mr-1">{renderOctaneChild(act.icon)}</span>}
                                {act.label}
                              </button>
                            ))
                          ) : col.render ? (
                            renderOctaneChild(col.render(dataRow, indexDataRow + 1))
                          ) : null}
                          <span
                            className="h-7 w-7 shrink-0 flex items-center justify-center rounded-full cursor-pointer hover:bg-slate-800 text-slate-400 hover:text-white transition ml-1"
                            onClick={(event: any) => {
                              const btnElement = event.currentTarget;
                              if (!btnElement) return;
                              const rect = btnElement.getBoundingClientRect();
                              setShortAction({
                                x: rect.left,
                                y: rect.top + rect.height,
                                show: !(ShortAction.show && ShortAction.indexItem === indexDataRow),
                                indexItem: indexDataRow
                              });
                            }}
                          >
                            ⋮
                          </span>
                        </div>
                      ) : col.render ? (
                        renderOctaneChild(col.render(dataRow, indexDataRow + 1))
                      ) : (
                        <span>{dataRow[col?.name]}</span>
                      )}
                    </td>
                  ))}
                </tr>
              );
            })
          ) : (
            <tr className="empty-row col-span-full">
              <td colSpan={(prototypes?.length ?? 0) + 1} className="text-center text-slate-500 py-12">
                {DataTable?.statusCode === 202 ? (
                  <div className="flex items-center justify-center gap-2 text-pink-400">
                    <span className="h-4 w-4 rounded-full border-2 border-pink-400 border-t-transparent animate-spin" />
                    <span>Memuat data Octane Engine...</span>
                  </div>
                ) : !DataTable?.statusCode || DataTable?.statusCode === 200 ? (
                  'Data Kosong'
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <span className="text-sm text-rose-400">Terjadi kesalahan saat memuat data</span>
                    <button
                      onClick={loadDataTable}
                      className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition flex items-center gap-1.5"
                    >
                      Muat Ulang
                    </button>
                  </div>
                )}
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* 4. Short Action Popup Menu (floating dropdown with index position) */}
      {ShortAction.show && evaluatedSingleActions.length > 0 && (
        <div
          ref={refShortAction}
          className={`fixed z-50 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-1 text-xs text-slate-200 ${classNameActionSingle ?? ''}`}
          style={{ top: `${ShortAction.y}px`, left: `${ShortAction.x - 120}px` }}
        >
          {evaluatedSingleActions.map((act, idx) => (
            <button
              key={idx}
              onClick={() => {
                act.onClick();
                setShortAction((prev) => ({ ...prev, show: false }));
              }}
              className="w-full px-4 py-2 text-left hover:bg-slate-800 flex items-center gap-2 text-slate-300 hover:text-white transition"
            >
              {renderOctaneChild(act.icon)}
              <span>{act.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* 5. BulkAction Bar */}
      {effectiveSelected?.length && actsBulk.length > 0 && (
        <div className={`flex items-center justify-between px-4 py-2.5 bg-pink-500/10 border-t border-pink-500/30 text-xs ${classNameActionBulk ?? ''}`}>
          <span className="text-pink-300 font-medium">
            {effectiveSelected.length} baris data terpilih
          </span>
          <div className="flex items-center gap-2">
            {actsBulk.map((act, idx) => (
              <button
                key={idx}
                onClick={() => act.onClick?.(effectiveSelected ?? [])}
                className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs transition flex items-center gap-1.5"
              >
                {renderOctaneChild(act.icon)}
                <span>{act.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 6. Confirm Dialog Delete */}
      {DataTable.confirmDeletedRows?.length && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl flex flex-col gap-4">
            <h4 className="text-sm font-semibold text-white">Konfirmasi Hapus Data</h4>
            <p className="text-xs text-slate-300">
              {DataTable.confirmDeletedRows.length} baris data terpilih akan dihapus. Apakah Anda yakin ingin melakukan hal ini?
            </p>
            <div className="flex justify-end gap-2 mt-2">
              <button
                onClick={() => setDataTable((prev: any) => ({ ...(prev ?? {}), confirmDeletedRows: [] }))}
                className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition"
              >
                Batal
              </button>
              <button
                onClick={handleDelete}
                className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs transition"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Pagination Controls */}
      {!noPagination && (DataTable.paginate || !noPerPage) && (
        <div className="px-4 py-2.5 bg-slate-900/60 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>
            Halaman {currentPage} dari {Math.ceil((effectiveData?.length || 1) / perPage)} ({effectiveData?.length ?? 0} data)
          </span>
          <div className="flex items-center gap-1.5">
            <button
              disabled={currentPage <= 1}
              onClick={() => fmParams?.setValues?.((prev: any) => ({ ...prev, page: Math.max(1, currentPage - 1) }))}
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 transition text-[11px]"
            >
              ‹ Sebelum
            </button>
            <button
              disabled={currentPage >= Math.ceil((effectiveData?.length || 1) / perPage)}
              onClick={() => fmParams?.setValues?.((prev: any) => ({ ...prev, page: currentPage + 1 }))}
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 transition text-[11px]"
            >
              Sesudah ›
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
