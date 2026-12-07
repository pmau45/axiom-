import Link from 'next/link';
import Image from 'next/image';
import type { ArticleMetadata } from '../utils/article-types';

interface BlogCardProps {
  article: ArticleMetadata;
}

export default function BlogCard({ article }: BlogCardProps) {
  return (
    <article className="group surface h-full overflow-hidden border border-brand-line bg-brand-dark hover:border-brand-orange">
      <Link href={`/blog/${article.slug}`} className="flex h-full flex-col">
        <div className="relative h-56 overflow-hidden bg-brand-black">
          <Image
            src={article.heroImage}
            alt={article.heroImageAlt}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-80" />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <span className="mb-3 text-xs font-oswald uppercase tracking-widest text-brand-orange">
            {article.category}
          </span>
          <h3 className="mb-3 font-oswald text-xl font-bold uppercase tracking-tight text-white leading-snug transition-colors duration-300 line-clamp-2 group-hover:text-brand-orange md:text-2xl">
            {article.title}
          </h3>
          <p className="mb-4 line-clamp-2 flex-1 text-sm leading-relaxed text-brand-text md:text-base">
            {article.excerpt}
          </p>
          <div className="flex items-center justify-between border-t border-brand-line pt-4 text-xs text-brand-olive">
            <span>{article.readTime} min read</span>
            <span>{new Date(article.date).toLocaleDateString()}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
