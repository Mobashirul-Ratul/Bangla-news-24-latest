import Image from 'next/image';
import { News } from './MainNews';
import Link from 'next/link';

const NewsCard = ({ article }: { article: News }) => {
  const { title, description, id, imageUrl, category } = article;

  return (
    <Link
      href={`/news/${id}`}
      
      className="group card h-full overflow-hidden border border-base-200 bg-base-100 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      {/* image */}
      <figure className="relative aspect-[4/3] overflow-hidden bg-base-200">
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        )}

        {/* gradient + category badge */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        {category && (
          <span className="badge absolute left-3 top-3 border-0 bg-red-600 px-3 py-3 text-xs font-semibold text-white shadow">
            {category}
          </span>
        )}
      </figure>

      {/* content */}
      <div className="card-body gap-3 p-5">
        <h2 className="card-title line-clamp-2 text-lg font-bold leading-snug transition-colors group-hover:text-error">
          {title}
        </h2>

        {description && (
          <p className="line-clamp-3 text-sm leading-relaxed text-base-content/70">
            {description}
          </p>
        )}

        <div className="card-actions mt-auto items-center justify-between border-t border-base-200 pt-3">
          <span className="text-sm font-medium text-red-500">আরও পড়ুন</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="size-5 text-error transition-transform duration-300 group-hover:translate-x-1"
          >
            <path
              fillRule="evenodd"
              d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
};

export default NewsCard;
