import Link from 'next/link';
import { BRANCHES } from '@/data/data';

export default function BranchesPage() {
  return (
    <>
      <section className="c-hero">
        <div className="wrap c-hero-in">
          <span className="eyebrow reveal in">Woshe Galleries</span>
          <h1 className="reveal in">شعب وشه</h1>
          <span className="c-rule reveal in"></span>
        </div>
      </section>
      <section className="wrap sp-branches">
        <div className="branches">
          {BRANCHES.map((b: any) => (
            <Link key={b.slug} href={`/branches/${b.slug}`} className="branch">
              <div className="frame" style={{ backgroundImage: `url('${b.image}')` }}></div>
              <p>{b.name}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
