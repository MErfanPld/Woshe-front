import Link from 'next/link';
import { BRANCHES, FOOTER_GROUPS, SITE } from '@/data/data';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Link className="wordmark" href="/">WOSHE</Link>
        <div className="foot-grid">
          <div className="fcol fcontact">
            <h2>تماس با استور وشه</h2>
            <dl>
              {BRANCHES.map((b: any) => (
                <div className="frow" key={b.slug}>
                  <dt>استور {b.short} :</dt>
                  <dd>{b.address}</dd>
                </div>
              ))}
              {SITE.phones.map((p: any) => (
                <div className="frow" key={p.tel}>
                  <dt>{p.label} :</dt>
                  <dd><a href={`tel:${p.tel}`} dir="ltr">{p.display}</a></dd>
                </div>
              ))}
              <div className="frow">
                <dt>ایمیل :</dt>
                <dd><a href={`mailto:${SITE.emails[0]}`} dir="ltr">{SITE.emails[0]}</a></dd>
              </div>
              <div className="frow">
                <dt>سفارش از خارج از کشور :</dt>
                <dd><a href={SITE.whatsapp} target="_blank" rel="noopener" dir="ltr">WhatsApp</a></dd>
              </div>
            </dl>
          </div>
          {FOOTER_GROUPS.map((group: any) => (
            <div className="fcol foot-col" key={group.title}>
              <h2>{group.title}</h2>
              {group.links.map((l: any, i: number) => (
                <Link href={l.href} key={`${l.label}-${i}`}>{l.label}</Link>
              ))}
            </div>
          ))}
          <div className="fcol fbadge">
            <h2>نماد اعتماد</h2>
            <p style={{ fontSize: '.74rem', lineHeight: 2 }}>استودیو گل وشه دارای نماد اعتماد الکترونیکی است.</p>
          </div>
        </div>
        <hr className="hairline" />
        <div className="foot-bottom">
          <span>تمامی حقوق سایت متعلق است به استودیو گل وشه.</span>
          <div>بازسازی فرانت‌اند برای اهداف نمایشی</div>
        </div>
      </div>
    </footer>
  );
}
