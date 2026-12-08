import Link from 'next/link';
import { BOUQUET_COLLECTIONS } from '@/data/data';

function collectionRow(col: any, index: number) {
  const alt = index % 2 === 1;
  return (
    <article className={`c-row ${alt ? 'c-row--alt' : ''} reveal`} key={col.slug}>
      <Link className="c-media has-img" href={`/bouquets/${col.slug}`} aria-label={col.fa}>
        <div className="c-img" style={{ backgroundImage: `url('${col.image}')` }}></div>
      </Link>
      <div className="c-copy">
        <span className="eyebrow">{col.en}</span>
        <h2><Link href={`/bouquets/${col.slug}`}>{col.fa}</Link></h2>
        <span className="c-rule"></span>
        <p>{col.desc}</p>
        <Link className="c-link" href={`/bouquets/${col.slug}`}>مشاهده کالکشن</Link>
      </div>
    </article>
  );
}

export default function BouquetsPage() {
  return (
    <>
      <section className="c-hero p-hero">
        <div className="wrap c-hero-in">
          <span className="eyebrow reveal in">The Woshe Collection</span>
          <h1 className="reveal in">دسته گل</h1>
          <span className="c-hero-latin reveal in">Bouquets</span>
          <span className="c-rule reveal in"></span>
          <p className="c-lead reveal in">
            هر دسته گل در Woshe با انتخاب گل‌های فصل، پالت رنگی و چیدمانی متناسب با سبک طراحی آماده
            می‌شود. ترکیب شاخه‌ها، متریال پوشش و جزئیات نهایی را بر اساس سبک طراحی و مناسبت انتخاب
            می‌کنیم تا ساختار طراحی در همه اجزا حفظ شود.
          </p>
        </div>
      </section>
      <div className="c-rows wrap">
        {BOUQUET_COLLECTIONS.map((col: any, i: number) => collectionRow(col, i))}
      </div>
    </>
  );
}
