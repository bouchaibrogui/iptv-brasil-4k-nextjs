import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/lib/articles';

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:border-leaf/60">
      <Link href={`/blog/${article.slug}`} className="block overflow-hidden" aria-label={article.title}>
        <Image src={article.image} alt={article.title} width={640} height={360} loading="lazy" className="h-44 w-full object-cover transition hover:scale-105" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col p-5">
        <p className="text-xs font-black uppercase tracking-wider text-leaf">{article.keyword || 'IPTV'}</p>
        <h3 className="mt-1 font-display text-2xl font-bold leading-snug text-pine-deep">
          <Link href={`/blog/${article.slug}`} className="hover:text-leaf">{article.title}</Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-slate-500">{article.metaDescription}</p>
        <Link href={`/blog/${article.slug}`} className="mt-3 inline-block text-sm font-bold text-leaf">
          Ler o guia →
        </Link>
      </div>
    </article>
  );
}
