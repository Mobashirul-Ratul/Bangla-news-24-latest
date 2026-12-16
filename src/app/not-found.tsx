// app/not-found.tsx
import Link from 'next/link';

export const metadata = { title: 'পৃষ্ঠা পাওয়া যায়নি' };

const categories = [
  { label: 'বাংলাদেশ', href: '/category/bangladesh' },
  { label: 'আন্তর্জাতিক', href: '/category/world' },
  { label: 'রাজনীতি', href: '/category/politics' },
  { label: 'খেলা', href: '/category/sports' },
  { label: 'প্রযুক্তি', href: '/category/technology' },
]; // use your real categoryId values

export default function NotFound() {
  return (
    <main className="relative mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center overflow-hidden px-4 py-16 text-center">
      {/* Soft red glow behind the number */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/20 blur-[90px]" />

      <p className="relative bg-gradient-to-b from-red-600 to-red-400 bg-clip-text text-8xl font-extrabold leading-none tracking-tighter text-transparent sm:text-9xl">
        404
      </p>

      <h1 className="relative mt-6 text-2xl font-extrabold tracking-tight sm:text-3xl">
        দুঃখিত, পৃষ্ঠাটি খুঁজে পাওয়া যায়নি
      </h1>
      <p className="relative mt-3 max-w-md text-sm leading-7 text-base-content/60 sm:text-base">
        আপনি যে খবর বা পৃষ্ঠাটি খুঁজছেন সেটি হয়তো সরিয়ে ফেলা হয়েছে, অথবা
        লিংকটি ভুল। নিচের লিংক থেকে অন্য খবর পড়তে পারেন।
      </p>

      <div className="relative mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-600/25 transition hover:bg-red-700 active:scale-95"
        >
          হোমপেজে যান
        </Link>
      </div>

      {/* Category links */}
      <div className="relative mt-12 w-full border-t border-base-300 pt-8">
        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-base-content/50">
          জনপ্রিয় বিভাগ
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map(c => (
            <Link
              key={c.href}
              href={c.href}
              className="rounded-full border border-base-300 px-4 py-2 text-sm text-base-content/70 transition duration-300 hover:-translate-y-0.5 hover:border-red-600 hover:bg-red-600 hover:text-white"
            >
              {c.label}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
