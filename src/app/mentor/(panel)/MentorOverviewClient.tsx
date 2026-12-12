'use client';

import {
  ArrowRight,
  Award,
  BookOpen,
  FileQuestion,
  FolderKanban,
  PlusCircle,
  Users,
} from 'lucide-react';
import Link from 'next/link';

export type AttemptSummary = {
  id: string;
  participant_name: string;
  origin: string;
  score: number;
  readiness_verdict: string;
  quizTitle: string;
};

export function MentorOverviewClient({
  catCount,
  quizCount,
  questionCount,
  attempts,
}: {
  catCount: number;
  quizCount: number;
  questionCount: number;
  attempts: AttemptSummary[];
}) {
  const total = attempts.length;
  const avgScore = total
    ? Math.round(attempts.reduce((acc, r) => acc + r.score, 0) / total)
    : 0;

  const readyCount = attempts.filter((r) => r.score >= 80).length;
  const almostCount = attempts.filter((r) => r.score >= 60 && r.score < 80).length;
  const needPracticeCount = attempts.filter((r) => r.score < 60).length;

  const readyPct = total ? Math.round((readyCount / total) * 100) : 0;
  const almostPct = total ? Math.round((almostCount / total) * 100) : 0;
  const practicePct = total ? Math.max(0, 100 - readyPct - almostPct) : 0;

  const conicGradient = total
    ? `conic-gradient(#10b981 0% ${readyPct}%, #fbbf24 ${readyPct}% ${readyPct + almostPct}%, #f43f5e ${readyPct + almostPct}% 100%)`
    : 'conic-gradient(#334155 0% 100%)';

  const stats = [
    { label: 'Kategori Skill', value: catCount, icon: FolderKanban, accent: 'border-l-4 border-l-blue-500', badge: 'bg-blue-500/10 text-blue-500' },
    { label: 'Paket Kuis', value: quizCount, icon: BookOpen, accent: 'border-l-4 border-l-amber-400', badge: 'bg-amber-400/10 text-amber-400' },
    { label: 'Bank Soal', value: questionCount, icon: FileQuestion, accent: 'border-l-4 border-l-purple-500', badge: 'bg-purple-500/10 text-purple-400' },
    { label: 'Total Pengguna', value: total, icon: Users, accent: 'border-l-4 border-l-emerald-500', badge: 'bg-emerald-500/10 text-emerald-400' },
    { label: 'Rata-rata Skor', value: avgScore, icon: Award, accent: 'border-l-4 border-l-rose-500', badge: 'bg-rose-500/10 text-rose-400' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-gradient-to-r from-blue-600/10 via-white to-amber-400/10 p-5 sm:flex-row sm:items-center dark:border-slate-800 dark:from-blue-600/20 dark:via-slate-900 dark:to-amber-400/10">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-amber-400">
            Ringkasan Evaluasi Publik
          </span>
          <h2 className="mt-1 text-xl font-extrabold tracking-tight">
            Pantau Pemetaan Kompetensi Pengguna VINIX7
          </h2>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
            Kelola paket soal pilihan ganda berbasis teks, kode, maupun audio dan unduh rekap hasil.
          </p>
        </div>

        <Link href="/mentor/kuis" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-xs underline-offset-2 transition hover:bg-amber-300 hover:underline">
          <PlusCircle className="h-4 w-4" />
          <span>Kelola Paket Kuis</span>
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/70 ${s.accent}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{s.label}</span>
                <span className={`rounded-lg p-1.5 ${s.badge}`}><Icon className="h-4 w-4" /></span>
              </div>
              <div className="mt-3 text-3xl font-extrabold tracking-tight">{s.value}</div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="text-sm font-bold">Grafik Kesiapan Pengguna</h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Proporsi capaian skor dari seluruh pengguna publik
          </p>

          <div className="mt-5 flex items-center gap-6">
            <div className="relative flex h-32 w-32 shrink-0 items-center justify-center rounded-full" style={{ background: conicGradient }}>
              <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-white text-center dark:bg-slate-900">
                <span className="text-lg font-extrabold">{total}</span>
                <span className="text-[10px] text-slate-400">Pengguna</span>
              </div>
            </div>

            <div className="flex-1 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-medium"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />Siap (≥ 80)</span>
                <span className="font-bold">{readyCount} ({readyPct}%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-medium"><span className="h-2.5 w-2.5 rounded-full bg-amber-400" />Hampir Siap (60–79)</span>
                <span className="font-bold">{almostCount} ({almostPct}%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-medium"><span className="h-2.5 w-2.5 rounded-full bg-rose-500" />Latihan Lagi (&lt; 60)</span>
                <span className="font-bold">{needPracticeCount} ({practicePct}%)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
            <h3 className="text-sm font-bold">Aktivitas Pengerjaan Terbaru</h3>
            <Link href="/mentor/hasil" className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-blue-600 underline-offset-2 transition hover:bg-blue-600/10 hover:underline dark:text-amber-400 dark:hover:bg-amber-400/10">
              <span>Semua Hasil &amp; CSV</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3">Pengguna</th>
                <th className="px-5 py-3">Paket Kuis</th>
                <th className="px-5 py-3">Skor</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {attempts.slice(0, 6).map((row) => (
                <tr key={row.id}>
                  <td className="px-5 py-3">
                    <div className="font-semibold">{row.participant_name}</div>
                    <div className="text-xs text-slate-500">{row.origin}</div>
                  </td>
                  <td className="px-5 py-3 text-xs">{row.quizTitle}</td>
                  <td className="px-5 py-3 font-extrabold text-blue-600 dark:text-amber-400">{row.score}</td>
                  <td className="px-5 py-3 text-xs">{row.readiness_verdict}</td>
                </tr>
              ))}
              {attempts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-8 text-center text-xs text-slate-500">
                    Belum ada pengguna yang mengerjakan kuis.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
