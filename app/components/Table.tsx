'use client';

import {
  DetailedHTMLProps,
  Dispatch,
  HTMLAttributes,
  isValidElement,
  ReactNode,
  SetStateAction,
  TdHTMLAttributes,
  ThHTMLAttributes,
  useEffect,
  useState,
  Children,
  cloneElement,
  useRef,
  MouseEvent
} from 'react';

export interface typeUtilityTable {
  noFilter?: boolean;
  noSorting?: boolean;
  name?: string;
  label?: ReactNode;
  type?: string;
  selectConfig?: {
    options?: Array<string | number | { label: ReactNode; value: any }>;
    optionFromApi?: {
      primaryKey?: string;
      url: string;
      render: (data: Record<string, any>[]) => ({ label: ReactNode; value: string | number }[]);
    };
    onSearch?: (value: string) => any;
    noSearch?: boolean;
    noUnset?: boolean;
  };
}

export interface typeDataTable {
  id?: string;
  data?: Array<Record<string, any> | ReactNode>;
  selectedRows?: Array<Record<string, any> | ReactNode>;
  statusCode?: number;
  loadDataTable?: () => any;
  confirmDeletedRows?: Array<Record<string, any> | ReactNode>;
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
  render?: ((dataRow: Record<string, any>, numRow?: number) => ReactNode);
  label?: ReactNode;
  th?: DetailedHTMLProps<ThHTMLAttributes<any>, any>;
  td?: DetailedHTMLProps<TdHTMLAttributes<any>, any>;
  utility?: typeUtilityTable;
  hide?: boolean;
}

export interface typeSingleActionTable {
  onClick?: (dataRow: any) => any;
  href?: string | ((dataRow: any) => string);
  icon?: ReactNode;
  label?: (string & {}) | 'pilih' | 'hapus' | 'edit' | 'detail';
  className?: string;
  hide?: boolean | ((dataRow: any) => boolean);
}

export interface typeBulkActionTable {
  onClick?: (dataRows: any[]) => any;
  href?: string | ((dataRows: any[]) => string);
  icon?: ReactNode;
  label?: (string & {}) | 'hapus';
  className?: string;
  hide?: boolean;
}

export interface typePropsTable {
  prototypeTable: typePrototypeTable[];
  trProps?: Omit<DetailedHTMLProps<HTMLAttributes<HTMLTableRowElement>, HTMLTableRowElement>, 'onClick'> & {
    onClick?: (e: MouseEvent<HTMLTableRowElement, any>, data: any) => any;
  };
  actionsSingle?: typeSingleActionTable[];
  actionsBulk?: typeBulkActionTable[];
  stateDataTable?: [typeDataTable, Dispatch<SetStateAction<typeDataTable>>];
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
}

