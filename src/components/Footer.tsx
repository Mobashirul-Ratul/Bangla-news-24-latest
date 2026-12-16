import Link from 'next/link';
import { cacheLife } from 'next/cache';
import Newsletter from './Nesletter';
import BackToTop from './BackToTop';


async function getCurrentYear() {
  'use cache';
  cacheLife('max');
  return new Date().getFullYear();
}

const categories = [
  { label: 'বাংলাদেশ', href: '/category/bangladesh' },
  { label: 'আন্তর্জাতিক', href: '/category/world' },
  { label: 'রাজনীতি', href: '/category/politics' },
  { label: 'খেলা', href: '/category/sports' },
  { label: 'প্রযুক্তি', href: '/category/technology' },
  { label: 'বিনোদন', href: '/category/entertainment' },
]; // use your real categoryId values

const links = [
  { label: 'আমাদের সম্পর্কে', href: '/about' },
  { label: 'যোগাযোগ', href: '/contact' },
  { label: 'গোপনীয়তা নীতি', href: '/privacy' },
  { label: 'শর্তাবলি', href: '/terms' },
];

const socials = [
  {
    label: 'Facebook',
    href: 'https://facebook.com',
    path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
  {
    label: 'X',
    href: 'https://x.com',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
];

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="relative mt-24 overflow-hidden bg-neutral-950 text-neutral-300">
      {/* Glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-red-600/25 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 pt-16">
        {/* Newsletter */}
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-8 backdrop-blur md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              সবার আগে খবর পান
            </h2>
            <p className="mt-2 text-sm text-white/60">
              প্রতিদিনের গুরুত্বপূর্ণ খবর সরাসরি আপনার ইনবক্সে।
            </p>
          </div>
          <Newsletter />
        </div>

        {/* Main grid */}
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="space-y-5 lg:col-span-2">
            <Link
              href="/"
              className="text-3xl font-extrabold tracking-tight text-red-600"
            >
              News Bangla 24
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-white/60">
              দেশ-বিদেশের সর্বশেষ খবর, বিশ্লেষণ ও প্রতিবেদন — সহজ ভাষায়, এক
              জায়গায়।
            </p>

            <div className="flex gap-3">
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:bg-red-600 hover:ring-red-500"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4.5 w-4.5 fill-current"
                    width="18"
                    height="18"
                  >
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Categories as pills */}
          <nav aria-label="Categories" className="lg:col-span-2">
            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-white">
              বিভাগ
            </h3>
            <div className="flex flex-wrap gap-2">
              {categories.map(c => (
                <Link
                  key={c.href}
                  href={c.href}
                  className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 transition duration-300 hover:-translate-y-0.5 hover:border-red-500 hover:bg-red-600 hover:text-white"
                >
                  {c.label}
                </Link>
              ))}
            </div>
          </nav>

          {/* Links */}
          <nav aria-label="Company">
            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-white">
              লিংক
            </h3>
            <ul className="space-y-3 text-sm">
              {links.map(l => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group inline-flex items-center gap-1 text-white/60 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-red-500 transition-all duration-300 group-hover:w-3" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row">
          <p>
            © {year.toLocaleString('bn-BD', { useGrouping: false })} NewsSite।
            সর্বস্বত্ব সংরক্ষিত।
          </p>
          <p>সংবাদ সূত্র: BBC Bangla ও অন্যান্য</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
