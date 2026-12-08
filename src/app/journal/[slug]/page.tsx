import { notFound } from 'next/navigation';
import { JOURNAL } from '@/data/data';

export default async function JournalDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const j = JOURNAL.find((x: any) => x.slug === slug);
  if (!j) return notFound();
  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem', maxWidth: 800 }}>
      <h1>{j.title}</h1>
      <img src={j.image} alt={j.title} style={{ width: '100%', margin: '1rem 0' }} />
      <p>{j.body}</p>
    </div>
  );
}
