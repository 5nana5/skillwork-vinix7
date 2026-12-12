'use client';

import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Headphones,
  Layers,
  Megaphone,
  Wallet,
} from 'lucide-react';
import Link from 'next/link';
import { useLang } from '@/lib/i18n';
import { KatalogClient } from './KatalogClient';
import { QuizCardItem } from './StartQuizModal';

type CategoryItem = { id: string; name: string; slug: string };

const categoryMeta: Record<
  string,
  { icon: React.ComponentType<{ className?: string }>; badge: string; description: string }
> = {
  tech: {
    icon: Code2,
    badge: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    description: 'Logika ngoding, query database, & jebakan bug harian.',
  },
  business: {
    icon: Briefcase,
    badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    description: 'Validasi ide produk, prioritas fitur, & strategi tim.',
  },
  marketing: {
    icon: Megaphone,
    badge: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    description: 'Funnel campaign, metrik konversi, & baca audiens.',
  },
  finance: {
    icon: Wallet,
    badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    description: 'Arus kas, margin profit, & hitungan bisnis praktis.',
  },
  english: {
    icon: Headphones,
    badge: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
    description: 'Listening voice note kantor & komunikasi kerja.',
  },
};

export function KatalogSection({
  categories,
  quizzes,
  kategori,
  q,
}: {
  categories: CategoryItem[];
  quizzes: QuizCardItem[];
  kategori: string;
  q: string;
}) {
  const { t } = useLang();

  return (
    <section id="katalog" className="scroll-mt-24 space-y-8">
      <div className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-lg font-extrabold tracking-tight sm:text-xl">{t.tracksTitle}</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.tracksSub}</p>
          </div>
          {kategori ? (
            <Link href="/#katalog" className="text-xs font-semibold text-blue-600 hover:underline dark:text-amber-400">
              {t.resetTrack}
            </Link>
          ) : null}
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((cat) => {
            const meta = categoryMeta[cat.slug] ?? {
              icon: Layers,
              badge: 'bg-slate-500/10 text-slate-600 dark:text-slate-300 border-slate-500/20',
              description: 'Latihan pemahaman konsep dasar.',
            };
            const Icon = meta.icon;
            const active = kategori === cat.slug;
            const href = q
              ? `/?kategori=${cat.slug}&q=${encodeURIComponent(q)}#katalog`
              : `/?kategori=${cat.slug}#katalog`;

            return (
              <Link
                key={cat.id}
                href={href}
                className={`group rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 ${
                  active
                    ? 'border-blue-600 bg-blue-600/5 shadow-sm dark:border-amber-400 dark:bg-amber-400/10'
                    : 'border-slate-200/80 bg-white hover:border-slate-300 dark:border-slate-800/80 dark:bg-slate-900/50 dark:hover:border-slate-700'
                }`}
              >
                <div className={`inline-flex rounded-xl border p-2.5 ${meta.badge}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-3.5 flex items-center justify-between">
                  <h3 className="text-sm font-bold">{cat.name}</h3>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-500 dark:group-hover:text-amber-400" />
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {meta.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-extrabold tracking-tight sm:text-xl">
            {t.quizzesTitle} <span className="text-slate-400">({quizzes.length})</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.quizzesSub}</p>
        </div>

        {quizzes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/50 p-8 text-center dark:border-slate-800 dark:bg-slate-900/30">
            <p className="text-sm text-slate-600 dark:text-slate-400">{t.emptyQuiz}</p>
            {(kategori || q) ? (
              <Link
                href="/#katalog"
                className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
              >
                {t.showAll}
              </Link>
            ) : null}
          </div>
        ) : (
          <KatalogClient quizzes={quizzes} />
        )}
      </div>
    </section>
  );
}
