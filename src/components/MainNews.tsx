import Image from 'next/image';
import Link from 'next/link';

export interface News {
  id: string;
  title: string;
  description: string;
  link: string;
  imageUrl: string;
  category: string;
}

const MainNews = ({ news }: { news: News[] }) => {
  if (!news?.length) return null;

  const [featured, ...others] = news;

  return (
    <section className="mt-6 grid gap-6 lg:grid-cols-5">
      {/* Featured story */}
      <Link
        href={`/news/${featured.id}`}
        className="group relative isolate flex min-h-[360px] overflow-hidden rounded-3xl bg-base-300 shadow-sm lg:col-span-3 lg:min-h-[480px]"
      >
        <Image
          src={featured.imageUrl}
          alt={featured.title}
          fill
          priority
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

        <div className="relative mt-auto flex flex-col gap-3 p-6 sm:p-8">
          <span className="w-fit rounded-full bg-red-600 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
            {featured.category}
          </span>
          <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl line-clamp-3">
            {featured.title}
          </h2>
          <p className="max-w-2xl text-sm text-white/80 sm:text-base line-clamp-2">
            {featured.description}
          </p>
          <span className="mt-1 inline-flex items-center gap-1 text-md font-semibold text-red-600">
            Read story
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        </div>
      </Link>

      {/* Top stories list */}
      <aside className="flex flex-col overflow-hidden rounded-3xl border border-base-300 bg-base-100 shadow-sm lg:col-span-2">
        <div className="flex items-center gap-2 border-b-2 border-red-700 px-5 py-4">
          <span className="h-5 w-1 rounded-full bg-red-600" />
          <h3 className="text-lg font-bold tracking-tight">Top stories</h3>
        </div>

        <ul className="flex flex-1 flex-col divide-y divide-base-300">
          {others.slice(0, 4).map(item => (
            <li key={item.id} className="flex-1">
              <Link
                href={`/news/${item.id}`}
                className="group flex h-full items-center gap-4 p-4 transition-colors hover:bg-base-200 focus-visible:bg-base-200 focus-visible:outline-none"
              >
                <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-base-300">
                  <Image
                    src={item.imageUrl}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-red-600">
                    {item.category}
                  </p>
                  <p className="font-semibold leading-snug line-clamp-2 transition-colors group-hover:text-red-600">
                    {item.title}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
};

export default MainNews;
