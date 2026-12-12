'use client';

import {
  ArrowUpRight,
  Briefcase,
  Clock,
  Code2,
  Headphones,
  Layers,
  Megaphone,
  Wallet,
} from 'lucide-react';
import { useState } from 'react';
import { useLang } from '@/lib/i18n';
import { QuizCardItem, StartQuizModal } from './StartQuizModal';

const categoryStyle: Record<string, { icon: React.ComponentType<{ className?: string }>; badge: string }> = {
  tech: { icon: Code2, badge: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20' },
  business: { icon: Briefcase, badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' },
  marketing: { icon: Megaphone, badge: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20' },
  finance: { icon: Wallet, badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' },
  english: { icon: Headphones, badge: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20' },
};

const levelBadge: Record<string, string> = {
  Pemula: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  Menengah: 'bg-amber-400/15 text-amber-600 dark:text-amber-300 border-amber-400/30',
  Lanjutan: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
};

export function KatalogClient({ quizzes }: { quizzes: QuizCardItem[] }) {
  const { t } = useLang();
  const [selectedQuiz, setSelectedQuiz] = useState<QuizCardItem | null>(null);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {quizzes.map((quiz) => {
          const style = categoryStyle[quiz.categorySlug] ?? {
            icon: Layers,
            badge: 'bg-slate-500/10 text-slate-600 dark:text-slate-300 border-slate-500/20',
          };
          const Icon = style.icon;
          const lvlClass = levelBadge[quiz.level] ?? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 border-transparent';

          return (
            <button
              key={quiz.id}
              type="button"
              onClick={() => setSelectedQuiz(quiz)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 text-left transition duration-200 hover:-translate-y-0.5 hover:border-blue-500/50 hover:shadow-md dark:border-slate-800/80 dark:bg-slate-900/60 dark:hover:border-amber-400/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold ${style.badge}`}>
                    <Icon className="h-3.5 w-3.5" />
                    <span>{quiz.categoryName}</span>
                  </span>
                  <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${lvlClass}`}>
                    {quiz.level}
                  </span>
                </div>

                <h3 className="mt-3.5 text-base font-bold leading-snug text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-amber-300">
                  {quiz.title}
                </h3>

                {quiz.description ? (
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {quiz.description}
                  </p>
                ) : null}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-amber-500" />
                  <span>{Math.ceil(quiz.duration_seconds / 60)} {t.minutes}</span>
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-blue-600 transition group-hover:translate-x-0.5 dark:text-amber-400">
                  <span>{t.startBtn}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <StartQuizModal quiz={selectedQuiz} onClose={() => setSelectedQuiz(null)} />
    </>
  );
}
