/* =========================================================
   علاقه‌مندی‌های نمایشی
   ========================================================= */
const KEY = 'woshe.wishlist.v1';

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

export function getWishlist() {
  return read();
}

export function isWishlisted(slug) {
  return getWishlist().includes(slug);
}

export function toggleWishlist(slug) {
  const list = getWishlist();
  const idx = list.indexOf(slug);
  if (idx > -1) list.splice(idx, 1);
  else list.push(slug);
  write(list);
  return list.includes(slug);
}

export function removeFromWishlist(slug) {
  write(getWishlist().filter((s) => s !== slug));
}
