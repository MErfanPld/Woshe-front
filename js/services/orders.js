/* =========================================================
   سفارش‌های نمایشی
   ========================================================= */
const KEY = 'woshe.orders.v1';

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function write(value) {
  try {
    localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

export function getOrders() {
  return read();
}

export function getOrder(id) {
  return getOrders().find((o) => o.id === id) || null;
}

export function createOrder(payload) {
  const orders = getOrders();
  const id = `WSH-${Date.now().toString().slice(-6)}`;
  const order = {
    id,
    createdAt: new Date().toISOString(),
    status: 'registered',
    ...payload
  };
  orders.unshift(order);
  write(orders);
  return order;
}

export function updateOrderStatus(id, status) {
  const orders = getOrders();
  const order = orders.find((o) => o.id === id);
  if (order) {
    order.status = status;
    write(orders);
  }
  return order;
}

export const ORDER_STATUSES = [
  { key: 'registered', label: 'ثبت شده' },
  { key: 'reviewing', label: 'در حال بررسی' },
  { key: 'preparing', label: 'آماده‌سازی' },
  { key: 'shipped', label: 'ارسال شده' },
  { key: 'delivered', label: 'تحویل داده شده' },
  { key: 'cancelled', label: 'لغو شده' }
];
