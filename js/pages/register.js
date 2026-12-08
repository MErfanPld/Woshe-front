/* =========================================================
   ثبت‌نام (نمایشی، سمت کلاینت)
   ========================================================= */
import { togglePassword, validateMobile, bindFieldClear } from '../components/auth-ui.js';
import { toast } from '../components/ui.js';

export const pageName = 'auth';

export function title() {
  return 'ثبت‌نام | استودیو گل وشه';
}

export function render() {
  return `
    <div class="auth-page">
      <div class="auth-card">
        <a class="auth-logo" href="/" data-link aria-label="استودیو گل وشه">
          <img src="/assets/images/general/logo.png" alt="استودیو گل وشه" width="72" height="55" />
        </a>

        <div class="auth-tabs">
          <a href="/login" data-link>ورود</a>
          <a class="is-active" href="/register" data-link>ثبت‌نام</a>
        </div>

        <span class="eyebrow">Create Account</span>
        <h1>ساخت حساب کاربری</h1>
        <p class="auth-sub">با ثبت‌نام، سفارش‌ها و علاقه‌مندی‌های خود را نگه می‌دارید.</p>

        <div class="form-msg" id="register-msg" role="alert"></div>

        <form id="register-form" novalidate>
          <div class="field" data-field="name">
            <label for="register-name">نام و نام خانوادگی</label>
            <input id="register-name" name="name" type="text" autocomplete="name" placeholder="نام شما" />
            <span class="error" data-error></span>
          </div>

          <div class="field field-ltr" data-field="mobile">
            <label for="register-mobile">شماره موبایل</label>
            <input id="register-mobile" name="mobile" type="tel" inputmode="numeric" maxlength="11"
                   autocomplete="tel" placeholder="0912 000 0000" />
            <span class="error" data-error></span>
          </div>

          <div class="field" data-field="password">
            <label for="register-password">رمز عبور</label>
            <div class="pw-wrap">
              <input id="register-password" name="password" type="password" autocomplete="new-password"
                     placeholder="حداقل ۶ کاراکتر" />
              <button type="button" class="pw-toggle" data-pw-toggle aria-label="نمایش رمز عبور"></button>
            </div>
            <div class="auth-strength"><i id="pw-strength"></i></div>
            <span class="error" data-error></span>
          </div>

          <div class="field" data-field="confirm">
            <label for="register-confirm">تکرار رمز عبور</label>
            <div class="pw-wrap">
              <input id="register-confirm" name="confirm" type="password" autocomplete="new-password"
                     placeholder="رمز عبور را دوباره وارد کنید" />
              <button type="button" class="pw-toggle" data-pw-toggle aria-label="نمایش رمز عبور"></button>
            </div>
            <span class="error" data-error></span>
          </div>

          <label class="check-row" data-field="terms">
            <input type="checkbox" name="terms" />
            <span>قوانین و شرایط استفاده از خدمات وشه را می‌پذیرم.</span>
          </label>
          <span class="error" data-error id="terms-error" style="margin-top:-.9rem;margin-bottom:.8rem"></span>

          <button type="submit" class="form-btn">ثبت‌نام</button>
        </form>

        <div class="auth-foot">
          <span>قبلاً ثبت‌نام کرده‌اید؟ <a href="/login" data-link>ورود</a></span>
          <a href="/" data-link>بازگشت به صفحه اصلی</a>
        </div>

        <p class="auth-note">
          این نسخه بازسازی فرانت‌اند است؛ ثبت‌نام فقط نمایشی است و حساب واقعی ساخته نمی‌شود.
        </p>
      </div>
    </div>`;
}

function strengthOf(value) {
  let score = 0;
  if (value.length >= 6) score += 1;
  if (value.length >= 10) score += 1;
  if (/[A-Za-z]/.test(value) && /\d/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;
  return Math.min(score, 4);
}

export function mount() {
  const form = document.getElementById('register-form');
  const msg = document.getElementById('register-msg');
  if (!form) return;

  togglePassword(form);
  bindFieldClear(form);

  const name = form.querySelector('#register-name');
  const mobile = form.querySelector('#register-mobile');
  const password = form.querySelector('#register-password');
  const confirm = form.querySelector('#register-confirm');
  const terms = form.querySelector('input[name="terms"]');
  const strength = document.getElementById('pw-strength');
  const termsError = document.getElementById('terms-error');

  const setError = (name, text) => {
    const field = form.querySelector(`[data-field="${name}"]`);
    if (!field) return;
    field.classList.toggle('is-invalid', Boolean(text));
    const el = field.querySelector('[data-error]');
    if (el) el.textContent = text || '';
  };

  password.addEventListener('input', () => {
    const score = strengthOf(password.value);
    strength.style.width = `${score * 25}%`;
    strength.style.background = score <= 1 ? '#a4443c' : score === 2 ? '#b58a3c' : '#5a7a46';
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    msg.className = 'form-msg';

    const nameValue = name.value.trim();
    const mobileValue = mobile.value.replace(/[\s-]/g, '');
    const passwordValue = password.value;
    const confirmValue = confirm.value;
    let valid = true;

    if (nameValue.length < 3) {
      setError('name', 'نام را کامل وارد کنید (حداقل ۳ کاراکتر).');
      valid = false;
    } else setError('name', '');

    if (!mobileValue) {
      setError('mobile', 'شماره موبایل را وارد کنید.');
      valid = false;
    } else if (!validateMobile(mobileValue)) {
      setError('mobile', 'شماره موبایل معتبر نیست (مثال: ۰۹۱۲۰۰۰۰۰۰۰).');
      valid = false;
    } else setError('mobile', '');

    if (passwordValue.length < 6) {
      setError('password', 'رمز عبور باید حداقل ۶ کاراکتر باشد.');
      valid = false;
    } else setError('password', '');

    if (!confirmValue) {
      setError('confirm', 'تکرار رمز عبور را وارد کنید.');
      valid = false;
    } else if (confirmValue !== passwordValue) {
      setError('confirm', 'رمز عبور و تکرار آن یکسان نیستند.');
      valid = false;
    } else setError('confirm', '');

    if (!terms.checked) {
      termsError.textContent = 'پذیرش قوانین برای ادامه الزامی است.';
      valid = false;
    } else {
      termsError.textContent = '';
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
          JSON.stringify({ name: nameValue, mobile: mobileValue, demo: true, at: Date.now() })
        );
      } catch {
        /* ذخیره‌سازی اختیاری است */
      }

      const card = form.closest('.auth-card');
      card.innerHTML = `
        <div class="auth-success">
          <span class="eyebrow">Account Ready</span>
          <h2>ثبت‌نام نمایشی انجام شد</h2>
          <p>${nameValue} عزیز، حساب نمایشی شما با شماره <b dir="ltr">${mobileValue}</b> ساخته شد. در نسخه واقعی، کد تأیید پیامک می‌شود.</p>
          <a class="c-link" href="/" data-link>رفتن به فروشگاه</a>
        </div>`;
      toast('ثبت‌نام نمایشی انجام شد.');
    }, 1000);
  });
}
