'use client';
import { useState } from 'react';
import AccountLayout from '@/components/account/AccountLayout';
import { useRequireAuth } from '@/lib/useRequireAuth';
import { useAddressStore, Address } from '@/stores/addressStore';

const EMPTY: Partial<Address> = {};

export default function AddressesPage() {
  const { ready } = useRequireAuth();
  const { addresses, save, remove, setDefault } = useAddressStore();
  const [form, setForm] = useState<Partial<Address>>(EMPTY);
  const [editing, setEditing] = useState<string | null>(null);
  const [error, setError] = useState('');
  if (!ready) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.recipient || !form.address) {
      setError('عنوان، نام گیرنده و نشانی را کامل کنید.');
      return;
    }
    setError('');
    save({ ...(form as Address), id: editing || '' });
    setForm(EMPTY);
    setEditing(null);
  };

  return (
    <AccountLayout>
      <h1>آدرس‌های من</h1>

      <form className="acc-form" onSubmit={submit}>
        <div className={`form-msg${error ? ' is-error' : ''}`} role="alert">{error}</div>
        <div className="field">
          <label htmlFor="ad-title">عنوان آدرس</label>
          <input id="ad-title" placeholder="خانه، محل کار…" value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="ad-recipient">نام گیرنده</label>
          <input id="ad-recipient" value={form.recipient || ''} onChange={(e) => setForm({ ...form, recipient: e.target.value })} />
        </div>
        <div className="field field-ltr">
          <label htmlFor="ad-mobile">شماره موبایل</label>
          <input id="ad-mobile" inputMode="numeric" maxLength={11} value={form.mobile || ''} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="ad-province">استان</label>
          <input id="ad-province" value={form.province || ''} onChange={(e) => setForm({ ...form, province: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="ad-city">شهر</label>
          <input id="ad-city" value={form.city || ''} onChange={(e) => setForm({ ...form, city: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="ad-address">نشانی کامل</label>
          <input id="ad-address" value={form.address || ''} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="ad-plate">پلاک</label>
          <input id="ad-plate" inputMode="numeric" value={form.plate || ''} onChange={(e) => setForm({ ...form, plate: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="ad-unit">واحد</label>
          <input id="ad-unit" inputMode="numeric" value={form.unit || ''} onChange={(e) => setForm({ ...form, unit: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="ad-postal">کد پستی</label>
          <input id="ad-postal" inputMode="numeric" maxLength={10} value={form.postal || ''} onChange={(e) => setForm({ ...form, postal: e.target.value })} />
        </div>
        <button type="submit" className="form-btn">{editing ? 'ذخیره آدرس' : 'افزودن آدرس'}</button>
      </form>

      <section className="acc-section">
        <h2>آدرس‌های ثبت‌شده</h2>
        {addresses.length === 0 ? (
          <p className="acc-empty">هنوز آدرسی ثبت نشده است.</p>
        ) : (
          addresses.map((a) => (
            <div key={a.id} className="acc-addr">
              <div>
                <b>{a.title}</b> {a.isDefault && <span className="acc-badge">پیش‌فرض</span>}
                <p>{a.recipient} — {a.mobile}</p>
                <p>{a.province}، {a.city}، {a.address} پلاک {a.plate} واحد {a.unit} کد پستی {a.postal}</p>
              </div>
              <div className="acc-addr-actions">
                <button type="button" onClick={() => { setForm(a); setEditing(a.id); }}>ویرایش</button>
                <button type="button" onClick={() => setDefault(a.id)}>پیش‌فرض</button>
                <button type="button" onClick={() => remove(a.id)}>حذف</button>
              </div>
            </div>
          ))
        )}
      </section>
    </AccountLayout>
  );
}
