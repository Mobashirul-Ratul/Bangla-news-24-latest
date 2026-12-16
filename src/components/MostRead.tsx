import Link from "next/link";
import { News } from "./MainNews";


const MostRead = async () => {
  'use cache'
  const res = await fetch('https://news-api-v2.vercel.app/api/news/most-read');
  const data = await res.json();

  const MostReadData:News[] = data.data;

  
  return (
    <section className="mt-5 rounded-2xl border border-base-200 bg-base-100 p-5 shadow-sm lg:sticky lg:top-4">
      <header className="mb-4 border-b-2 border-red-700 pb-2">
        <h2 className="text-xl font-bold text-gray-900">সর্বাধিক পঠিত</h2>
      </header>

      <ol className="divide-y divide-base-200">
        {MostReadData.map((read, i) => (
          <li key={read.id}>
            <Link
              href={`/news/${read.id}`}
           
              className="group flex items-start gap-4 py-3"
            >
              <span
                className={`w-8 shrink-0 text-center text-3xl font-extrabold leading-none transition-colors group-hover:text-red-700 ${
                  i < 3 ? 'text-red-700' : 'text-gray-300'
                }`}
              >
                {(i + 1).toLocaleString('bn-BD')}
              </span>

              <span className="line-clamp-3 font-medium leading-snug text-gray-900 transition-colors group-hover:text-red-700">
                {read.title}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default MostRead;