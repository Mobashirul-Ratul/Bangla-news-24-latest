import Link from 'next/link';
import LogInForm from './LogInForm';


export const metadata = { title: 'সাইন ইন ' };

export default function LoginPage() {
  return (
    <main className="mx-auto my-8 grid max-w-5xl overflow-hidden rounded-3xl border border-base-300 bg-base-100 shadow-xl md:grid-cols-2">
      {/* Brand panel */}
      <section className="relative hidden flex-col justify-between overflow-hidden bg-neutral-950 p-10 text-white md:flex">
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-red-600/40 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-red-500/20 blur-[100px]" />

        <Link
          href="/"
          className="relative text-3xl font-extrabold tracking-tight"
        >
          News<span className="text-red-500">Bangla 24</span>
        </Link>

        <div className="relative space-y-4">
          <h2 className="text-3xl font-bold leading-snug">
            আপনার প্রিয় খবর, <br /> এখন আরও কাছে।
          </h2>
          <p className="text-sm leading-relaxed text-white/60">
            লগইন করে খবর সেভ করুন, পছন্দের বিভাগ বেছে নিন এবং সবার আগে জানুন।
          </p>
          <ul className="space-y-2 pt-2 text-sm text-white/80">
            <li>✓ পছন্দের খবর সেভ করুন</li>
            <li>✓ নিজের মতো ফিড সাজান</li>
            <li>✓ সর্বশেষ আপডেট সবার আগে</li>
          </ul>
        </div>

        <p className="relative text-xs text-white/40">
          সংবাদ সূত্র: BBC Bangla ও অন্যান্য
        </p>
      </section>

      {/* Form panel */}
      <section className="p-6 sm:p-10">
        <div className="mx-auto max-w-sm">
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            সাইন ইন করুন 👋
          </h1>
          <p className="mb-8 mt-2 text-sm text-base-content/60">
            আপনার অ্যাকাউন্টে প্রবেশ করুন
          </p>
          <LogInForm />
        </div>
      </section>
    </main>
  );
}
