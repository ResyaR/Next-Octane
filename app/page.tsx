import { CounterDisplay } from "./components/CounterDisplay";
import { CounterButton } from "./components/CounterButton";

export default function Home() {
  return (
    <div className="min-h-screen elysia-bg-grid text-slate-100 font-sans selection:bg-pink-500/20 selection:text-pink-200 antialiased relative overflow-hidden flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-transparent backdrop-blur-sm transition-all">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-pink-500 shadow-sm shadow-pink-500/80 animate-pulse" />
              <span className="font-mono text-base font-bold tracking-tight text-white">
                next-octane
              </span>
            </div>
            <span className="hidden sm:inline-block rounded-full bg-slate-900/40 border border-white/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-400">
              Signals Engine
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
            <span className="flex items-center gap-1.5 rounded-full bg-pink-950/40 px-3 py-1 text-[11px] font-medium text-pink-300 border border-pink-700/30 shadow-sm shadow-pink-500/10 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-pink-400 animate-pulse" />
              <span>Engine Online</span>
            </span>
          </div>
        </div>
      </header>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-pink-500/15 via-purple-500/10 to-transparent blur-[160px] pointer-events-none -z-10" />

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 w-full flex flex-col gap-10 items-center my-auto">
        <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          <CounterDisplay />
          <CounterButton />
        </section>

        <footer className="border-t border-slate-800/80 pt-6 w-full text-center text-xs text-slate-500 font-mono flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>next-octane Architecture &bull; Next.js 16 (Turbopack)</span>
          <span className="text-pink-400/80 text-[11px]">Tactile Keyboard Navigation Active</span>
        </footer>
      </main>
    </div>
  );
}
