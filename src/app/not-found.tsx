import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem', textAlign: 'center' }}>
      <h1>404 — NOT FOUND</h1>
      <p>این صفحه پیدا نشد.</p>
      <Link href="/" className="c-link">بازگشت به صفحه اصلی</Link>
    </div>
  );
}
