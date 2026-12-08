import Link from 'next/link';
import { CATEGORIES } from '@/data/data';

export default function CategoriesPage() {
  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem' }}>
      <span className="eyebrow">Categories</span>
      <h1>دسته‌بندی‌ها</h1>
      <div className="p-grid" style={{ marginTop: '2rem' }}>
        {CATEGORIES.map((c: any) => (
          <Link key={c.slug} href={`/categories/${c.slug}`} className="p-card">
            <div className="p-media"><img src={c.image} alt={c.fa} loading="lazy" /></div>
            <span className="p-name">{c.fa}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
