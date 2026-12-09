import Link from 'next/link';
import HeroVideo from '@/components/HeroVideo';
import Icon from '@/components/ui/Icon';
import { BENTO, OCCASIONS, PRODUCTS, BRANCHES, INSTA } from '@/data/data';

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-label="استودیو گل وشه">
        <div className="hero-media">
          <HeroVideo />
        </div>
        <a className="hero-scroll" href="#collections">
          <span>Scroll</span>
          <i></i>
        </a>
      </section>

      <section className="paypal wrap" aria-label="خرید بین‌المللی">
        <hr className="hairline" />
        <p>برای خرید بین‌المللی از طریق <span className="pp-mark" dir="ltr"><strong>Pay</strong>Pal</span>، با شماره زیر در ارتباط باشید</p>
        <p><a className="number" href="https://api.whatsapp.com/send?phone=+989126267337">09126267337</a></p>
        <hr className="hairline" />
      </section>

      <section id="collections" className="cats wrap">
        <div className="cat-head">
          <span className="eyebrow">Collections</span>
        </div>
        <div className="bento">
          {BENTO.map((tile: any) => (
            <Link key={tile.key} href={tile.href} className={`tile ${tile.key}`} aria-label={tile.label}>
              <div className="tile-bg tile-bg-d" style={{ backgroundImage: `url('${tile.desktop}')` }}></div>
              <div className="tile-bg tile-bg-m" style={{ backgroundImage: `url('${tile.mobile}')` }}></div>
            </Link>
          ))}
        </div>
      </section>

      <section id="autumn" className="editorial">
        <div className="wrap">
          <div className="panel" role="img" aria-label="Woshe Autumn Collection"></div>
          <div className="copy reveal">
            <span className="eyebrow">Autumn Collection</span>
            <h2>Woshe in Autumn</h2>
            <p>Earthy tones, soft petals — a limited seasonal story.</p>
            <Link className="btn-line" href="/bouquets">View Collection</Link>
          </div>
        </div>
      </section>

      <section id="royal" className="royal-full ltr">
        <div className="royal-media"></div>
        <div className="royal-overlay reveal">
          <span className="eyebrow">Woshe Royal</span>
          <h2>VIP</h2>
          <p>Rare blooms, boxed for exceptional occasions.</p>
        </div>
        <Link className="btn-classy royal-btn" href="/bouquets/vip">View Collection</Link>
      </section>

      <section className="occasions-section wrap">
        <div className="occ-head reveal">
          <span className="eyebrow">For Every Moment</span>
          <h2>مناسبت‌ها</h2>
        </div>
      </section>
      <section className="occasions-wrap wrap">
        <div className="occasions reveal">
          {OCCASIONS.map((occ: any) => (
            <Link key={occ.key} href={occ.href} className={`occ occ-${occ.key}`}>
              <div className="blur-bg"></div>
              <div className="mark"><Icon name={occ.icon} /></div>
              <h3>{occ.fa}</h3>
              <p>{occ.en}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="beyond" aria-label="Woshe beyond flowers">
        <div className="panel-bg"></div>
      </section>

      <section id="cacao" className="editorial">
        <div className="wrap">
          <div className="copy reveal">
            <span className="eyebrow">Limited Edition</span>
            <h2>Cacao &amp; Infinity Roses</h2>
            <p>Timeless. Unrepeatable. Made to last forever.</p>
            <Link className="btn-line" href="/categories/rose-bag">View Collection</Link>
          </div>
          <div className="panel" role="img" aria-label="Cacao and Infinity Roses"></div>
        </div>
      </section>

      <section className="bestsellers wrap">
        <div className="bs-head">
          <h2 className="bs-title">Best Sellers</h2>
          <div className="bs-right">
            <Link className="btn-line" href="/bouquets">View all</Link>
          </div>
        </div>
        <div className="bs-carousel">
          <div className="bs-track">
            {PRODUCTS.slice(0, 8).map((p: any) => (
              <Link key={p.slug} href={`/product/${p.slug}`} className="bs-slide">
                <div className="bs-slide-media"><img src={p.image} alt={p.name} loading="lazy" /></div>
                <div className="bs-slide-info">
                  <h3>{p.name}</h3>
                  <span className="bs-sku">SKU {p.sku}</span>
                  <span className="bs-price">
                    <span className="p-val">{new Intl.NumberFormat('fa-IR').format(p.price)} <small>تومان</small></span>
                    <span className="p-cta">ثبت انتخاب</span>
                  </span>
                </div>
              </Link>
            ))}
            <Link href="/bouquets" className="bs-slide bs-explore">
              <div className="bs-slide-media">
                <span className="bs-ex-title">View all</span>
                <span className="bs-ex-sub">The Woshe Collection</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="branches-section wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Woshe Galleries</span>
          <h2>شعبه‌های وشه</h2>
        </div>
        <div className="branches">
          {BRANCHES.map((b: any) => (
            <Link key={b.slug} href={`/branches/${b.slug}`} className="branch">
              <div className="frame" style={{ backgroundImage: `url('${b.image}')` }}></div>
              <p>{b.name}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="instagram-section wrap">
        <div className="insta-head">
          <span className="eyebrow">The Woshe Journals</span>
          <h2>در اینستاگرام وشه</h2>
        </div>
        <div className="insta-grid">
          {INSTA.map((item: any, i: number) => (
            <a key={`${item.image}-${i}`} className="cell" href={item.href} target="_blank" rel="noopener noreferrer" style={{ backgroundImage: `url('${item.image}')` }} aria-label={`${item.label} در اینستاگرام`}>
              <span className="ig">{item.label}</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
