'use client';

import { useEffect, useState } from 'react';
import { createBrowserSupabase } from '@/lib/supabase/client';

type AttemptRow = {
  id: string;
  participant_name: string;
  origin: string;
  age: number | null;
  city_province: string | null;
  score: number;
  correct_count: number;
  total_questions: number;
  readiness_verdict: string;
  created_at: string;
  quiz_id: string;
  quizzes: { title: string } | { title: string }[];
};

export default function MentorResultsPage() {
  const [attempts, setAttempts] = useState<AttemptRow[]>([]);
  const [quizzes, setQuizzes] = useState<{ id: string; title: string }[]>([]);
  const [selectedQuiz, setSelectedQuiz] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const supabase = createBrowserSupabase();
      const [{ data: qz }, { data: att }] = await Promise.all([
        supabase.from('quizzes').select('id, title').order('title'),
        supabase
          .from('quiz_attempts')
          .select('id, participant_name, origin, age, city_province, score, correct_count, total_questions, readiness_verdict, created_at, quiz_id, quizzes(title)')
          .order('created_at', { ascending: false }),
      ]);
      setQuizzes(qz ?? []);
      setAttempts((att as AttemptRow[]) ?? []);
      setLoading(false);
    };
    load();
  }, []);

  const filtered = selectedQuiz
    ? attempts.filter((a) => a.quiz_id === selectedQuiz)
    : attempts;

  const exportCsv = () => {
    const header = ['Nama Pengguna', 'Asal Instansi', 'Umur', 'Kota / Provinsi', 'Paket Kuis', 'Benar', 'Total Soal', 'Skor', 'Status Kesiapan', 'Waktu'];
    const lines = filtered.map((r) => {
      const q = Array.isArray(r.quizzes) ? r.quizzes[0] : r.quizzes;
      return [
        r.participant_name,
        r.origin,
        r.age ?? '-',
        r.city_province ?? '-',
        q?.title ?? '-',
        r.correct_count,
        r.total_questions,
        r.score,
        r.readiness_verdict,
        new Date(r.created_at).toLocaleString('id-ID'),
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(',');
    });
    const csv = [header.join(','), ...lines].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rekap-hasil-skillwork-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <select
          value={selectedQuiz}
          onChange={(e) => setSelectedQuiz(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        >
          <option value="">Semua paket kuis</option>
          {quizzes.map((q) => (
            <option key={q.id} value={q.id}>{q.title}</option>
          ))}
        </select>

        <button
          type="button"
          onClick={exportCsv}
          disabled={filtered.length === 0}
          className="cursor-pointer rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white underline-offset-2 transition hover:bg-blue-500 hover:underline disabled:cursor-not-allowed disabled:opacity-40"
        >
          Ekspor CSV ({filtered.length})
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3">Pengguna</th>
              <th className="px-4 py-3">Paket Kuis</th>
              <th className="px-4 py-3">Benar</th>
              <th className="px-4 py-3">Skor</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {loading ? (
              <tr><td colSpan={5} className="px-4 py-6 text-center text-slate-500">Memuat...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-6 text-center text-slate-500">Belum ada data hasil pengguna.</td></tr>
            ) : (
              filtered.map((r) => {
                const q = Array.isArray(r.quizzes) ? r.quizzes[0] : r.quizzes;
                return (
                  <tr key={r.id}>
                    <td className="px-4 py-3">
                      <div className="font-semibold">{r.participant_name}</div>
                      <div className="text-xs text-slate-500">{r.origin}</div>
                      <div className="text-xs text-slate-500">
                        {r.age ?? '-'} tahun · {r.city_province ?? '-'}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs">{q?.title ?? '-'}</td>
                    <td className="px-4 py-3 text-xs">{r.correct_count}/{r.total_questions}</td>
                    <td className="px-4 py-3 font-extrabold text-blue-600 dark:text-amber-400">{r.score}</td>
                    <td className="px-4 py-3 text-xs">{r.readiness_verdict}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
