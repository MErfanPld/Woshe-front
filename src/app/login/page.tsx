'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/stores/authStore';

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    login(mobile);
    router.push('/account');
  };
  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem', maxWidth: 420, margin: '0 auto' }}>
      <h1>ورود</h1>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input placeholder="شماره موبایل" value={mobile} onChange={(e) => setMobile(e.target.value)} required />
        <input type="password" placeholder="رمز عبور" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">ورود نمایشی</button>
      </form>
      <p><Link href="/register">ثبت‌نام</Link></p>
    </div>
  );
}
