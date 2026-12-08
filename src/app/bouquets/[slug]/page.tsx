import { notFound } from 'next/navigation';
import Link from 'next/link';
import { BOUQUET_COLLECTIONS, PRODUCTS } from '@/data/data';

function money(v: number) {
  return new Intl.NumberFormat('fa-IR').format(v).replace(/٬/g, ',');
}

export default async function BouquetCollection({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const col = BOUQUET_COLLECTIONS.find((c: any) => c.slug === slug);
  if (!col) {
    return (
      <section className="notfound">
        <span className="eyebrow">Bouquets</span>
        <h1>این کالکشن پیدا نشد</h1>
        <p>کالکشن‌های دسته گل وشه را ببینید.</p>
        <Link className="c-link" href="/bouquets">همه دسته گل‌ها</Link>
      </section>
    );
  }
  const items = PRODUCTS.filter((p: any) => p.collections?.includes(col.slug));

  return (
    <>
      <section className="c-hero p-hero">
        <div className="wrap c-hero-in">
          <span className="eyebrow reveal in">{col.en}</span>
          <h1 className="reveal in">{col.fa}</h1>
          <span className="c-hero-latin reveal in">{col.en}</span>
          <span className="c-rule reveal in"></span>
          <p className="c-lead reveal in">{col.desc}</p>
        </div>
      </section>

      <section className="wrap p-listing">
        <div className="p-toolbar">
          <span className="p-count">{new Intl.NumberFormat('fa-IR').format(items.length)} محصول</span>
          <div className="p-chips">
            <Link className="p-chip" href="/bouquets">همه دسته گل‌ها</Link>
            {BOUQUET_COLLECTIONS.map((c: any) => (
              <Link key={c.slug} className={`p-chip ${c.slug === col.slug ? 'is-active' : ''}`} href={`/bouquets/${c.slug}`}>{c.fa}</Link>
            ))}
          </div>
        </div>
        {items.length ? (
          <div className="p-grid">
            {items.map((p: any) => (
              <Link key={p.slug} href={`/product/${p.slug}`} className="p-card reveal">
                <div className="p-media"><img src={p.image} alt={p.name} loading="lazy" /></div>
                <span className="p-name">{p.name}</span>
                <span className="p-meta">
                  <span className="p-price">{money(p.price)} <small>تومان</small></span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="p-empty">محصولی در این کالکشن موجود نیست.</p>
        )}
      </section>
    </>
  );
}
