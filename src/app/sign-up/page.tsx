import Link from 'next/link';
import SignupForm from './SignupForm';


export const metadata = { title: 'সাইন আপ' };

export default function SignUpPage() {
  return (
    <main className="mx-auto my-8 grid max-w-5xl overflow-hidden rounded-3xl border border-base-300 bg-base-100 shadow-xl md:grid-cols-2">
      {/* Brand panel */}
      <section className="relative hidden flex-col justify-between overflow-hidden bg-neutral-950 p-10 text-white md:flex">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-red-600/40 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-red-500/20 blur-[100px]" />

        <Link
          href="/"
          className="relative text-3xl font-extrabold tracking-tight"
        >
          News<span className="text-red-500">Bangla 24</span>
        </Link>

        <div className="relative space-y-4">
          <h2 className="text-3xl font-bold leading-snug">
            আমাদের সাথে <br /> যুক্ত হন আজই।
          </h2>
          <p className="text-sm leading-relaxed text-white/60">
            বিনামূল্যে অ্যাকাউন্ট খুলুন এবং আপনার পছন্দের খবর এক জায়গায় পান।
          </p>
          <ul className="space-y-2 pt-2 text-sm text-white/80">
            <li>✓ সম্পূর্ণ বিনামূল্যে</li>
            <li>✓ মাত্র এক মিনিটে সেটআপ</li>
            <li>✓ পছন্দের বিভাগ ও খবর সেভ করুন</li>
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
            অ্যাকাউন্ট খুলুন ✨
          </h1>
          <p className="mb-8 mt-2 text-sm text-base-content/60">
            কয়েকটি তথ্য দিয়ে শুরু করুন
          </p>
          <SignupForm />
        </div>
      </section>
    </main>
  );
}
