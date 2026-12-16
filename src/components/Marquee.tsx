import { cacheLife } from 'next/cache';
import Link from 'next/link';
import MarqueeText from 'react-marquee-text';
import 'react-marquee-text/dist/styles.css';




interface Headline {
  category: string;
  description: string;
  id: string;
  imageAlt: string;
  imageUrl: string;
  title: string;
  link: string;
}
const Marquee = async () => {
  'use cache';
  cacheLife('minutes');
  const res = await fetch('https://news-api-v2.vercel.app/api/news?limit=10');
  const data = await res.json();
  const headlines: Headline[] = data.data;
;
  return (
    <div className="bg-red-700 text-white">
      <div className="flex items-center justify-center max-w-7xl mx-auto">
        <div className="font-bold bg-red-800 py-2 px-4">সর্বশেষ</div>
        <MarqueeText direction="right" duration={10} pauseOnHover={true}>
          {headlines.map((headline: Headline) => (
            <Link href={`/news/${headline.id}`} key={headline.id} className='hover:underline'>
              <span className="mx-5">•</span>
              <span>{headline.title}</span>
            </Link>
          ))}
        </MarqueeText>
      </div>
    </div>
  );
};

export default Marquee;
