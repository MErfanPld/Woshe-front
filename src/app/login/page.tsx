'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthShell from '@/components/auth/AuthShell';
import Icon from '@/components/ui/Icon';
import { useAuthStore } from '@/stores/authStore';

const MOBILE_RE = /^09\d{9}$/;
type Errors = { mobile?: string; password?: string };

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const validate = () => {
    const next: Errors = {};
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
      login(mobile.trim());
      setStatus('success');
      window.setTimeout(() => router.push('/account'), 500);
    }, 600);
  };

  return (
    <AuthShell>
      <h1>ورود به حساب کاربری</h1>
      <p className="auth-sub">برای پیگیری سفارش‌ها و ذخیره‌ی علاقه‌مندی‌ها وارد شوید.</p>

      <form onSubmit={submit} noValidate>
        <div className={`field field-ltr${errors.mobile ? ' is-invalid' : ''}`}>
          <label htmlFor="login-mobile">شماره موبایل</label>
          <input
            id="login-mobile"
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
            aria-describedby={errors.mobile ? 'login-mobile-error' : undefined}
          />
          <span className="error" id="login-mobile-error" role="alert">
            {errors.mobile}
          </span>
        </div>

        <div className={`field${errors.password ? ' is-invalid' : ''}`}>
          <label htmlFor="login-password">رمز عبور</label>
          <div className="pw-wrap">
            <input
              id="login-password"
              name="password"
              type={showPw ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="رمز عبور"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
              }}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'login-password-error' : undefined}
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
          <span className="error" id="login-password-error" role="alert">
            {errors.password}
          </span>
        </div>

        <div className={`form-msg${status === 'success' ? ' is-success' : ''}`} aria-live="polite">
          {status === 'success' ? 'ورود انجام شد؛ در حال انتقال به حساب کاربری…' : ''}
        </div>

        <button type="submit" className={`form-btn${status === 'loading' ? ' is-loading' : ''}`} disabled={status !== 'idle'}>
          {status === 'loading' ? 'در حال ورود…' : 'ورود'}
        </button>
      </form>

      <div className="auth-foot">
        <span>
          حساب کاربری ندارید؟ <Link href="/register">ثبت‌نام کنید</Link>
        </span>
        <Link href="/">بازگشت به صفحه اصلی</Link>
      </div>

      <p className="auth-note">
        این ورود نمایشی است و فقط روی همین مرورگر ذخیره می‌شود؛ اعتبارسنجی واقعی و امنیتی انجام نمی‌شود.
      </p>
    </AuthShell>
  );
}
