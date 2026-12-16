import { cacheLife } from 'next/cache';
import Link from 'next/link';


interface NavLinksProps {
  slug: string;
  title: string;
  scrapable: boolean;
}
const NavLinks = async () => {
  'use cache';
  cacheLife('hours');
  const res = await fetch('https://news-api-v2.vercel.app/api/categories');
  const data = await res.json();

  const filteredData = data.data.filter((e:NavLinksProps) => e.scrapable);
  return (
    <div className="flex items-center justify-center gap-5 p-5">
      <Link href="/" className="text-lg font-semibold">
        হোম
      </Link>
      {filteredData.map((links: NavLinksProps) => (
        <Link
          href={`/category/${links.slug}`}
          key={links.slug}
          className="text-lg font-semibold"
        >
          {links.title}
        </Link>
      ))}
    </div>
  );
};

export default NavLinks;