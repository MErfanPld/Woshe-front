import { notFound } from 'next/navigation';
import Link from 'next/link';
import { COLLECTIONS, PRODUCTS } from '@/data/data';

const KNOWN = new Set(['flower-box','birthday','wedding','ceremonies','propose','baby-shower','pots','royal','condolences','pastries','today']);

export default async function CollectionLanding({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!KNOWN.has(slug)) return notFound();
  const col = COLLECTIONS.find((c: any) => c.slug === slug);
  if (!col) return notFound();
  const filter = col.filter || {};
  let items = PRODUCTS;
  if (filter.collections?.length) items = items.filter((p: any) => filter.collections.includes(p.collection));
  if (filter.categories?.length) items = items.filter((p: any) => filter.categories.includes(p.category));
  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem' }}>
      <span className="eyebrow">{col.en}</span>
      <h1>{col.fa}</h1>
      <p>{col.desc}</p>
      <img src={col.image} alt={col.fa} style={{ width: '100%', maxWidth: 600, marginTop: '1rem' }} />
      <div className="p-grid" style={{ marginTop: '2rem' }}>
        {items.slice(0, 12).map((p: any) => (
          <Link key={p.slug} href={`/product/${p.slug}`} className="p-card">
            <div className="p-media"><img src={p.image} alt={p.name} loading="lazy" /></div>
            <span className="p-name">{p.name}</span>
            <span className="p-price">{new Intl.NumberFormat('fa-IR').format(p.price)} تومان</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
