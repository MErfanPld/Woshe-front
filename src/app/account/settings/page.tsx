'use client';
import { useState } from 'react';
import AccountLayout from '@/components/account/AccountLayout';
import { useRequireAuth } from '@/lib/useRequireAuth';
import { useAuthStore } from '@/stores/authStore';

export default function SettingsPage() {
  const { ready } = useRequireAuth();
  const logout = useAuthStore((s) => s.logout);
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  if (!ready) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (next.length < 6) {
      setMsg('');
      setError('رمز عبور جدید باید حداقل ۶ کاراکتر باشد.');
      return;
    }
    setError('');
    setMsg('رمز عبور نمایشی ذخیره شد. این تغییر فقط در همین مرورگر معتبر است.');
    setCurrent('');
    setNext('');
  };

  return (
    <AccountLayout>
      <h1>تنظیمات حساب</h1>

      <form className="acc-form" onSubmit={submit}>
        <div className={`form-msg${error ? ' is-error' : ''}`} role="alert">{error}</div>
        <div className={`form-msg${msg ? ' is-success' : ''}`} aria-live="polite">{msg}</div>
        <div className="field">
          <label htmlFor="st-current">رمز عبور فعلی</label>
          <input id="st-current" type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="st-new">رمز عبور جدید</label>
          <input id="st-new" type="password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} />
        </div>
        <button type="submit" className="form-btn">ذخیره</button>
      </form>

      <section className="acc-section">
        <h2>خروج از حساب</h2>
        <p className="acc-empty">با خروج، اطلاعات ورود نمایشی از این مرورگر پاک می‌شود.</p>
        <button type="button" className="acc-logout" onClick={() => { logout(); window.location.href = '/'; }}>خروج از حساب</button>
      </section>

      <p className="auth-note">این حساب نمایشی است و اعتبارسنجی واقعی انجام نمی‌شود.</p>
    </AccountLayout>
  );
}
