'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AccountLayout from '@/components/account/AccountLayout';
import { useAuthStore } from '@/stores/authStore';

export default function ProfilePage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const profile = useAuthStore((s) => s.profile);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const [form, setForm] = useState(profile);
  useEffect(() => { if (!user) router.push('/login'); }, [user, router]);
  useEffect(() => { setForm(profile); }, [profile]);
  if (!user) return null;
  return (
    <AccountLayout>
      <h1>اطلاعات شخصی</h1>
      <form onSubmit={(e) => { e.preventDefault(); updateProfile(form); alert('ذخیره شد'); }} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 400 }}>
        <input value={form.firstName || ''} onChange={(e) => setForm({ ...form, firstName: e.target.value })} placeholder="نام" />
        <input value={form.lastName || ''} onChange={(e) => setForm({ ...form, lastName: e.target.value })} placeholder="نام خانوادگی" />
        <input value={form.mobile || ''} onChange={(e) => setForm({ ...form, mobile: e.target.value })} placeholder="شماره موبایل" />
        <input value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="ایمیل" />
        <input value={form.birthDate || ''} onChange={(e) => setForm({ ...form, birthDate: e.target.value })} placeholder="تاریخ تولد" />
        <button type="submit">ذخیره تغییرات</button>
      </form>
    </AccountLayout>
  );
}
