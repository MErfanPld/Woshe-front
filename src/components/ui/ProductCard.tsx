import Link from 'next/link';

function money(v: number) {
  return new Intl.NumberFormat('fa-IR').format(v).replace(/٬/g, ',');
}

export default function ProductCard({ p }: { p: any }) {
  return (
    <Link href={`/product/${p.slug}`} className="p-card reveal">
      <div className="p-media">
        <img src={p.image} alt={p.name} loading="lazy" />
      </div>
      <div className="p-info">
        <h3>{p.name}</h3>
        <span className="p-sku">SKU {p.sku}</span>
        <div className="p-price">
          <span className="p-val">{money(p.price)} <small>تومان</small></span>
          <span className="p-cta">ثبت انتخاب</span>
        </div>
      </div>
    </Link>
  );
}
