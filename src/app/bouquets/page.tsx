import Link from 'next/link';
import { BOUQUET_COLLECTIONS } from '@/data/data';

export default function BouquetsPage() {
  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem' }}>
      <span className="eyebrow">The Woshe Collection</span>
      <h1>دسته گل</h1>
      <div className="p-grid" style={{ marginTop: '2rem' }}>
        {BOUQUET_COLLECTIONS.map((c: any) => (
          <Link key={c.slug} href={`/bouquets/${c.slug}`} className="p-card">
            <div className="p-media"><img src={c.image} alt={c.fa} loading="lazy" /></div>
            <span className="p-name">{c.fa}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
