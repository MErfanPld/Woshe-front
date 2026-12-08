import { notFound } from 'next/navigation';
import Link from 'next/link';
import { CATEGORIES, PRODUCTS } from '@/data/data';

function money(v: number) {
  return new Intl.NumberFormat('fa-IR').format(v).replace(/٬/g, ',');
}

export default async function CategoryDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c: any) => c.slug === slug);
  if (!cat) {
    return (
      <section className="notfound">
        <span className="eyebrow">Collections</span>
        <h1>این کالکشن پیدا نشد</h1>
        <p>فهرست کالکشن‌های وشه را ببینید.</p>
        <Link className="c-link" href="/categories">همه کالکشن‌ها</Link>
      </section>
    );
  }
  const items = PRODUCTS.filter((p: any) => p.collections?.includes(cat.slug) || p.collections?.includes('bouquets')).slice(0, 8);
  const others = CATEGORIES.filter((c: any) => c.slug !== cat.slug).slice(0, 4);

  return (
    <>
      <section className="c-hero">
        <div className="wrap c-hero-in">
          <span className="eyebrow reveal in">{cat.en}</span>
          <h1 className="reveal in">{cat.fa}</h1>
          <span className="c-hero-latin reveal in">{cat.en}</span>
          <span className="c-rule reveal in"></span>
          <p className="c-lead reveal in">{cat.desc}</p>
        </div>
      </section>

      <section className="wrap p-listing">
        <div className="p-toolbar">
          <span className="p-count">{new Intl.NumberFormat('fa-IR').format(items.length)} محصول</span>
          <div className="p-chips">
            <Link className="p-chip is-active" href="/categories">همه کالکشن‌ها</Link>
            {others.map((c: any) => (
              <Link key={c.slug} className="p-chip" href={`/categories/${c.slug}`}>{c.fa}</Link>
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
          <p className="p-empty">محصولی در این کالکشن ثبت نشده است.</p>
        )}
      </section>
    </>
  );
}
