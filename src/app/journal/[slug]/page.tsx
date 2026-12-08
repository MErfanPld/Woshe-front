import { notFound } from 'next/navigation';
import Link from 'next/link';
import { JOURNAL } from '@/data/data';

export default async function JournalDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = JOURNAL.find((j: any) => j.slug === slug);
  if (!item) return notFound();
  return (
    <>
      <section className="c-hero">
        <div className="wrap c-hero-in">
          <span className="eyebrow reveal in">Journal</span>
          <h1 className="reveal in">{item.title}</h1>
          <span className="c-rule reveal in"></span>
        </div>
      </section>
      <section className="wrap" style={{ paddingBottom: '8rem' }}>
        <img src={item.image} alt={item.title} style={{ width: '100%', maxHeight: '28rem', objectFit: 'cover', marginBottom: '2rem' }} />
        <p className="c-lead">{item.body}</p>
        <Link className="c-link" href="/journal">بازگشت به ژورنال</Link>
      </section>
    </>
  );
}
