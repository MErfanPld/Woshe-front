/* =========================================================
   تکمیل سفارش (نمایشی)
   ========================================================= */
import { getCart, cartTotal, clearCart } from '../components/cart.js';
import { createOrder } from '../services/orders.js';
import { getUser, isAuthenticated } from '../services/auth.js';
import { money, escapeHtml, toast } from '../components/ui.js';
import { navigate } from '../router.js';

export function title() {
  return 'تکمیل سفارش | استودیو گل وشه';
}

export function render() {
  const items = getCart();
  if (!items.length) {
    return `<section class="wrap" style="padding-top:8rem"><p class="p-empty">سبد خرید شما خالی است. <a href="/bouquets" data-link>مشاهده محصولات</a></p></section>`;
  }
  const user = getUser();
  return `
    <section class="wrap checkout-wrap" style="padding-top:8rem;padding-bottom:6rem">
      <div class="c-hero-in" style="text-align:center;margin-bottom:3rem">
        <span class="eyebrow">Checkout</span>
        <h1>تکمیل سفارش</h1>
      </div>
      <form id="checkout-form" class="checkout-form" novalidate>
        <div class="checkout-section">
          <h2>اطلاعات مشتری</h2>
          <div class="field"><label>نام و نام خانوادگی</label><input name="customerName" value="${escapeHtml(user?.name || '')}" required /></div>
          <div class="field field-ltr"><label>شماره موبایل</label><input name="customerMobile" value="${escapeHtml(user?.mobile || '')}" required /></div>
          <div class="field field-ltr"><label>ایمیل</label><input name="customerEmail" type="email" /></div>
        </div>
        <div class="checkout-section">
          <h2>اطلاعات تحویل</h2>
          <div class="field"><label>نام گیرنده</label><input name="recipient" required /></div>
          <div class="field field-ltr"><label>موبایل گیرنده</label><input name="recipientMobile" required /></div>
          <div class="field"><label>استان</label><input name="province" required /></div>
          <div class="field"><label>شهر</label><input name="city" required /></div>
          <div class="field"><label>آدرس کامل</label><input name="address" required /></div>
          <div class="field"><label>پلاک</label><input name="plate" /></div>
          <div class="field"><label>واحد</label><input name="unit" /></div>
          <div class="field"><label>کد پستی</label><input name="postal" /></div>
          <div class="field"><label>توضیحات</label><textarea name="notes"></textarea></div>
        </div>
        <div class="checkout-section">
          <h2>زمان ارسال</h2>
          <div class="field"><label>تاریخ تحویل</label><input name="date" type="date" required /></div>
          <div class="field"><label>بازه زمانی</label>
            <select name="timeSlot">
              <option>۹ تا ۱۲</option>
              <option>۱۲ تا ۱۵</option>
              <option>۱۵ تا ۱۸</option>
              <option>۱۸ تا ۲۱</option>
            </select>
          </div>
        </div>
        <div class="checkout-section">
          <h2>مرور سفارش</h2>
          <div class="checkout-items">
            ${items.map((it) => `<div class="checkout-item"><span>${escapeHtml(it.name)} ${it.option ? `(${escapeHtml(it.option)})` : ''} × ${it.qty}</span><span>${money(it.qty * it.price)} تومان</span></div>`).join('')}
          </div>
          <div class="checkout-total"><span>هزینه ارسال (نمایشی)</span><span>۰ تومان</span></div>
          <div class="checkout-total"><span>مبلغ نهایی</span><b>${money(cartTotal())} تومان</b></div>
        </div>
        <button type="submit" class="form-btn">ثبت سفارش نمایشی</button>
        <p class="auth-note">هیچ پرداخت واقعی انجام نمی‌شود.</p>
      </form>
    </section>`;
}

export function mount() {
  const form = document.getElementById('checkout-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const items = getCart();
    const order = createOrder({
      items: items.map((i) => ({ ...i })),
      total: cartTotal(),
      customer: { name: data.customerName, mobile: data.customerMobile, email: data.customerEmail },
      shipping: {
        recipient: data.recipient,
        mobile: data.recipientMobile,
        province: data.province,
        city: data.city,
        address: data.address,
        plate: data.plate,
        unit: data.unit,
        postal: data.postal,
        notes: data.notes,
        date: data.date,
        timeSlot: data.timeSlot
      }
    });
    clearCart();
    toast('سفارش نمایشی با موفقیت ثبت شد.');
    navigate(`/account/orders/${order.id}`);
  });
}
