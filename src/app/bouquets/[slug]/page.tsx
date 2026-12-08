import { notFound } from 'next/navigation';
import Link from 'next/link';
import { BOUQUET_COLLECTIONS, PRODUCTS } from '@/data/data';

export default async function BouquetCollection({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const col = BOUQUET_COLLECTIONS.find((c: any) => c.slug === slug);
  if (!col) return notFound();
  const items = PRODUCTS.filter((p: any) => (p.collection || p.collections || []).includes(slug) || p.collection === slug);
  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem' }}>
      <span className="eyebrow">{col.en}</span>
      <h1>{col.fa}</h1>
      <p>{col.desc}</p>
      <div className="p-grid" style={{ marginTop: '2rem' }}>
        {items.map((p: any) => (
          <Link key={p.slug} href={`/product/${p.slug}`} className="p-card">
            <div className="p-media"><img src={p.image} alt={p.name} loading="lazy" /></div>
            <span className="p-name">{p.name}</span>
            <span className="p-meta"><span className="p-price">{new Intl.NumberFormat('fa-IR').format(p.price)} <small>تومان</small></span></span>
          </Link>
        ))}
      </div>
    </div>
  );
}
