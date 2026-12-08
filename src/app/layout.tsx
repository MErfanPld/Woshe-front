import type { Metadata } from 'next';
import { Vazirmatn, Maven_Pro } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PWARegister from '@/components/PWARegister';
import RevealObserver from '@/components/RevealObserver';
import ThemeSetter from '@/components/ThemeSetter';

const vazir = Vazirmatn({ subsets: ['arabic'], variable: '--font-vazir', display: 'swap' });
const maven = Maven_Pro({ subsets: ['latin'], variable: '--font-maven', display: 'swap' });

export const metadata: Metadata = {
  title: 'استودیو گل وشه - Woshe',
  description: 'سفارش آنلاین گل در تهران',
  manifest: '/manifest.json',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={`${vazir.variable} ${maven.variable}`}>
      <body className="theme-light">
        <ThemeSetter />
        <RevealObserver />
        <PWARegister />
        <div className="site-header" id="site-header"><Header /></div>
        <main id="app" className="site-main">{children}</main>
        <div id="site-footer"><Footer /></div>
      </body>
    </html>
  );
}
