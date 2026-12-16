// app/category/[categoryId]/page.tsx
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { cacheLife } from 'next/cache';
import type { News } from '@/components/MainNews';
import NewsCard from '@/components/NewsCard';

type PageProps = {
  params: Promise<{ categoryId: string }>;
};

type CategoryResponse = {
  title: string;
  data: News[];
};

// Cached per categoryId, shared between visitors
async function getCategoryNews(
  categoryId: string,
): Promise<CategoryResponse | null> {
  'use cache';
  cacheLife('hours');

  const res = await fetch(
    `https://news-api-v2.vercel.app/api/category/${encodeURIComponent(categoryId)}`,
  );
  if (!res.ok) return null;

  const json = await res.json();
  return { title: json.title, data: json.data ?? [] };
}

async function CategoryNews({ params }: PageProps) {
  const { categoryId } = await params; // runtime data, inside Suspense
  const category = await getCategoryNews(categoryId);

  if (!category) notFound();

  const { title, data: articles } = category;

  return (
    <section className="space-y-8">
      <header className="flex items-end justify-between gap-4 border-b-2 border-red-700 pb-4">
        <div>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {title}
          </h1>
        </div>
      </header>

      {articles.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 py-16 text-center text-gray-500">
          No articles in this category yet.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map(news => (
            <NewsCard key={news.id} article={news} />
          ))}
        </div>
      )}
    </section>
  );
}

function CategorySkeleton() {
  return (
    <div className="animate-pulse space-y-8">
      <div className="space-y-3 border-b border-gray-200 pb-4">
        <div className="h-3 w-20 rounded bg-gray-200" />
        <div className="h-9 w-64 rounded bg-gray-200" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <div className="aspect-video rounded-xl bg-gray-200" />
            <div className="h-4 w-3/4 rounded bg-gray-200" />
            <div className="h-4 w-1/2 rounded bg-gray-200" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CategoryNewsPage({ params }: PageProps) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Suspense fallback={<CategorySkeleton />}>
        <CategoryNews params={params} />
      </Suspense>
    </main>
  );
}
