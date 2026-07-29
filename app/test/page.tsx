import { OctaneTestSection } from './OctaneTestSection';

export const metadata = {
  title: 'Octane Playground & Test Suite | next-octane',
  description: 'Pengujian performa & arsitektur resmi Octane UI Engine di Next.js 16',
};

export default function TestPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Mesh Gradient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl w-full flex flex-col gap-8 z-10">
        {/* Header */}
        <div className="flex flex-col items-start gap-2 border-b border-slate-800/80 pb-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-pink-500/10 px-3 py-1 text-xs font-mono font-medium text-pink-400 border border-pink-500/20">
            <span className="h-2 w-2 rounded-full bg-pink-400 animate-pulse" />
            <span>Octane UI Engine v0.1.18 Test Suite</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Octane Engine Playground (/test)
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl">
            Pengujian antarmuka pulau (*Octane Islands*) yang di-host di atas <code className="text-pink-300 font-mono bg-slate-900 px-1.5 py-0.5 rounded">&lt;OctaneCompat&gt;</code> di dalam Next.js 16 App Router.
          </p>
        </div>

        {/* Interactive Octane Test Island Section */}
        <OctaneTestSection />
      </div>
    </main>
  );
}
