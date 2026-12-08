import { notFound } from 'next/navigation';
import Link from 'next/link';
import { COLLECTIONS, PRODUCTS } from '@/data/data';

const KNOWN = new Set(['flower-box','birthday','wedding','ceremonies','propose','baby-shower','pots','royal','condolences','pastries','today']);

function money(v: number) {
  return new Intl.NumberFormat('fa-IR').format(v).replace(/٬/g, ',');
}

function filterProducts(col: any) {
  if (!col?.filter) return PRODUCTS;
  const { collections = [], categories = [] } = col.filter;
  if (!collections.length && !categories.length) return PRODUCTS;
  const filtered = PRODUCTS.filter((p: any) => {
    if (collections.length && collections.some((c: string) => p.collections?.includes(c))) return true;
    if (categories.length && categories.some((c: string) => p.collections?.includes(c))) return true;
    return false;
  });
  return filtered.length ? filtered : PRODUCTS;
}

export default async function CollectionLanding({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!KNOWN.has(slug)) return notFound();
  const col = COLLECTIONS.find((c: any) => c.slug === slug);
  if (!col) return notFound();
  const items = filterProducts(col);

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
