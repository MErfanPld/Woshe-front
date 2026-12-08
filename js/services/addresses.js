/* =========================================================
   آدرس‌های نمایشی
   ========================================================= */
const KEY = 'woshe.addresses.v1';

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

export function getAddresses() {
  return read();
}

export function saveAddress(address) {
  const list = getAddresses();
  if (address.id) {
    const idx = list.findIndex((a) => a.id === address.id);
    if (idx > -1) list[idx] = { ...list[idx], ...address };
  } else {
    const id = `addr-${Date.now()}`;
    list.push({ ...address, id, isDefault: list.length === 0 });
  }
  write(list);
  return list;
}

export function deleteAddress(id) {
  const list = getAddresses().filter((a) => a.id !== id);
  if (list.length && !list.some((a) => a.isDefault)) list[0].isDefault = true;
  write(list);
  return list;
}

export function setDefaultAddress(id) {
  const list = getAddresses().map((a) => ({ ...a, isDefault: a.id === id }));
  write(list);
  return list;
}
