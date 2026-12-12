'use client';

import {
  BarChart3,
  BookOpen,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Sun,
  UserCheck,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createBrowserSupabase } from '@/lib/supabase/client';

export default function MentorPanelLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() =>
    typeof window !== 'undefined'
      ? localStorage.getItem('skillwork-theme') !== 'light'
      : true
  );
  const [mentorEmail, setMentorEmail] = useState('Mentor VINIX7');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);

    const supabase = createBrowserSupabase();
    supabase.auth.getUser().then(({ data }) => {
      if (data.user?.email) setMentorEmail(data.user.email);
    });
  }, [darkMode]);

  const toggleDark = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem('skillwork-theme', next ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', next);
  };

  const handleLogout = async () => {
    const supabase = createBrowserSupabase();
    await supabase.auth.signOut();
    router.push('/mentor/login');
    router.refresh();
  };

  const navItems = [
    { href: '/mentor', label: 'Ringkasan', icon: LayoutDashboard, active: pathname === '/mentor' },
    { href: '/mentor/kuis', label: 'Paket Kuis & Soal', icon: BookOpen, active: pathname.startsWith('/mentor/kuis') },
    { href: '/mentor/hasil', label: 'Hasil Peserta', icon: BarChart3, active: pathname.startsWith('/mentor/hasil') },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white p-5 transition-transform lg:static dark:border-slate-800 dark:bg-slate-900 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between">
          <Link href="/mentor" className="flex items-center gap-2.5">
            <span className="inline-flex items-center rounded-lg bg-white px-2 py-1 shadow-xs ring-1 ring-slate-200/80">
              <img src="/logo-vinix7.png" alt="VINIX7" className="h-4 w-auto object-contain" />
            </span>
            <span className="h-4 w-px bg-slate-300 dark:bg-slate-700" />
            <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
              Skill<span className="text-amber-500 dark:text-amber-400">Work</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Tutup navigasi"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="mt-7 flex-1 space-y-1.5 text-sm">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 transition ${
                  item.active
                    ? 'bg-blue-600 font-semibold text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <UserCheck className="h-3.5 w-3.5" />
              <span>Mentor Terverifikasi</span>
            </div>
            <div className="mt-1 truncate text-xs text-slate-600 dark:text-slate-300">{mentorEmail}</div>
          </div>

          <Link
            href="/"
            className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <span>Lihat Halaman Publik</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-500/20 dark:text-rose-400"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      <div className="relative flex flex-1 flex-col overflow-x-hidden overflow-y-auto">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white/85 px-4 py-3 backdrop-blur md:px-6 dark:border-slate-800 dark:bg-slate-900/85">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Buka navigasi"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Menu className="h-4 w-4" />
            </button>
            <h1 className="text-sm font-bold">Dashboard Mentor</h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleDark}
              aria-label="Ganti tema tampilan"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100/70 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-200/70 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {darkMode ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{darkMode ? 'Gelap' : 'Terang'}</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              aria-label="Keluar akun"
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl p-4 pb-20 md:p-6 md:pb-8">{children}</main>
      </div>
    </div>
  );
}
