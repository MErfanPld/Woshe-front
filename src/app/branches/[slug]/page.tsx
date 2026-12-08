import { notFound } from 'next/navigation';
import Link from 'next/link';
import { BRANCHES } from '@/data/data';

export default async function BranchDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const branch = BRANCHES.find((b: any) => b.slug === slug);
  if (!branch) {
    return (
      <section className="notfound">
        <span className="eyebrow">Gallery</span>
        <h1>این شعبه پیدا نشد</h1>
        <p>فهرست شعبه‌های وشه را ببینید و شعبه موردنظر را انتخاب کنید.</p>
        <Link className="c-link" href="/branches">فهرست شعب</Link>
      </section>
    );
  }
  const { lat, lng } = branch.coords;

  const routes = (
    <>
      <a className="ct-map" href={`http://maps.google.com/maps?daddr=${lat},${lng}`} target="_blank" rel="noopener"><span className="ct-pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21.2s-6.2-5.6-6.2-11a6.2 6.2 0 0 1 12.4 0c0 5.4-6.2 11-6.2 11z"/><circle cx="12" cy="10.2" r="2.2"/></svg></span><span className="ct-map-t">گوگل‌مپ</span></a>
      <a className="ct-map" href={`https://waze.com/ul?ll=${lat},${lng}&navigate=yes`} target="_blank" rel="noopener"><span className="ct-pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21.2s-6.2-5.6-6.2-11a6.2 6.2 0 0 1 12.4 0c0 5.4-6.2 11-6.2 11z"/><circle cx="12" cy="10.2" r="2.2"/></svg></span><span className="ct-map-t">ویز</span></a>
      <a className="ct-map" href={`https://balad.ir/directions/driving?destination=${lng},${lat}`} target="_blank" rel="noopener"><span className="ct-pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21.2s-6.2-5.6-6.2-11a6.2 6.2 0 0 1 12.4 0c0 5.4-6.2 11-6.2 11z"/><circle cx="12" cy="10.2" r="2.2"/></svg></span><span className="ct-map-t">بلد</span></a>
      <a className="ct-map" href={`https://neshan.org/maps/routing/car/destination/${lat},${lng}`} target="_blank" rel="noopener"><span className="ct-pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21.2s-6.2-5.6-6.2-11a6.2 6.2 0 0 1 12.4 0c0 5.4-6.2 11-6.2 11z"/><circle cx="12" cy="10.2" r="2.2"/></svg></span><span className="ct-map-t">نشان</span></a>
    </>
  );

  return (
    <>
      <section className="c-hero">
        <div className="wrap c-hero-in">
          <span className="eyebrow reveal in">Woshe Galleries</span>
          <h1 className="reveal in">{branch.h1}</h1>
          <span className="c-hero-latin reveal in">{branch.latin}</span>
          <span className="c-rule reveal in"></span>
        </div>
      </section>

      <section className="wrap fr-intro">
        <p className="c-lead reveal">{branch.intro}</p>
      </section>

      <section className="wrap fr-visit">
        <div className="fr-info reveal">
          <span className="eyebrow">Visit The Gallery</span>
          <h2>بازدید از شعبه</h2>
          <ul className="ct-lines fr-lines">
            <li><span>آدرس دقیق :</span><b>{branch.address}</b></li>
            <li><span>ساعات کاری :</span><b>{branch.hours}</b></li>
            <li><span>دسترسی ویژه :</span><b>{branch.feature}</b></li>
          </ul>
          <span className="fr-route-h">مسیریابی با</span>
          <div className="fr-route">{routes}</div>
        </div>
        <div className="fr-map reveal">
          <div className="fr-ph fr-ph--map">
            <iframe title={`نقشه ${branch.name}`} src={`https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.006}%2C${lat - 0.004}%2C${lng + 0.006}%2C${lat + 0.004}&layer=mapnik&marker=${lat}%2C${lng}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
      </section>

      <section className="wrap fr-gallery">
        <div className="fr-ph fr-ph--tall fr-img reveal" style={{ backgroundImage: `url('${branch.gallery[0]}')` }} role="img" aria-label="ویترین شعبه"></div>
        <div className="fr-ph fr-ph--side fr-img reveal" style={{ backgroundImage: `url('${branch.gallery[1]}')` }} role="img" aria-label="فضای داخلی شعبه"></div>
      </section>

      <section className="c-journal">
        <div className="wrap">
          <div className="j-head reveal">
            <span className="eyebrow">The {branch.short} Gallery</span>
            <h2 className="j-head-title">درباره‌ی {branch.name}</h2>
          </div>
          <div className="j-layout">
            <nav className="j-index" aria-label="فهرست">
              {branch.journal.map((section: any, i: number) => (
                <a key={i} href={`#j${i + 1}`}><i>{String(i + 1).padStart(2, '0')}</i>{section.title.split('|')[0].trim()}</a>
              ))}
            </nav>
            <div className="j-body">
              {branch.journal.map((section: any, i: number) => (
                <article className="j-ch reveal" id={`j${i + 1}`} key={i}>
                  <span className="j-no">{String(i + 1).padStart(2, '0')}</span>
                  <h2>{section.title}</h2>
                  <p>{section.body}</p>
                  {section.care && (
                    <ul className="j-care">
                      {section.care.map((item: string, idx: number) => (
                        <li key={idx}><i>{['I', 'II', 'III', 'IV'][idx] || idx + 1}</i><span>{item}</span></li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
