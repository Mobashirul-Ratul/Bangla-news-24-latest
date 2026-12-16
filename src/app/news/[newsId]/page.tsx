// app/news/[newsId]/page.tsx
import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cacheLife } from 'next/cache';
import BackButton from '@/components/BackBtn';

/* ---------- Types ---------- */
type BodyBlock =
  | { type: 'text'; text: string }
  | {
      type: 'image';
      url: string;
      width: number;
      height: number;
      caption: string | null;
    };

type Article = {
  id: string;
  title: string;
  imageUrl: string;
  source: string;
  sourceUrl: string;
  firstPublished: string;
  lastPublished: string;
  wordCount: number;
  tags: string[];
  topics: { id: string; name: string }[];
  byline?: { name?: string; title?: string }[]; // adjust to your real shape
  body: BodyBlock[];
};

type PageProps = { params: Promise<{ newsId: string }> };

/* ---------- Data (cached per article) ---------- */
async function getArticle(newsId: string): Promise<Article | null> {
  'use cache';
  cacheLife('hours');

  const res = await fetch(
    `https://news-api-v2.vercel.app/api/article/${encodeURIComponent(newsId)}`,
  );
  if (!res.ok) return null;

  const json = await res.json();
  return json.data ?? null;
}

/* ---------- Helpers ---------- */
const dateFormatter = new Intl.DateTimeFormat('bn-BD', {
  dateStyle: 'long',
  timeStyle: 'short',
  timeZone: 'Asia/Dhaka',
});

const isPromo = (text: string) =>
  text.includes('অ্যাপ ডাউনলোড করতে এখানে ক্লিক করুন');

type RenderBlock =
  | { kind: 'p'; text: string; lead: boolean }
  | {
      kind: 'img';
      url: string;
      width: number;
      height: number;
      caption: string | null;
    };

// Skips the first image (it's the hero), drops app-download promos,
// splits text on line breaks, and marks the first paragraph as the lead.
function toRenderBlocks(body: BodyBlock[]): RenderBlock[] {
  const blocks: RenderBlock[] = [];
  let seenFirstImage = false;
  let leadUsed = false;

  for (const block of body) {
    if (block.type === 'image') {
      if (!seenFirstImage) {
        seenFirstImage = true;
        continue;
      }
      blocks.push({ kind: 'img', ...block });
      continue;
    }
    if (isPromo(block.text)) continue;

    for (const line of block.text.split('\n')) {
      const text = line.trim();
      if (!text) continue;
      blocks.push({ kind: 'p', text, lead: !leadUsed });
      leadUsed = true;
    }
  }
  return blocks;
}

/* ---------- Article ---------- */
async function NewsDetail({ params }: PageProps) {
  const { newsId } = await params; // runtime data, inside Suspense
  const article = await getArticle(newsId);

  
  
  if (!article) notFound();

  const readingMinutes = Math.max(1, Math.ceil(article.wordCount / 200));
  const blocks = toRenderBlocks(article.body);
  const author = article.byline?.find(b => b.name)?.name;

  return (
    <article className="pb-20">
      {/* Header */}
      <header className="mx-auto max-w-3xl px-4 pt-8 sm:pt-12">
        <nav className="mb-6 flex items-center gap-2 text-sm text-base-content/60">
          <Link href="/" className="transition-colors hover:text-red-600">
            হোম
          </Link>
          <span aria-hidden>/</span>
          <span className="truncate">{article.topics[0]?.name ?? 'সংবাদ'}</span>
        </nav>

        <div className="mb-4 flex flex-wrap gap-2">
          {article.topics.map(t => (
            <span
              key={t.id}
              className="rounded-full bg-red-600/10 px-3 py-1 text-xs font-semibold text-red-600"
            >
              {t.name}
            </span>
          ))}
        </div>

        <h1 className="text-3xl font-extrabold leading-[1.25] tracking-tight sm:text-4xl lg:text-5xl">
          {article.title}
        </h1>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-base-300 py-4 text-sm text-base-content/70">
          <span className="font-semibold text-base-content">
            {author ?? article.source}
          </span>
          <span
            aria-hidden
            className="h-1 w-1 rounded-full bg-base-content/30"
          />
          <time dateTime={article.firstPublished}>
            {dateFormatter.format(new Date(article.firstPublished))}
          </time>
          <span
            aria-hidden
            className="h-1 w-1 rounded-full bg-base-content/30"
          />
          <span>{readingMinutes.toLocaleString('bn-BD')} মিনিটের পাঠ</span>
        </div>
      </header>

      {/* Hero image */}
      <figure className="mx-auto mt-8 max-w-3xl px-4">
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-base-300 shadow-md">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            priority
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>
      </figure>

      {/* Body */}
      <div className="mx-auto mt-10 max-w-3xl space-y-6 px-4">
        {blocks.map((block, i) =>
          block.kind === 'p' ? (
            <p
              key={i}
              className={
                block.lead
                  ? 'text-xl font-medium leading-[1.9] text-base-content sm:text-2xl sm:leading-[1.8]'
                  : 'text-lg leading-[2] text-base-content/85'
              }
            >
              {block.text}
            </p>
          ) : (
            <figure key={i} className="!my-8">
              <Image
                src={block.url}
                alt={block.caption ?? ''}
                width={block.width}
                height={block.height}
                sizes="(min-width: 768px) 768px, 100vw"
                className="h-auto w-full rounded-xl"
              />
              {block.caption && (
                <figcaption className="mt-3 border-l-2 border-red-600 pl-3 text-sm text-base-content/60">
                  {block.caption}
                </figcaption>
              )}
            </figure>
          ),
        )}
      </div>

      {/* Footer */}
      <footer className="mx-auto mt-14 max-w-3xl space-y-8 px-4">
        {article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {article.tags.map(tag => (
              <span
                key={tag}
                className="rounded-lg border border-base-300 px-3 py-1.5 text-sm text-base-content/70"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-4 rounded-2xl border border-base-300 bg-base-200/60 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm">
            <p className="text-base-content/60">সূত্র</p>
            <p className="font-semibold">{article.source}</p>
          </div>
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            মূল প্রতিবেদন পড়ুন <span aria-hidden>↗</span>
          </a>
        </div>

        
        <BackButton />
        
      </footer>
    </article>
  );
}

/* ---------- Skeleton ---------- */
function ArticleSkeleton() {
  return (
    <div className="animate-pulse pb-20">
      <div className="mx-auto max-w-3xl space-y-4 px-4 pt-12">
        <div className="h-5 w-32 rounded-full bg-base-300" />
        <div className="h-10 w-full rounded bg-base-300" />
        <div className="h-10 w-3/4 rounded bg-base-300" />
        <div className="h-5 w-1/2 rounded bg-base-300" />
      </div>
      <div className="mx-auto mt-8 aspect-video max-w-3xl rounded-2xl bg-base-300" />
      <div className="mx-auto mt-10 max-w-3xl space-y-4 px-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-4 rounded bg-base-300" />
        ))}
      </div>
    </div>
  );
}

/* ---------- Page ---------- */
export default function NewsDetailPage({ params }: PageProps) {
  return (
    <main>
      <Suspense fallback={<ArticleSkeleton />}>
        <NewsDetail params={params} />
      </Suspense>
    </main>
  );
}
