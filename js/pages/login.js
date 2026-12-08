/* =========================================================
   ورود (نمایشی، سمت کلاینت)
   ========================================================= */
import { togglePassword, validateMobile, bindFieldClear } from '../components/auth-ui.js';
import { toast } from '../components/ui.js';

export const pageName = 'auth';

export function title() {
  return 'ورود / ثبت نام | استودیو گل وشه';
}

export function render() {
  return `
    <div class="auth-page">
      <div class="auth-card">
        <a class="auth-logo" href="/" data-link aria-label="استودیو گل وشه">
          <img src="/assets/images/general/logo.png" alt="استودیو گل وشه" width="72" height="55" />
        </a>

        <div class="auth-tabs">
          <a class="is-active" href="/login" data-link>ورود</a>
          <a href="/register" data-link>ثبت‌نام</a>
        </div>

        <span class="eyebrow">Welcome Back</span>
        <h1>ورود به حساب کاربری</h1>
        <p class="auth-sub">برای پیگیری سفارش‌ها و ذخیره علاقه‌مندی‌ها وارد شوید.</p>

        <div class="form-msg" id="login-msg" role="alert"></div>

        <form id="login-form" novalidate>
          <div class="field field-ltr" data-field="mobile">
            <label for="login-mobile">شماره موبایل</label>
            <input id="login-mobile" name="mobile" type="tel" inputmode="numeric" maxlength="11"
                   autocomplete="tel" placeholder="0912 000 0000" />
            <span class="error" data-error></span>
          </div>

          <div class="field" data-field="password">
            <label for="login-password">رمز عبور</label>
            <div class="pw-wrap">
              <input id="login-password" name="password" type="password" autocomplete="current-password"
                     placeholder="رمز عبور خود را وارد کنید" />
              <button type="button" class="pw-toggle" data-pw-toggle aria-label="نمایش رمز عبور"></button>
            </div>
            <span class="error" data-error></span>
          </div>

          <label class="check-row">
            <input type="checkbox" name="remember" checked />
            <span>مرا به خاطر بسپار</span>
          </label>

          <button type="submit" class="form-btn">ورود</button>
        </form>

        <div class="auth-foot">
          <span>حساب کاربری ندارید؟ <a href="/register" data-link>ثبت‌نام کنید</a></span>
          <a href="/" data-link>بازگشت به صفحه اصلی</a>
        </div>

        <p class="auth-note">
          این نسخه بازسازی فرانت‌اند است؛ ورود فقط به صورت نمایشی انجام می‌شود و حساب واقعی ساخته
          نمی‌شود.
        </p>
      </div>
    </div>`;
}

export function mount() {
  const form = document.getElementById('login-form');
  const msg = document.getElementById('login-msg');
  if (!form) return;

  const mobile = form.querySelector('#login-mobile');
  const password = form.querySelector('#login-password');

  togglePassword(form);
  bindFieldClear(form);

  const setError = (name, text) => {
    const field = form.querySelector(`[data-field="${name}"]`);
    if (!field) return;
    field.classList.toggle('is-invalid', Boolean(text));
    field.querySelector('[data-error]').textContent = text || '';
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    msg.className = 'form-msg';

    const mobileValue = mobile.value.replace(/[\s-]/g, '');
    const passwordValue = password.value;
    let valid = true;

    if (!mobileValue) {
      setError('mobile', 'شماره موبایل را وارد کنید.');
      valid = false;
    } else if (!validateMobile(mobileValue)) {
      setError('mobile', 'شماره موبایل معتبر نیست (مثال: ۰۹۱۲۰۰۰۰۰۰۰).');
      valid = false;
    } else {
      setError('mobile', '');
    }

    if (!passwordValue) {
      setError('password', 'رمز عبور را وارد کنید.');
      valid = false;
    } else if (passwordValue.length < 6) {
      setError('password', 'رمز عبور باید حداقل ۶ کاراکتر باشد.');
      valid = false;
    } else {
      setError('password', '');
    }

    if (!valid) {
      msg.className = 'form-msg is-error';
      msg.textContent = 'لطفاً خطاهای فرم را برطرف کنید.';
      form.querySelector('.is-invalid input')?.focus();
      return;
    }

    const button = form.querySelector('.form-btn');
    button.classList.add('is-loading');
    button.disabled = true;

    setTimeout(() => {
      button.classList.remove('is-loading');
      button.disabled = false;

      try {
        localStorage.setItem(
          'woshe.user.v1',
          JSON.stringify({ mobile: mobileValue, demo: true, at: Date.now() })
        );
      } catch {
        /* ذخیره‌سازی اختیاری است */
      }

      const card = form.closest('.auth-card');
      card.innerHTML = `
        <div class="auth-success">
          <span class="eyebrow">Signed In</span>
          <h2>خوش آمدید</h2>
          <p>ورود نمایشی با شماره <b dir="ltr">${mobileValue}</b> انجام شد. در نسخه واقعی، کد تأیید پیامک می‌شود.</p>
          <a class="c-link" href="/" data-link>بازگشت به صفحه اصلی</a>
        </div>`;
      toast('ورود نمایشی انجام شد.');
    }, 900);
  });
}
