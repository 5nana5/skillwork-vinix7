'use client';

import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Flame,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import Link from 'next/link';
import { useLang } from '@/lib/i18n';

export type ReviewItem = {
  questionId: string;
  questionText: string;
  selected: string | null;
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  isCorrect: boolean;
  explanation: string | null;
};

export type ResultData = {
  participantName: string;
  origin: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  verdict: string;
  lmsUrl: string;
  review: ReviewItem[];
};

type Props = {
  result: ResultData;
  onRetry: () => void;
};

export function QuizResult({
  result,
  onRetry,
}: Props) {
  const {
    participantName,
    origin,
    score,
    correctCount,
    totalQuestions,
    lmsUrl,
    review,
  } = result;
  useLang();
  const isHigh = score >= 80;
  const isMid = score >= 60 && score < 80;

  const badgeText = isHigh
    ? 'Siap Masuk Industri'
    : isMid
      ? 'Hampir Siap • Tinggal Poles Sedikit'
      : 'Terus Gas Latihan • Kamu Pasti Bisa!';

  const headline = isHigh
    ? `Keren banget, ${participantName}!`
    : `Semangat terus, ${participantName}!`;

  const subMessage = isHigh
    ? 'Pondasi kompetensimu sudah solid. Kamu siap lanjut ke pembelajaran intensif di LMS VINIX7.'
    : 'Skor awal ini jadi peta belajarmu. Cek pembahasan di bawah lalu coba ulang lagi—progres dimulai dari langkah pertama!';

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div
        className={`animate-pop-in relative overflow-hidden rounded-3xl border p-6 shadow-sm sm:p-8 ${
          isHigh
            ? 'border-amber-400/50 bg-gradient-to-br from-amber-400/15 via-white to-blue-600/10 dark:from-amber-400/15 dark:via-slate-900 dark:to-blue-600/15'
            : 'border-blue-500/30 bg-gradient-to-br from-blue-600/10 via-white to-slate-100/50 dark:from-blue-600/15 dark:via-slate-900 dark:to-slate-900'
        }`}
      >
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            {isHigh ? (
              <div className="animate-trophy-pop flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-slate-950 shadow-md">
                <Trophy className="h-8 w-8" />
              </div>
            ) : (
              <div className="animate-gentle-nudge flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-600 ring-1 ring-blue-500/30 dark:bg-blue-500/20 dark:text-blue-400">
                <Flame className="h-8 w-8" />
              </div>
            )}

            <div className="space-y-1.5">
              <div
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-bold ${
                  isHigh
                    ? 'bg-amber-400/20 text-amber-700 dark:text-amber-300'
                    : 'bg-blue-600/15 text-blue-700 dark:text-blue-300'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{badgeText}</span>
              </div>

              <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">{headline}</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {participantName} • {origin}
              </p>
              <p className="max-w-lg pt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {subMessage}
              </p>
            </div>
          </div>

          <div className="shrink-0 rounded-2xl border border-slate-200/80 bg-white/90 px-5 py-3.5 text-center dark:border-slate-800 dark:bg-slate-950/80">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Skor Akhir
            </div>
            <div
              className={`text-4xl font-extrabold tracking-tight ${
                isHigh ? 'text-amber-500 dark:text-amber-400' : 'text-blue-600 dark:text-blue-400'
              }`}
            >
              {score}
            </div>
            <div className="mt-0.5 text-xs text-slate-500">
              {correctCount}/{totalQuestions} benar
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-200/70 pt-5 dark:border-slate-800">
          <a
            href={lmsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-amber-300"
          >
            <span>Lanjut ke LMS VINIX7</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Ulangi Kuis</span>
          </button>
          <Link
            href="/#katalog"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Pilih Kuis Lain</span>
          </Link>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-base font-extrabold tracking-tight">
          Pembahasan Jawaban
        </h2>
        {review.map((r, idx) => (
          <div
            key={r.questionId}
            className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800/80 dark:bg-slate-900/60"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="text-sm font-semibold">
                {idx + 1}. {r.questionText}
              </div>
              {r.isCorrect ? (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Benar
                </span>
              ) : (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-rose-500/10 px-2.5 py-0.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
                  <XCircle className="h-3.5 w-3.5" />
                  Kurang Tepat
                </span>
              )}
            </div>
            <div className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              Jawabanmu:{' '}
              <strong className="text-slate-900 dark:text-white">{r.selected ?? '-'}</strong> •{' '}
              Kunci:{' '}
              <strong className="text-emerald-600 dark:text-emerald-400">{r.correctAnswer}</strong>
            </div>
            {r.explanation ? (
              <p className="mt-2 rounded-xl bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-600 dark:bg-slate-950/70 dark:text-slate-300">
                {r.explanation}
              </p>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
