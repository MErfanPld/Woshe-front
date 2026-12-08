'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthShell from '@/components/auth/AuthShell';
import Icon from '@/components/ui/Icon';
import { useAuthStore } from '@/stores/authStore';

const MOBILE_RE = /^09\d{9}$/;
type Errors = { name?: string; mobile?: string; password?: string };

export default function RegisterPage() {
  const router = useRouter();
  const register = useAuthStore((s) => s.register);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const validate = () => {
    const next: Errors = {};
    if (name.trim().length < 3) next.name = 'نام و نام خانوادگی را کامل وارد کنید.';
    if (!MOBILE_RE.test(mobile.trim())) next.mobile = 'شماره موبایل را به شکل ۰۹۱۲۳۴۵۶۷۸۹ وارد کنید.';
    if (password.length < 6) next.password = 'رمز عبور باید حداقل ۶ کاراکتر باشد.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== 'idle') return;
    if (!validate()) return;
    setStatus('loading');
    window.setTimeout(() => {
      register({ name: name.trim(), mobile: mobile.trim() });
      setStatus('success');
      window.setTimeout(() => router.push('/account'), 500);
    }, 600);
  };

  return (
    <AuthShell>
      <h1>ساخت حساب کاربری</h1>
      <p className="auth-sub">با ثبت‌نام، سفارش‌ها و علاقه‌مندی‌های شما در همین مرورگر نگه‌داری می‌شود.</p>

      <form onSubmit={submit} noValidate>
        <div className={`field${errors.name ? ' is-invalid' : ''}`}>
          <label htmlFor="reg-name">نام و نام خانوادگی</label>
          <input
            id="reg-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="نام و نام خانوادگی"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'reg-name-error' : undefined}
          />
          <span className="error" id="reg-name-error" role="alert">
            {errors.name}
          </span>
        </div>

        <div className={`field field-ltr${errors.mobile ? ' is-invalid' : ''}`}>
          <label htmlFor="reg-mobile">شماره موبایل</label>
          <input
            id="reg-mobile"
            name="mobile"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            maxLength={11}
            placeholder="09123456789"
            value={mobile}
            onChange={(e) => {
              setMobile(e.target.value.replace(/[^\d]/g, ''));
              if (errors.mobile) setErrors((p) => ({ ...p, mobile: undefined }));
            }}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? 'reg-mobile-error' : undefined}
          />
          <span className="error" id="reg-mobile-error" role="alert">
            {errors.mobile}
          </span>
        </div>

        <div className={`field${errors.password ? ' is-invalid' : ''}`}>
          <label htmlFor="reg-password">رمز عبور</label>
          <div className="pw-wrap">
            <input
              id="reg-password"
              name="password"
              type={showPw ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="حداقل ۶ کاراکتر"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
              }}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'reg-password-error' : undefined}
            />
            <button
              type="button"
              className="pw-toggle"
              onClick={() => setShowPw((v) => !v)}
              aria-label={showPw ? 'پنهان کردن رمز عبور' : 'نمایش رمز عبور'}
              aria-pressed={showPw}
            >
              <Icon name={showPw ? 'eye-off' : 'eye'} />
            </button>
          </div>
          <span className="error" id="reg-password-error" role="alert">
            {errors.password}
          </span>
        </div>

        <div className={`form-msg${status === 'success' ? ' is-success' : ''}`} aria-live="polite">
          {status === 'success' ? 'ثبت‌نام انجام شد؛ در حال انتقال به حساب کاربری…' : ''}
        </div>

        <button type="submit" className={`form-btn${status === 'loading' ? ' is-loading' : ''}`} disabled={status !== 'idle'}>
          {status === 'loading' ? 'در حال ثبت‌نام…' : 'ثبت‌نام'}
        </button>
      </form>

      <div className="auth-foot">
        <span>
          حساب کاربری دارید؟ <Link href="/login">وارد شوید</Link>
        </span>
        <Link href="/">بازگشت به صفحه اصلی</Link>
      </div>

      <p className="auth-note">
        این ثبت‌نام نمایشی است و فقط روی همین مرورگر ذخیره می‌شود؛ اعتبارسنجی واقعی و امنیتی انجام نمی‌شود.
      </p>
    </AuthShell>
  );
}
