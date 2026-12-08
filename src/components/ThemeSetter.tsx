'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export default function ThemeSetter() {
  const pathname = usePathname();
  useEffect(() => {
    const theme = pathname === '/' ? 'theme-dark' : 'theme-light';
    document.body.classList.remove('theme-dark', 'theme-light');
    document.body.classList.add(theme);
  }, [pathname]);
  return null;
}
