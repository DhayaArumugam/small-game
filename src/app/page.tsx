import Link from "next/link";

export default function HomePage() {
  return (
    <main className="relative flex min-h-screen items-center overflow-hidden px-5 py-14 sm:px-8 sm:py-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(239,68,68,0.22),transparent_45%)]" />
      <div className="relative mx-auto w-full max-w-6xl">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-red-400 sm:mb-5 sm:text-sm sm:tracking-[0.35em]">SpeedX / Racing series</p>
        <h1 className="max-w-3xl text-5xl font-black leading-[1.05] sm:text-7xl">
          OWN THE <span className="text-red-500">ROAD.</span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-slate-400 sm:mt-6 sm:text-lg sm:leading-8">
          A browser-based 3D racing prototype. Jump into the test track and try the first driving controls.
        </p>
        <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap sm:mt-9 sm:gap-4">
          <Link href="/game" className="rounded-xl bg-red-500 px-6 py-4 text-center font-bold text-white transition hover:bg-red-400 sm:px-7">
            Start racing →
          </Link>
          <Link href="/game" className="rounded-xl border border-white/10 px-6 py-4 text-center text-sm text-slate-300 transition hover:border-red-400/50 hover:bg-white/5 hover:text-white">
            Single player · Prototype
          </Link>
        </div>
        <div className="mt-14 grid max-w-2xl grid-cols-3 gap-3 border-t border-white/10 pt-6 sm:mt-20 sm:gap-4 sm:pt-7">
          <div><p className="text-2xl font-black">3D</p><p className="mt-1 text-xs text-slate-500">Web graphics</p></div>
          <div><p className="text-2xl font-black">WASD</p><p className="mt-1 text-xs text-slate-500">Keyboard controls</p></div>
          <div><p className="text-2xl font-black">01</p><p className="mt-1 text-xs text-slate-500">Test track</p></div>
        </div>
      </div>
    </main>
  );
}
