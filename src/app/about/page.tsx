import Link from 'next/link';
import { BRANCHES, SITE } from '@/data/data';

export default function AboutPage() {
  return (
    <>
      <section className="c-hero">
        <div className="wrap c-hero-in">
          <span className="eyebrow reveal in">About Woshe</span>
          <h1 className="reveal in">دربارهٔ استودیو گل وشه</h1>
          <span className="c-rule reveal in"></span>
          <p className="c-lead reveal in">
            استودیو گل وشه با تمرکز بر انتخاب گل فصل، پالت رنگی و چیدمان متناسب با سبک طراحی،
            تجربه‌ای منسجم از سفارش گل را فراهم می‌کند. سه شعبه در شمال تهران با شوروم و کالکشن‌های اختصاصی فعال هستند.
          </p>
        </div>
      </section>
      <section className="wrap" style={{ paddingBottom: '8rem' }}>
        <div className="acc-section">
          <h2>شعبه‌ها</h2>
          <div className="branches" style={{ marginTop: '2rem' }}>
            {BRANCHES.map((b: any) => (
              <Link key={b.slug} href={`/branches/${b.slug}`} className="branch">
                <div className="frame" style={{ backgroundImage: `url('${b.image}')` }}></div>
                <p>{b.name}</p>
              </Link>
            ))}
          </div>
        </div>
        <div className="acc-section">
          <h2>تماس</h2>
          <p>ایمیل: <a href={`mailto:${SITE.emails[0]}`}>{SITE.emails[0]}</a></p>
          <p>تلفن: <a href={`tel:${SITE.phones[0].tel}`} dir="ltr">{SITE.phones[0].display}</a></p>
        </div>
      </section>
    </>
  );
}
