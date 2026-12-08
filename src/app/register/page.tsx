'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/stores/authStore';

export default function RegisterPage() {
  const router = useRouter();
  const register = useAuthStore((s) => s.register);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    register({ name, mobile });
    router.push('/account');
  };
  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem', maxWidth: 420, margin: '0 auto' }}>
      <h1>ثبت‌نام</h1>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input placeholder="نام" value={name} onChange={(e) => setName(e.target.value)} required />
        <input placeholder="شماره موبایل" value={mobile} onChange={(e) => setMobile(e.target.value)} required />
        <input type="password" placeholder="رمز عبور" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">ثبت‌نام نمایشی</button>
      </form>
      <p><Link href="/login">ورود</Link></p>
    </div>
  );
}
