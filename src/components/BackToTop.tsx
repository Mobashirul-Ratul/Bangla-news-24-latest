'use client';

export default function BackToTop() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="group flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/15 transition hover:bg-red-600 cursor-pointer"
    >
      উপরে যান
      <span className="transition-transform group-hover:-translate-y-1">↑</span>
    </button>
  );
}
