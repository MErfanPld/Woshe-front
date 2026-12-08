import Link from 'next/link';
import { JOURNAL } from '@/data/data';

export default function JournalPage() {
  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem' }}>
      <span className="eyebrow">Journal</span>
      <h1>ژورنال</h1>
      <div className="p-grid" style={{ marginTop: '2rem' }}>
        {JOURNAL.map((j: any) => (
          <Link key={j.slug} href={`/journal/${j.slug}`} className="p-card">
            <div className="p-media"><img src={j.image} alt={j.title} loading="lazy" /></div>
            <span className="p-name">{j.title}</span>
            <p>{j.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
