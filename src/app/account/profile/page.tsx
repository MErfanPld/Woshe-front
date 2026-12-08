'use client';
import { useEffect, useState } from 'react';
import AccountLayout from '@/components/account/AccountLayout';
import { useRequireAuth } from '@/lib/useRequireAuth';
import { useAuthStore } from '@/stores/authStore';

export default function ProfilePage() {
  const { ready } = useRequireAuth();
  const profile = useAuthStore((s) => s.profile);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const [form, setForm] = useState(profile);
  const [saved, setSaved] = useState(false);

  useEffect(() => { setForm(profile); }, [profile]);
  if (!ready) return null;

  return (
    <AccountLayout>
      <h1>اطلاعات شخصی</h1>
      <form
        className="acc-form"
        onSubmit={(e) => {
          e.preventDefault();
          updateProfile(form);
          setSaved(true);
          window.setTimeout(() => setSaved(false), 2600);
        }}
      >
        <div className="field">
          <label htmlFor="pf-first">نام</label>
          <input id="pf-first" value={form.firstName || ''} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="pf-last">نام خانوادگی</label>
          <input id="pf-last" value={form.lastName || ''} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
        </div>
        <div className="field field-ltr">
          <label htmlFor="pf-mobile">شماره موبایل</label>
          <input id="pf-mobile" inputMode="numeric" maxLength={11} value={form.mobile || ''} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
        </div>
        <div className="field field-ltr">
          <label htmlFor="pf-email">ایمیل</label>
          <input id="pf-email" type="email" value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="pf-birth">تاریخ تولد</label>
          <input id="pf-birth" placeholder="۱۳۷۰/۰۱/۰۱" value={form.birthDate || ''} onChange={(e) => setForm({ ...form, birthDate: e.target.value })} />
        </div>
        <div className={`form-msg${saved ? ' is-success' : ''}`} aria-live="polite">
          {saved ? 'اطلاعات روی همین مرورگر ذخیره شد.' : ''}
        </div>
        <button type="submit" className="form-btn">ذخیره تغییرات</button>
      </form>
    </AccountLayout>
  );
}
