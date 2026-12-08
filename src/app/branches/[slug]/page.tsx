import { notFound } from 'next/navigation';
import { BRANCHES } from '@/data/data';

export default async function BranchDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const branch = BRANCHES.find((b: any) => b.slug === slug);
  if (!branch) return notFound();
  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem' }}>
      <h1>{branch.h1 || branch.name}</h1>
      <p>{branch.address}</p>
      <p>{branch.hours}</p>
      <p>{branch.feature}</p>
      <div style={{ marginTop: '1rem' }}>
        {branch.gallery?.map((img: string) => (
          <img key={img} src={img} alt={branch.name} style={{ width: '100%', maxWidth: 400, marginRight: 8 }} />
        ))}
      </div>
    </div>
  );
}
