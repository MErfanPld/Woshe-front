'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AccountLayout from '@/components/account/AccountLayout';
import { useAuthStore } from '@/stores/authStore';
import { useAddressStore, Address } from '@/stores/addressStore';

export default function AddressesPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const { addresses, save, remove, setDefault } = useAddressStore();
  const [form, setForm] = useState<Partial<Address>>({});
  const [editing, setEditing] = useState<string | null>(null);
  useEffect(() => { if (!user) router.push('/login'); }, [user, router]);
  if (!user) return null;
  return (
    <AccountLayout>
      <h1>آدرس‌های من</h1>
      <form onSubmit={(e) => { e.preventDefault(); save({ ...(form as Address), id: editing || '' }); setForm({}); setEditing(null); }} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: 400, marginBottom: '2rem' }}>
        <input placeholder="عنوان آدرس" value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input placeholder="نام گیرنده" value={form.recipient || ''} onChange={(e) => setForm({ ...form, recipient: e.target.value })} />
        <input placeholder="شماره موبایل" value={form.mobile || ''} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
        <input placeholder="استان" value={form.province || ''} onChange={(e) => setForm({ ...form, province: e.target.value })} />
        <input placeholder="شهر" value={form.city || ''} onChange={(e) => setForm({ ...form, city: e.target.value })} />
        <input placeholder="آدرس کامل" value={form.address || ''} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        <input placeholder="پلاک" value={form.plate || ''} onChange={(e) => setForm({ ...form, plate: e.target.value })} />
        <input placeholder="واحد" value={form.unit || ''} onChange={(e) => setForm({ ...form, unit: e.target.value })} />
        <input placeholder="کد پستی" value={form.postal || ''} onChange={(e) => setForm({ ...form, postal: e.target.value })} />
        <button type="submit">{editing ? 'ذخیره' : 'افزودن آدرس'}</button>
      </form>
      {addresses.map((a) => (
        <div key={a.id} style={{ border: '1px solid var(--line)', padding: '1rem', marginBottom: '1rem' }}>
          <b>{a.title}</b> {a.isDefault && <span>(پیش‌فرض)</span>}
          <p>{a.recipient} — {a.mobile}</p>
          <p>{a.province}، {a.city}، {a.address} پلاک {a.plate} واحد {a.unit} کدپستی {a.postal}</p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button onClick={() => { setForm(a); setEditing(a.id); }}>ویرایش</button>
            <button onClick={() => remove(a.id)}>حذف</button>
            <button onClick={() => setDefault(a.id)}>پیش‌فرض</button>
          </div>
        </div>
      ))}
    </AccountLayout>
  );
}
