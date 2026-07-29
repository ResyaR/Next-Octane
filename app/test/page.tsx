import { OctaneTestSection } from './OctaneTestSection.tsrx';

export const metadata = {
  title: "Octane Engine Playground | Next-Octane",
  description: "Official Octane UI Engine Subtree Island Demonstration in Next.js 16 (Turbopack).",
};

export default function TestPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-start p-6 sm:p-12 relative overflow-hidden font-sans">
      {/* Background Mesh Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-6xl w-full flex flex-col gap-10 z-10">
        {/* Header Section */}
        <div className="flex flex-col gap-3 border-b border-slate-800 pb-8">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-mono font-semibold">
              Official Octane UI Engine
            </span>
            <span className="text-xs font-mono text-slate-400">
              Next.js 16.2 (Turbopack)
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Octane Engine Playground (<code className="text-pink-400 text-2xl sm:text-4xl">.tsrx</code>)
          </h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            Semua komponen UI di rute pengujian ini menggunakan berkas <code className="text-pink-400 font-mono">.tsrx</code> murni yang dikompilasi secara otomatis oleh <code className="text-slate-200 font-mono">@octanejs/rspack-plugin/loader</code>.
          </p>
        </div>

        {/* Octane Subtree Section */}
        <OctaneTestSection />
      </div>
    </main>
  );
}
