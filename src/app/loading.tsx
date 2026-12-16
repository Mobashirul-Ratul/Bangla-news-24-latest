// app/loading.tsx
export default function Loading() {
  return (
    <main
      role="status"
      aria-live="polite"
      className="relative flex min-h-[70vh] flex-col items-center justify-center gap-6 overflow-hidden px-4"
    >
      {/* Soft red glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/15 blur-[90px]" />

      {/* Spinner */}
      <div className="relative grid h-24 w-24 place-items-center">
        <span className="absolute inset-0 rounded-full border-4 border-red-600/15" />
        <span className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-red-600" />
        <span className="animate-pulse text-3xl font-extrabold tracking-tighter text-red-600">
          N
        </span>
      </div>

      {/* Text */}
      <div className="relative text-center">
        <p className="text-lg font-bold tracking-tight">
          News<span className="text-red-600">Bangla 24</span>
        </p>
        <p className="mt-1 flex items-center justify-center gap-1 text-sm text-base-content/60">
          খবর লোড হচ্ছে
          <span className="flex gap-0.5">
            <span className="h-1 w-1 animate-bounce rounded-full bg-red-600 [animation-delay:-0.3s]" />
            <span className="h-1 w-1 animate-bounce rounded-full bg-red-600 [animation-delay:-0.15s]" />
            <span className="h-1 w-1 animate-bounce rounded-full bg-red-600" />
          </span>
        </p>
      </div>

      <span className="sr-only">লোড হচ্ছে, অনুগ্রহ করে অপেক্ষা করুন</span>
    </main>
  );
}
