'use client';

import {
  ArrowDown,
  Award,
  CheckCircle2,
  Clock,
  Compass,
  PlayCircle,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { useLang } from '@/lib/i18n';

export function HeroSection() {
  const { t } = useLang();

  const steps = [
    {
      num: '01',
      title: t.flow1Title.replace(/^01 • /, ''),
      desc: 'Pilih dari 5 jalur skill industri (Tech, Business, Marketing, Finance, atau English).',
      icon: Compass,
      accent: 'text-amber-500 bg-amber-400/10 border-amber-400/25',
    },
    {
      num: '02',
      title: t.flow2Title.replace(/^02 • /, ''),
      desc: 'Isi nama singkat lewat pop-up, lalu selesaikan soal teks, kode, atau audio dalam 5 menit.',
      icon: PlayCircle,
      accent: 'text-blue-500 bg-blue-500/10 border-blue-500/25',
    },
    {
      num: '03',
      title: t.flow3Title.replace(/^03 • /, ''),
      desc: 'Langsung terima skor, evaluasi kesiapan, pembahasan tiap soal, serta jalur kelas VINIX7.',
      icon: Rocket,
      accent: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/25',
    },
  ];

  return (
    <>
      <section
        id="beranda"
        className="scroll-mt-24 relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-12 dark:border-slate-800/80 dark:bg-slate-900/70"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-600/15 blur-3xl dark:bg-blue-500/20" />
        <div className="pointer-events-none absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl" />

        <div className="relative mx-auto max-w-3xl space-y-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold text-amber-600 dark:text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t.heroBadge}</span>
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {t.heroTitle1}{' '}
            <span className="bg-gradient-to-r from-blue-600 to-amber-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-amber-300">
              {t.heroTitle2}
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {t.heroSub}
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              {t.tagFree}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-amber-500" />
              {t.tagTime}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Award className="h-4 w-4 text-blue-500" />
              {t.tagScore}
            </span>
          </div>

          <div className="pt-2">
            <a
              href="#katalog"
              className="inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-7 py-3.5 text-sm font-extrabold text-slate-950 shadow-md transition hover:-translate-y-0.5 hover:bg-amber-300"
            >
              <span>Pilih Jalur & Mulai Cek Skill</span>
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="cara-kerja" className="scroll-mt-24 space-y-4">
        <div>
          <h2 className="text-lg font-extrabold tracking-tight sm:text-xl">
            Cara Kerja Skill Check
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tiga langkah singkat dari cek kemampuan sampai rekomendasi kelas
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800/80 dark:bg-slate-900/60"
              >
                <div className="flex items-center justify-between">
                  <span className={`inline-flex rounded-xl border p-2.5 ${s.accent}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-extrabold tracking-widest text-slate-400">
                    LANGKAH {s.num}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
