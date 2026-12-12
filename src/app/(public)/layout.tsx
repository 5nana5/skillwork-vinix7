'use client';

import { Moon, Sun } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LanguageProvider } from '@/lib/i18n';

function NavbarContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [light, setLight] = useState(() =>
    typeof window !== 'undefined'
      ? localStorage.getItem('skillwork-theme') === 'light'
      : false
  );
  const [activeSection, setActiveSection] = useState('beranda');
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', !light);
  }, [light]);

  useEffect(() => {
    if (pathname !== '/') return;
    const ids = ['beranda', 'cara-kerja', 'katalog', 'tentang'];
    const onScroll = () => {
      const pos = window.scrollY + 180;
      let current = 'beranda';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && pos >= el.offsetTop) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const toggleTheme = () => {
    const nextLight = !light;
    setLight(nextLight);
    localStorage.setItem('skillwork-theme', nextLight ? 'light' : 'dark');
    document.documentElement.classList.toggle('dark', !nextLight);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (pathname === '/') {
      e.preventDefault();
      setActiveSection(id);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navItems = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'cara-kerja', label: 'Cara Kerja' },
    { id: 'katalog', label: 'Katalog' },
    { id: 'tentang', label: 'Tentang' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-amber-400 selection:text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
        <div className="mx-auto grid max-w-6xl grid-cols-2 items-center gap-4 px-4 py-3 md:grid-cols-3">
          <div className="flex items-center">
            <Link
              href="/#beranda"
              onClick={(e) => handleNavClick(e, 'beranda')}
              className="flex items-center gap-2.5"
            >
              {!logoError ? (
                <span className="inline-flex items-center rounded-lg bg-white px-2 py-1 shadow-xs ring-1 ring-slate-200/80">
                  <img
                    src="/logo-vinix7.png"
                    alt="VINIX7"
                    onError={() => setLogoError(true)}
                    className="h-4 w-auto object-contain"
                  />
                </span>
              ) : (
                <span className="rounded-lg bg-blue-700 px-2 py-0.5 text-xs font-extrabold tracking-tight text-white">
                  VINIX<span className="text-amber-400">7</span>
                </span>
              )}
              <span className="h-4 w-px bg-slate-300 dark:bg-slate-700" />
              <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
                Skill<span className="text-amber-500 dark:text-amber-400">Work</span>
              </span>
            </Link>

          </div>
          <nav aria-label="Menu utama" className="hidden items-center justify-center gap-1 text-sm md:flex">
              {navItems.map((item) => {
                const isActive = pathname === '/' && activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`/#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`whitespace-nowrap rounded-lg px-3 py-1.5 transition ${
                      isActive
                        ? 'bg-blue-600/10 font-semibold text-blue-600 dark:bg-amber-400/15 dark:text-amber-400'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Ganti tema tampilan"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100/70 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-200/70 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {light ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5 text-amber-400" />}
              <span>{light ? 'Terang' : 'Gelap'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <NavbarContent>{children}</NavbarContent>
    </LanguageProvider>
  );
}
