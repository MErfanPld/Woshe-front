import { notFound } from 'next/navigation';
import { CATEGORIES, PRODUCTS } from '@/data/data';

export default async function CategoryDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c: any) => c.slug === slug);
  if (!cat) return notFound();
  const items = PRODUCTS.filter((p: any) => p.collection === cat.slug || p.category === cat.slug);
  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem' }}>
      <span className="eyebrow">{cat.en}</span>
      <h1>{cat.fa}</h1>
      <p>{cat.desc}</p>
      <div className="p-grid" style={{ marginTop: '2rem' }}>
        {items.map((p: any) => (
          <a key={p.slug} href={`/product/${p.slug}`} className="p-card">
            <div className="p-media"><img src={p.image} alt={p.name} loading="lazy" /></div>
            <span className="p-name">{p.name}</span>
            <span className="p-meta"><span className="p-price">{new Intl.NumberFormat('fa-IR').format(p.price)} <small>تومان</small></span></span>
          </a>
        ))}
      </div>
    </div>
  );
}
