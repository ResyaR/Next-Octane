import { createElement } from 'octane';

export interface OctaneNodeItem {
  id: string;
  name: string;
  mode: 'Hyper' | 'Turbo' | 'Standard';
  opsPerSec: string;
  memory: string;
  latency: string;
  status: 'Active' | 'Idle' | 'Optimizing';
}

export interface OctaneTestTableProps {
  nodes: OctaneNodeItem[];
  filterMode: string;
  onFilterChange: (mode: string) => void;
  onRefresh: () => void;
}

export function OctaneTestTable({
  nodes,
  filterMode,
  onFilterChange,
  onRefresh,
}: OctaneTestTableProps) {
  const filteredNodes = filterMode === 'All'
    ? nodes
    : nodes.filter(n => n.mode === filterMode);

  return createElement('div', {
    className: 'w-full rounded-2xl border border-slate-800 bg-slate-900/90 backdrop-blur-xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl mt-8 font-sans',
    children: [
      /* Header Controls */
      createElement('div', {
        className: 'flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4',
        children: [
          createElement('div', {
            className: 'flex flex-col gap-1',
            children: [
              createElement('div', {
                className: 'flex items-center gap-2',
                children: [
                  createElement('span', { className: 'h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse' }),
                  createElement('h3', { className: 'text-lg font-bold text-white tracking-tight', children: 'Octane High-Performance Data Table' })
                ]
              }),
              createElement('p', { className: 'text-xs text-slate-400', children: 'Tabel data real-time yang dirender di atas Octane Engine Island via <OctaneCompat />' })
            ]
          }),

          /* Filter Buttons & Refresh */
          createElement('div', {
            className: 'flex flex-wrap items-center gap-2',
            children: [
              ...['All', 'Hyper', 'Turbo', 'Standard'].map(mode =>
                createElement('button', {
                  key: mode,
                  onClick: () => onFilterChange(mode),
                  className: `px-3 py-1 rounded-full text-xs font-mono transition ${
                    filterMode === mode
                      ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40 font-semibold'
                      : 'bg-slate-800/80 text-slate-400 hover:text-white border border-slate-700/60'
                  }`,
                  children: mode
                })
              ),
              createElement('button', {
                onClick: onRefresh,
                className: 'ml-2 px-3 py-1 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-medium text-xs transition active:scale-95 shadow-md shadow-pink-950/30',
                children: '⚡ Refresh Nodes'
              })
            ]
          })
        ]
      }),

      /* Table Container */
      createElement('div', {
        className: 'w-full overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/80 font-mono text-xs',
        children: [
          createElement('table', {
            className: 'w-full text-left border-collapse',
            children: [
              /* Table Head */
              createElement('thead', {
                className: 'bg-slate-900/90 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800',
                children: [
                  createElement('tr', {
                    children: [
                      createElement('th', { className: 'p-3.5', children: 'Node ID' }),
                      createElement('th', { className: 'p-3.5', children: 'Node Name' }),
                      createElement('th', { className: 'p-3.5', children: 'Engine Mode' }),
                      createElement('th', { className: 'p-3.5', children: 'Throughput (ops/s)' }),
                      createElement('th', { className: 'p-3.5', children: 'Memory' }),
                      createElement('th', { className: 'p-3.5', children: 'Latency' }),
                      createElement('th', { className: 'p-3.5 text-right', children: 'Status' }),
                    ]
                  })
                ]
              }),

              /* Table Body */
              createElement('tbody', {
                className: 'divide-y divide-slate-800/60 text-slate-300',
                children: filteredNodes.map((node) =>
                  createElement('tr', {
                    key: node.id,
                    className: 'hover:bg-slate-900/50 transition',
                    children: [
                      createElement('td', { className: 'p-3.5 text-pink-400 font-semibold', children: node.id }),
                      createElement('td', { className: 'p-3.5 font-medium text-white', children: node.name }),
                      createElement('td', {
                        className: 'p-3.5',
                        children: createElement('span', {
                          className: `px-2 py-0.5 rounded text-[10px] font-semibold border ${
                            node.mode === 'Hyper'
                              ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                              : node.mode === 'Turbo'
                              ? 'bg-pink-500/20 text-pink-300 border-pink-500/40'
                              : 'bg-slate-800 text-slate-300 border-slate-700'
                          }`,
                          children: node.mode
                        })
                      }),
                      createElement('td', { className: 'p-3.5 text-emerald-400 font-bold', children: node.opsPerSec }),
                      createElement('td', { className: 'p-3.5 text-slate-400', children: node.memory }),
                      createElement('td', { className: 'p-3.5 text-slate-400', children: node.latency }),
                      createElement('td', {
                        className: 'p-3.5 text-right',
                        children: createElement('span', {
                          className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium border ${
                            node.status === 'Active'
                              ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                              : node.status === 'Optimizing'
                              ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                              : 'bg-slate-800 text-slate-400 border-slate-700'
                          }`,
                          children: [
                            createElement('span', {
                              key: 'dot',
                              className: `h-1.5 w-1.5 rounded-full ${
                                node.status === 'Active'
                                  ? 'bg-emerald-400 animate-pulse'
                                  : node.status === 'Optimizing'
                                  ? 'bg-amber-400 animate-ping'
                                  : 'bg-slate-500'
                              }`
                            }),
                            node.status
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
