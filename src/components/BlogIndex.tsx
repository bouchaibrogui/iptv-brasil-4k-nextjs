'use client';

import { useMemo, useState } from 'react';
import ArticleCard from '@/components/ArticleCard';
import type { Article } from '@/lib/articles';

export default function BlogIndex({ articles }: { articles: Article[] }) {
  const [q, setQ] = useState('');
  const [onlyFull, setOnlyFull] = useState(false);
  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return articles.filter((a) => {
      if (onlyFull && !a.full) return false;
      if (!needle) return true;
      return `${a.title} ${a.keyword}`.toLowerCase().includes(needle);
    });
  }, [q, onlyFull, articles]);
  return (
    <>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar guias — tente “Firestick”, “Globo”, “Brasileirão”…"
          className="w-full rounded-full border-2 border-pine/15 bg-white px-5 py-3 text-slate-900 placeholder:text-slate-500 focus:border-leaf focus:outline-none"
          aria-label="Buscar artigos"
        />
        <label className="flex shrink-0 cursor-pointer items-center gap-2 text-sm text-slate-600">
          <input type="checkbox" checked={onlyFull} onChange={(e) => setOnlyFull(e.target.checked)} />
          Somente guias completos
        </label>
      </div>
      <p className="mt-4 text-sm text-slate-500">
        {filtered.length} artigo{filtered.length === 1 ? '' : 's'} — {articles.filter((a) => a.full).length} escritos na íntegra.
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((a) => <ArticleCard key={a.slug} article={a} />)}
      </div>
      {filtered.length === 0 && <p className="py-10 text-center text-slate-500">Nenhum artigo combina com sua busca — tente outra palavra.</p>}
    </>
  );
}
