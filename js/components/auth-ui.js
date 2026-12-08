/* =========================================================
   ابزارهای فرم‌های ورود و ثبت‌نام
   ========================================================= */
import { ICONS } from './ui.js';

export function validateMobile(value) {
  const digits = String(value)
    .replace(/[۰-۹]/g, (d) => '0123456789'['۰۱۲۳۴۵۶۷۸۹'.indexOf(d)])
    .replace(/\D/g, '');
  return /^09\d{9}$/.test(digits);
}

export function togglePassword(scope) {
  scope.querySelectorAll('[data-pw-toggle]').forEach((button) => {
    button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS.eye}</svg>`;
    button.setAttribute('aria-label', 'نمایش رمز عبور');
    button.addEventListener('click', () => {
      const input = button.closest('.pw-wrap').querySelector('input');
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${show ? ICONS.eyeOff : ICONS.eye}</svg>`;
      button.setAttribute('aria-label', show ? 'مخفی کردن رمز عبور' : 'نمایش رمز عبور');
    });
  });
}

export function bindFieldClear(scope) {
  scope.querySelectorAll('.field input').forEach((input) => {
    input.addEventListener('input', () => {
      const field = input.closest('.field');
      if (!field.classList.contains('is-invalid')) return;
      field.classList.remove('is-invalid');
      const error = field.querySelector('[data-error]');
      if (error) error.textContent = '';
    });
  });
}