export default function Table({
  prototypeTable,
  trProps,
  actionsSingle,
  actionsBulk,
  stateDataTable,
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

  /**
   * Function Handlers
   */
  function loadDataTable() {
    if (url) {
      setDataTable((prev) => ({ ...prev, statusCode: 202 }));
      fetch(url)
        .then(async (res) => {
          if (!res.ok) {
            const isJson = res.headers.get("content-type")?.includes("application/json");
            const resVal = await (isJson ? res.json() : res.text());
            if (onFailedLoad) onFailedLoad(resVal);
            setDataTable((prev) => ({ ...prev, statusCode: res.status }));
          } else {
            let { data, paginate } = await res.json();
            if (!paginate) paginate = { page: 1, per_page: 10, total: 0, total_pages: 1 };
            if (!data) data = [];
            setDataTable((prev) => ({ ...prev, selectedRows: [], data: data, paginate, statusCode: res.status }));
          }
        })
        .catch(() => {
          setDataTable((prev) => ({ ...prev, statusCode: 500 }));
        });
    }
  }

  function handleDelete() {
    if (onDelete) {
      onDelete((noReload) => {
        setDataTable((prev) => ({ ...(prev ?? {}), confirmDeletedRows: [] }));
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
          setDataTable((prev) => ({ ...(prev ?? {}), confirmDeletedRows: [] }));
          loadDataTable();
        }
      });
    } else {
      setDataTable((prev) => ({ ...(prev ?? {}), confirmDeletedRows: [] }));
    }
  }

  useEffect(() => {
    const timeout = setTimeout(loadDataTable, 300);
    return () => clearTimeout(timeout);
  }, [url, fmParams?.values]);

  useEffect(() => {
    setDataTable((prev) => {
      const visibilityColumns: Record<string, any> = {};
      const utilities = { ...(prev.utilities ?? {}) };
      for (const pt of prototypeTable) {
        if (pt.name) {
          if (!pt.hide) visibilityColumns[pt.name] = prev?.visibilityColumns?.[pt.name] ?? true;
          utilities[pt.name] = { name: pt.name, label: pt.label, ...(pt.utility ?? {}) };
        }
      }

      const changeVisibility = Object.keys(visibilityColumns).join(',') !== Object.keys(prev.visibilityColumns ?? {}).join(',');
      const changeUtility = Object.keys(utilities).join(',') !== Object.keys(prev.utilities ?? {}).join(',');
      if (changeVisibility || changeUtility) return { ...prev, utilities, loadDataTable, visibilityColumns };
      return prev;
    });
  }, [prototypeTable]);

  /**
   * Shorthand helpers & SVG Icons
   */
  const defaultActionIcon = (label?: string) => {
    if (label === 'pilih') return (
      <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
      </svg>
    );
    if (label === 'hapus') return (
      <svg className="w-4 h-4 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
      </svg>
    );
    if (label === 'edit') return (
      <svg className="w-4 h-4 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    );
    if (label === 'detail') return (
      <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    );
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
            render: (_: any, no: any) => <span className="text-slate-400 text-xs">{`#${no}`}</span>
          }
        : { td, th }),
      ...pt
    }))
    .filter((pt) => !pt.hide && pt.name);

  const perPage = fmParams?.values?.per_page ?? 50;
  const currentPage = fmParams?.values?.page ?? 1;
  const dataPaginateds = url || !fmParams?.values?.per_page
    ? DataTable.data
    : DataTable.data?.filter(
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
          else if (act.label === 'pilih') setDataTable((prev) => ({ ...prev, selectedRows: activeRow ? [activeRow] : [] }));
          else if (act.label === 'hapus') setDataTable((prev) => ({ ...(prev ?? {}), confirmDeletedRows: activeRow ? [activeRow] : [] }));
        }
      };
    })
    .filter((act) => !act.hide);

  /**
   * Action Button Helper
   */
  const BtnAction = ({ indexDataRow, isSelected, dataRow, children, primaryValue }: any) => (
    <span className="flex items-center">
      {children}
      {!!DataTable.selectedRows?.length ? (
        <span className="h-7 w-7 shrink-0 flex items-center justify-center">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => {
              setDataTable((prev) => {
                const newSelectedRows = (prev.selectedRows ?? []).filter(
                  (rowSelected: any) => rowSelected?.[primaryKey] !== primaryValue
                );
                if (!isSelected) newSelectedRows.push(dataRow);
                return { ...prev, selectedRows: newSelectedRows };
              });
            }}
          />
        </span>
      ) : (
        <span
          className={`h-7 w-7 shrink-0 flex items-center justify-center rounded-full ${
            ShortAction?.show && ShortAction?.indexItem === indexDataRow
              ? 'bg-pink-500/20 text-pink-300'
              : 'cursor-pointer hover:bg-slate-800 text-slate-400 hover:text-white'
          }`}
          onClick={(event) => {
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
          <svg className="w-4 h-4 text-slate-300" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
          </svg>
        </span>
      )}
    </span>
  );

  return (
    <div className={`w-full overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/80 font-sans text-xs ${className ?? ''}`}>
      <table className="w-full text-left border-collapse">
        {!noHeader && (
          <thead className="bg-slate-900/90 text-slate-400 uppercase text-[11px] font-semibold tracking-wider border-b border-slate-800">
            <tr>
              {prototypes?.map((col, indexCol) => {
                const sortingVal = fmParams?.values?.sortings?.[0];
                const isCurrentCol = sortingVal?.replace(/^-/, '') === col.name;
                const isDesc = sortingVal?.startsWith?.('-');
                return (
                  <th
                    {...(col.th ?? {})}
                    key={col.name || indexCol}
                    className={`px-4 py-3 font-semibold text-slate-300 ${col.th?.className ?? ''}`}
                    onClick={(e) => {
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
                      <span key="#actions-check" className="w-7 shrink-0 flex justify-center items-center">
                        <input
                          type="checkbox"
                          checked={Boolean(
                            DataTable.selectedRows?.length &&
                              DataTable.selectedRows?.length === dataPaginateds?.length
                          )}
                          onChange={(event) =>
                            setDataTable((prev) => ({
                              ...prev,
                              selectedRows: event.target.checked ? dataPaginateds ?? [] : []
                            }))
                          }
                        />
                      </span>
                    )}
                    {col.label}
                  </th>
                );
              })}
            </tr>
          </thead>
        )}
        <tbody className="divide-y divide-slate-800/80 text-slate-300">
          {(!DataTable?.statusCode || DataTable?.statusCode === 200) && dataPaginateds?.length ? (
            dataPaginateds?.map((dataRow: any, indexDataRow) => {
              if (isValidElement(dataRow)) {
                const replaceActionNode = (node: any): any => {
                  if (!isValidElement(node)) return node;
                  if ((node.props as any)?.className?.includes('x-action')) {
                    return (
                      <BtnAction
                        key={node.key || indexDataRow}
                        indexDataRow={indexDataRow}
                        isSelected={false}
                        dataRow={dataRow}
                        primaryValue={null}
                      >
                        {(node.props as any).children}
                      </BtnAction>
                    );
                  }
                  if (!(node.props as any)?.children) return node;
                  return cloneElement(node as any, {}, Children.map((node.props as any).children, replaceActionNode));
                };
                return cloneElement(dataRow, { key: indexDataRow } as any, Children.map((dataRow as any).props.children, replaceActionNode));
              }

              rowNumber++;
              const primaryValue = dataRow?.[primaryKey];
              const isSelected =
                (DataTable.selectedRows ?? []).findIndex(
                  (sr: any) => (isValidElement(sr) ? sr.key : sr[primaryKey]) === primaryValue
                ) >= 0;

              return (
                <tr
                  key={primaryValue || indexDataRow}
                  {...trProps}
                  onClick={(e) => trProps?.onClick?.(e, dataRow)}
                  className={`transition hover:bg-slate-900/70 ${
                    isSelected || (ShortAction?.show && ShortAction?.indexItem === indexDataRow)
                      ? 'bg-pink-500/10'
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
                    >
                      {col.name === '#actions' ? (
                        <BtnAction
                          indexDataRow={indexDataRow}
                          isSelected={isSelected}
                          dataRow={dataRow}
                          primaryValue={primaryValue}
                        >
                          {col?.render?.(
                            dataRow,
                            ((fmParams?.values?.page || 1) - 1) * (fmParams?.values?.per_page || 10) + rowNumber
                          )}
                        </BtnAction>
                      ) : col.render ? (
                        col?.render?.(
                          dataRow,
                          ((fmParams?.values?.page || 1) - 1) * (fmParams?.values?.per_page || 10) + rowNumber
                        )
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
                    <span>Memuat data Octane...</span>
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
                      <span>Muat Ulang</span>
                    </button>
                  </div>
                )}
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Short Action Popup Menu */}
      {ShortAction.show && (
        <div
          ref={refShortAction}
          className="fixed z-50 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-1 text-xs text-slate-200"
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
              {act.icon}
              <span>{act.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
