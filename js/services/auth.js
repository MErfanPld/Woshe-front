/* =========================================================
   احراز هویت نمایشی (سمت کلاینت)
   ========================================================= */
const USER_KEY = 'woshe.user.v1';
const PROFILE_KEY = 'woshe.profile.v1';

function read(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

export function getUser() {
  return read(USER_KEY, null);
}

export function isAuthenticated() {
  return Boolean(getUser());
}

export function registerUser(payload) {
  const user = {
    name: payload.name || '',
    mobile: payload.mobile || '',
    email: payload.email || '',
    demo: true,
    at: Date.now()
  };
  write(USER_KEY, user);
  write(PROFILE_KEY, {
    firstName: payload.name?.split(' ')[0] || '',
    lastName: payload.name?.split(' ').slice(1).join(' ') || '',
    mobile: payload.mobile || '',
    email: payload.email || '',
    birthDate: ''
  });
  return user;
}

export function loginUser(mobile, name = '') {
  const existing = getUser();
  const user = existing || { name: name || 'کاربر وشه', mobile, demo: true, at: Date.now() };
  write(USER_KEY, user);
  if (!read(PROFILE_KEY, null)) {
    write(PROFILE_KEY, {
      firstName: (user.name || '').split(' ')[0] || '',
      lastName: (user.name || '').split(' ').slice(1).join(' ') || '',
      mobile,
      email: '',
      birthDate: ''
    });
  }
  return user;
}

export function logout() {
  try {
    localStorage.removeItem(USER_KEY);
  } catch {
    /* ignore */
  }
}

export function getProfile() {
  return read(PROFILE_KEY, {
    firstName: '',
    lastName: '',
    mobile: '',
    email: '',
    birthDate: ''
  });
}

export function updateProfile(data) {
  const current = getProfile();
  const next = { ...current, ...data };
  write(PROFILE_KEY, next);
  const user = getUser();
  if (user) {
    write(USER_KEY, { ...user, name: `${next.firstName} ${next.lastName}`.trim() || user.name });
  }
  return next;
}
