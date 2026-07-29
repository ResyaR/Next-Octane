import { useState, useEffect, useRef } from 'octane';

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
  class?: string;
  hide?: boolean | ((dataRow: any) => boolean);
}

export interface typeBulkActionTable {
  onClick?: (dataRows: any[]) => any;
  href?: string | ((dataRows: any[]) => string);
  icon?: any;
  label?: (string & {}) | 'hapus';
  class?: string;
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
  class?: string;
  classActionSingle?: string;
  classActionBulk?: string;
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

function resolvePrototype({ td, th, ...pt }: any): any {
  if (pt.name === '#actions') {
    return {
      utility: { noFilter: true, noSorting: true },
      th: { class: 'max-sm:hidden w-0 py-0', ...(th ?? {}) },
      td: { class: 'max-sm:hidden w-0 py-0', ...(td ?? {}) },
      ...pt
    };
  }
  if (pt.name === '#numRow') {
    return {
      ...pt,
      label: 'No.',
      utility: { noFilter: true, noSorting: true },
      th: { class: 'w-10 pr-1', ...(th ?? {}) },
      td: { class: 'w-10 pr-1 py-0', ...(td ?? {}) },
      render: (_: any, no?: number) => `#${no ?? 1}`
    };
  }
  return { td, th, ...pt };
}

export default function Table(&{
  prototypeTable,
  trProps,
  actionsSingle,
  actionsBulk,
  stateDataTable,
  data,
  selectedRows,
  url,
  onFailedLoad,
  fmParams,
  primaryKey,
  class: tableClass,
  classActionSingle,
  classActionBulk,
  onDelete,
  noHeader,
  noPerPage,
  noPagination,
  noTooltip,
  variant,
  onToggleSelectAll,
  onToggleSelectRow,
  onActionClick,
}: typePropsTable) @{
  const _data        = data ?? [];
  const _selected    = selectedRows ?? [];
  const _variant     = variant ?? 'striped';
  const _primaryKey  = primaryKey ?? 'id';
  const [internalDataTable, setInternalDataTable] = useState<typeDataTable>({});
  const [DataTable, setDataTable] = stateDataTable ?? [internalDataTable, setInternalDataTable];

  const [ShortAction, setShortAction] = useState<{ x: number; y: number; indexItem: number; show: boolean }>({
    y: 0, x: 0, indexItem: -1, show: false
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
        ?.map((sr: any) => (typeof sr === 'object' && sr.key ? sr.key : sr[_primaryKey]))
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
  });

  function defaultActionIcon(label?: string): any {
    if (label === 'hapus') return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-3.5 h-3.5"><path fill-rule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c-.84 0-1.673.025-2.5.075V3.75c0-.69.56-1.25 1.25-1.25h2.5c.69 0 1.25.56 1.25 1.25v.325C11.673 4.025 10.84 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z" clip-rule="evenodd"/></svg>;
    if (label === 'edit')  return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-3.5 h-3.5"><path d="M5.433 13.917l1.262-3.155A4 4 0 017.58 9.42l6.92-6.918a2.121 2.121 0 013 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 01-.65-.65z"/><path d="M3.5 5.75c0-.69.56-1.25 1.25-1.25H10A.75.75 0 0010 3H4.75A2.75 2.75 0 002 5.75v9.5A2.75 2.75 0 004.75 18h9.5A2.75 2.75 0 0017 15.25V10a.75.75 0 00-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5z"/></svg>;
    if (label === 'detail') return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-3.5 h-3.5"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clip-rule="evenodd"/></svg>;
    if (label === 'pilih') return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-3.5 h-3.5"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd"/></svg>;
    return null;
  }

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
    .map(resolvePrototype)
    .filter((pt: any) => !pt.hide && pt.name);

  const effectiveData     = DataTable.data ?? _data;
  const effectiveSelected = DataTable.selectedRows ?? _selected;

  const perPage      = fmParams?.values?.per_page ?? 50;
  const currentPage  = fmParams?.values?.page ?? 1;
  const dataPaginateds = url || !fmParams?.values?.per_page
    ? effectiveData
    : effectiveData?.filter(
        (_, i) => i >= perPage * (currentPage - 1) && i < perPage * currentPage
      );

  let rowNumber = 0;

  const isAllSelected = Boolean(effectiveData?.length && effectiveSelected?.length === effectiveData?.length);
  const activeRow = ShortAction.show && ShortAction.indexItem >= 0 ? dataPaginateds?.[ShortAction.indexItem] : null;

  const evaluatedSingleActions = actsSingle
    .map(({ href, onClick, hide, ...act }) => {
      const isHidden      = typeof hide === 'function' ? hide(activeRow) : hide;
      const resolvedHref  = typeof href === 'function' ? (activeRow ? href(activeRow) : undefined) : href;
      return {
        ...act, hide: isHidden, href: resolvedHref,
        onClick: () => {
          if (onClick) onClick(activeRow);
          else if (act.label === 'pilih') setDataTable((prev: any) => ({ ...prev, selectedRows: activeRow ? [activeRow] : [] }));
          else if (act.label === 'hapus') setDataTable((prev: any) => ({ ...(prev ?? {}), confirmDeletedRows: activeRow ? [activeRow] : [] }));
        }
      };
    })
    .filter((act) => !act.hide);

  <div class={`w-full overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/90 font-sans text-xs shadow-2xl ${tableClass ?? ''}`}>
    <table class={`w-full text-left border-collapse table-${_variant}`}>

      @if (!noHeader) {
        <thead class="bg-slate-900/90 text-slate-400 uppercase text-[11px] font-semibold tracking-wider border-b border-slate-800">
          <tr>
            @for (const col of prototypes; index indexCol; key col.name) {
              const sortingVal   = fmParams?.values?.sortings?.[0];
              const isCurrentCol = sortingVal?.replace(/^-/, '') === col.name;
              const isDesc       = sortingVal?.startsWith?.('-');
              const sortClass    = isCurrentCol
                ? (isDesc ? 'table-sorting-desc text-pink-400 font-bold' : 'table-sorting-asc text-sky-400 font-bold')
                : (!col?.utility?.noSorting ? 'table-sorting-enabled hover:text-slate-200 cursor-pointer' : '');

              <th
                class={`px-4 py-3 font-semibold text-slate-300 select-none ${sortClass} ${col.th?.class ?? ''}`}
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
                @if (col.name === '#actions' && canBulk) {
                  <span class="w-7 shrink-0 flex justify-center items-center mr-2 inline-flex">
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      onChange={(event: any) => {
                        if (onToggleSelectAll) onToggleSelectAll(event.target.checked);
                        else setDataTable((prev: any) => ({
                          ...prev,
                          selectedRows: event.target.checked ? dataPaginateds ?? [] : []
                        }));
                      }}
                    />
                  </span>
                }
                {col.label}
                {isCurrentCol ? (isDesc ? ' ↓' : ' ↑') : null}
              </th>
            }
          </tr>
        </thead>
      }

      <tbody class="divide-y divide-slate-800/80 text-slate-300">
        @if ((!DataTable?.statusCode || DataTable?.statusCode === 200) && dataPaginateds?.length) {
          @for (const dataRow of dataPaginateds; index indexDataRow; key indexDataRow) {
            const primaryValue = dataRow?.[_primaryKey];
            const isSelected   = (effectiveSelected ?? []).some(
              (sr: any) => (sr?.[_primaryKey] ?? sr?.id) === primaryValue
            );
            const rowClass = isSelected || (ShortAction?.show && ShortAction?.indexItem === indexDataRow)
              ? 'bg-pink-500/10 border-l-2 border-l-pink-500'
              : indexDataRow % 2 === 1 ? 'bg-slate-900/30' : 'bg-transparent';

            <tr
              {...(trProps ?? {})}
              onClick={(e: any) => trProps?.onClick?.(e, dataRow)}
              class={`transition hover:bg-slate-900/70 ${rowClass} ${trProps?.class ?? ''}`}
            >
              @for (const col of prototypes; index indexCol; key col.name ?? indexCol) {
                <td
                  {...(col.td ?? {})}
                  class={`px-4 py-3 ${col.td?.class ?? ''}`}
                  title={col.td?.title ?? (col.name === '#actions' ? '#actions' : undefined)}
                  onMouseEnter={(e: any) => {
                    col.td?.onMouseEnter?.(e);
                    if (!noTooltip && !e.target.title) e.target.title = e.currentTarget.innerText;
                  }}
                >
                  @if (col.name === '#numRow') {
                    <span class="text-slate-400 text-xs">{`#${indexDataRow + 1}`}</span>
                  } @else if (col.name === '#actions') {
                    <div class="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => {
                          if (onToggleSelectRow) onToggleSelectRow(dataRow);
                          else {
                            setDataTable((prev: any) => {
                              const next = (prev?.selectedRows ?? []).filter(
                                (r: any) => r?.[_primaryKey] !== primaryValue
                              );
                              if (!isSelected) next.push(dataRow);
                              return { ...prev, selectedRows: next };
                            });
                          }
                        }}
                      />
                      @if (actsSingle?.length) {
                        @for (const act of actsSingle; index actIdx; key actIdx) {
                          const actClass = act.label === 'hapus' ? 'text-rose-300 hover:border-rose-500'
                            : act.label === 'edit'   ? 'text-emerald-300 hover:border-emerald-500'
                            : act.label === 'detail' ? 'text-amber-300 hover:border-amber-500'
                            : 'text-sky-300 hover:border-sky-500';

                          <button
                            onClick={() => {
                              if (act.onClick) act.onClick(dataRow);
                              else if (onActionClick) onActionClick(act.label || 'action', dataRow);
                            }}
                            class={`px-2 py-1 text-[11px] rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 transition ${actClass} ${act.class ?? ''}`}
                          >
                            @if (act.icon) { <span class="mr-1">{act.icon}</span> }
                            {act.label}
                          </button>
                        }
                      }
                      <span
                        class="h-7 w-7 shrink-0 flex items-center justify-center rounded-full cursor-pointer hover:bg-slate-800 text-slate-400 hover:text-white transition ml-1"
                        onClick={(event: any) => {
                          const btn = event.currentTarget;
                          if (!btn) return;
                          const rect = btn.getBoundingClientRect();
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
                  } @else if (col.render) {
                    {col.render(dataRow, indexDataRow + 1)}
                  } @else {
                    <span>{dataRow[col?.name]}</span>
                  }
                </td>
              }
            </tr>
          }
        } @else {
          <tr class="empty-row col-span-full">
            <td colSpan={(prototypes?.length ?? 0) + 1} class="text-center text-slate-500 py-12">
              @if (DataTable?.statusCode === 202) {
                <div class="flex items-center justify-center gap-2 text-pink-400">
                  <span class="h-4 w-4 rounded-full border-2 border-pink-400 border-t-transparent animate-spin" />
                  <span>Memuat data Octane Engine...</span>
                </div>
              } @else if (!DataTable?.statusCode || DataTable?.statusCode === 200) {
                <span>Data Kosong</span>
              } @else {
                <div class="flex flex-col items-center gap-3">
                  <span class="text-sm text-rose-400">Terjadi kesalahan saat memuat data</span>
                  <button
                    onClick={loadDataTable}
                    class="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition flex items-center gap-1.5"
                  >
                    Muat Ulang
                  </button>
                </div>
              }
            </td>
          </tr>
        }
      </tbody>
    </table>

    @if (ShortAction.show && evaluatedSingleActions.length > 0) {
      <div
        ref={refShortAction}
        class={`fixed z-50 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-1 text-xs text-slate-200 ${classActionSingle ?? ''}`}
        style={{ top: `${ShortAction.y}px`, left: `${ShortAction.x - 120}px` }}
      >
        @for (const act of evaluatedSingleActions; index idx; key idx) {
          <button
            onClick={() => {
              act.onClick();
              setShortAction((prev: any) => ({ ...prev, show: false }));
            }}
            class="w-full px-4 py-2 text-left hover:bg-slate-800 flex items-center gap-2 text-slate-300 hover:text-white transition"
          >
            {act.icon}
            <span>{act.label}</span>
          </button>
        }
      </div>
    }

    @if (effectiveSelected?.length && actsBulk.length > 0) {
      <div class={`flex items-center justify-between px-4 py-2.5 bg-pink-500/10 border-t border-pink-500/30 text-xs ${classActionBulk ?? ''}`}>
        <span class="text-pink-300 font-medium">
          {effectiveSelected.length} baris data terpilih
        </span>
        <div class="flex items-center gap-2">
          @for (const act of actsBulk; index idx; key idx) {
            <button
              onClick={() => act.onClick?.(effectiveSelected ?? [])}
              class="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs transition flex items-center gap-1.5"
            >
              {act.icon}
              <span>{act.label}</span>
            </button>
          }
        </div>
      </div>
    }

    @if (DataTable.confirmDeletedRows?.length) {
      <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl flex flex-col gap-4">
          <h4 class="text-sm font-semibold text-white">Konfirmasi Hapus Data</h4>
          <p class="text-xs text-slate-300">
            {DataTable.confirmDeletedRows.length} baris data terpilih akan dihapus. Apakah Anda yakin ingin melakukan hal ini?
          </p>
          <div class="flex justify-end gap-2 mt-2">
            <button
              onClick={() => setDataTable((prev: any) => ({ ...(prev ?? {}), confirmDeletedRows: [] }))}
              class="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition"
            >
              Batal
            </button>
            <button
              onClick={handleDelete}
              class="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs transition"
            >
              Ya, Hapus
            </button>
          </div>
        </div>
      </div>
    }

    @if (!noPagination && (DataTable.paginate || !noPerPage)) {
      <div class="px-4 py-2.5 bg-slate-900/60 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
        <span>
          Halaman {currentPage} dari {Math.ceil((effectiveData?.length || 1) / perPage)} ({effectiveData?.length ?? 0} data)
        </span>
        <div class="flex items-center gap-1.5">
          <button
            disabled={currentPage <= 1}
            onClick={() => fmParams?.setValues?.((prev: any) => ({ ...prev, page: Math.max(1, currentPage - 1) }))}
            class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 transition text-[11px]"
          >
            ‹ Sebelum
          </button>
          <button
            disabled={currentPage >= Math.ceil((effectiveData?.length || 1) / perPage)}
            onClick={() => fmParams?.setValues?.((prev: any) => ({ ...prev, page: currentPage + 1 }))}
            class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 transition text-[11px]"
          >
            Sesudah ›
          </button>
        </div>
      </div>
    }
  </div>
}