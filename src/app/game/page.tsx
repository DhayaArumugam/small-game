import RacingScene from "@/components/game/RacingScene";
import Link from "next/link";

export default function GamePage() {
  return (
    <main className="min-h-screen bg-[#080b12] px-3 py-5 text-white sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex items-center justify-between gap-3 sm:mb-6">
          <div>
            <Link href="/" className="text-sm text-slate-400 hover:text-white">← Back to home</Link>
            <h1 className="mt-1 text-2xl font-black sm:mt-2 sm:text-3xl">TEST TRACK</h1>
          </div>
          <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[10px] text-emerald-300 sm:text-xs">Prototype</span>
        </div>
        <RacingScene />
        <div className="mt-3 grid gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:mt-5 sm:grid-cols-2 sm:gap-3 sm:p-5">
          <div>
            <h2 className="font-bold">Controls</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">Keyboard: W / ↑ accelerate · S / ↓ brake · A / ← steer left · D / → steer right. Touch devices: use the on-screen controls.</p>
          </div>
          <div>
            <h2 className="font-bold">Prototype notes</h2>
            <p className="mt-2 text-sm text-slate-400">Drive a detailed 3D sports car and dodge traffic including cars, buses, and lorries. This prototype does not yet save scores or include full vehicle physics.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
