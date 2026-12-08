import Link from 'next/link';
import { BRANCHES } from '@/data/data';

export default function BranchesPage() {
  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem' }}>
      <span className="eyebrow">Woshe Galleries</span>
      <h1>شعبه‌های وشه</h1>
      <div className="branches" style={{ marginTop: '2rem' }}>
        {BRANCHES.map((b: any) => (
          <Link key={b.slug} href={`/branches/${b.slug}`} className="branch">
            <div className="frame" style={{ backgroundImage: `url('${b.image}')` }}></div>
            <p>{b.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
