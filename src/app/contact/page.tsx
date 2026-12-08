import { SITE } from '@/data/data';

export default function ContactPage() {
  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem', maxWidth: 800 }}>
      <span className="eyebrow">Contact</span>
      <h1>تماس با ما</h1>
      <p>ایمیل: {SITE.emails[0]}</p>
      <p>تلفن: {SITE.phones.map((p: any) => p.display).join(' , ')}</p>
    </div>
  );
}
