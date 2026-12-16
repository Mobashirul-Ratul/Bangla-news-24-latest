import MainNews, { News } from "@/components/MainNews";

import MostRead from "@/components/MostRead";
import NewsCard from "@/components/NewsCard";
import { cacheLife } from "next/cache";

   




interface OthersNews{
  title: string;
  curationId: string;
  articles: News[];
}
export default async function Home() {
  'use cache';
  cacheLife('hours');
  const res = await fetch('https://news-api-v2.vercel.app/api/news/sections');
  const news = await res.json();
  const sections = news.data;
  const mainNews = sections[0].articles;
  const otherSection: OthersNews[] = sections.slice(1);
  
  return (
    <div>
      

      <div className="grid grid-cols-3 gap-4 max-w-7xl mx-auto">
        {/* news section */}
        <div className="col-span-2 ">
          <MainNews news={mainNews} />
          {otherSection.map(os => (
            <div key={os.curationId}>
              <h1 className="font-bold text-xl mt-5">{os.title}</h1>

              <div className="grid grid-cols-3 gap-3">
                {os.articles.map(osAr => (
                  <NewsCard key={osAr.id} article={osAr} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* most read section */}
        <div className=" col-span-1 ">
          <MostRead  />
        
        </div>
      </div>
    </div>
  );
}
