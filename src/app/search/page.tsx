'use client';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { PRODUCTS, CATEGORIES } from '@/data/data';
import ProductCard from '@/components/ui/ProductCard';

function Content() {
  const sp = useSearchParams();
  const q = (sp.get('q') || '').toLowerCase();
  const prods = PRODUCTS.filter((p: any) => p.name.toLowerCase().includes(q) || p.slug.includes(q));
  const cats = CATEGORIES.filter((c: any) => c.fa.toLowerCase().includes(q) || c.slug.includes(q));
  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem' }}>
      <span className="eyebrow">Search</span>
      <h1>جستجو</h1>
      <p>نتایج برای «{q}»</p>
      <h2>{cats.length} دسته‌بندی</h2>
      <div className="p-grid">
        {cats.map((c: any) => <Link key={c.slug} href={`/categories/${c.slug}`} className="p-card"><div className="p-media"><img src={c.image} alt="" loading="lazy" decoding="async" /></div><span className="p-name">{c.fa}</span></Link>)}
      </div>
      <div className="p-grid" style={{ marginTop: '1rem' }}>
        {prods.map((p: any) => <ProductCard key={p.slug} p={p} />)}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>...</div>}>
      <Content />
    </Suspense>
  );
}
