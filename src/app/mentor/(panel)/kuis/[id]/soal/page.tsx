'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { createBrowserSupabase } from '@/lib/supabase/client';
import { ConfirmDialog, ToastBanner } from '../../../MentorFeedback';
import { QuestionList, QuestionRow } from './QuestionList';

export default function MentorQuestionsPage() {
  const { id } = useParams<{ id: string }>();
  const [quizTitle, setQuizTitle] = useState('');
  const [questions, setQuestions] = useState<QuestionRow[]>([]);
  const [saving, setSaving] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [questionText, setQuestionText] = useState('');
  const [codeSnippet, setCodeSnippet] = useState('');
  const [questionImage, setQuestionImage] = useState<File | null>(null);
  const [questionAudio, setQuestionAudio] = useState<File | null>(null);
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [optAAudio, setOptAAudio] = useState<File | null>(null);
  const [optBAudio, setOptBAudio] = useState<File | null>(null);
  const [optCAudio, setOptCAudio] = useState<File | null>(null);
  const [optDAudio, setOptDAudio] = useState<File | null>(null);
  const [correctAnswer, setCorrectAnswer] = useState<'A' | 'B' | 'C' | 'D'>('A');
  const [explanation, setExplanation] = useState('');

  const [toast, setToast] = useState<string | null>(null);
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<QuestionRow | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const loadData = useCallback(async () => {
    const supabase = createBrowserSupabase();
    const [{ data: quiz }, { data: qs }] = await Promise.all([
      supabase.from('quizzes').select('title').eq('id', id).single(),
      supabase
        .from('questions')
        .select('id, question_text, code_snippet, question_image_url, question_audio_url, option_a, option_b, option_c, option_d, correct_answer, explanation')
        .eq('quiz_id', id)
        .order('sort_order')
        .order('created_at'),
    ]);
    setQuizTitle(quiz?.title ?? '');
    setQuestions((qs as QuestionRow[]) ?? []);
  }, [id]);

  useEffect(() => {
    void Promise.resolve().then(loadData);
  }, [loadData]);

  const resetForm = () => {
    setEditingId(null);
    setQuestionText('');
    setCodeSnippet('');
    setQuestionImage(null);
    setQuestionAudio(null);
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    setOptAAudio(null);
    setOptBAudio(null);
    setOptCAudio(null);
    setOptDAudio(null);
    setCorrectAnswer('A');
    setExplanation('');
  };

  const uploadMedia = async (file: File | null, folder: string): Promise<string | null> => {
    if (!file) return null;
    const supabase = createBrowserSupabase();
    const ext = file.name.split('.').pop() || 'bin';
    const path = `${folder}/${id}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
    const { error } = await supabase.storage.from('quiz-audio').upload(path, file, { upsert: true });
    if (error) {
      throw new Error(`Gagal mengunggah ${file.name}: ${error.message}`);
    }
    return supabase.storage.from('quiz-audio').getPublicUrl(path).data.publicUrl;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;
    setConfirmSaveOpen(true);
  };

  const executeSave = async () => {
    setConfirmSaveOpen(false);
    setSaving(true);

    try {
      const [qImageUrl, qAudioUrl, aUrl, bUrl, cUrl, dUrl] = await Promise.all([
        uploadMedia(questionImage, 'images'),
        uploadMedia(questionAudio, 'audio'),
        uploadMedia(optAAudio, 'audio'),
        uploadMedia(optBAudio, 'audio'),
        uploadMedia(optCAudio, 'audio'),
        uploadMedia(optDAudio, 'audio'),
      ]);

      const supabase = createBrowserSupabase();
      const basePayload: Record<string, unknown> = {
        question_text: questionText.trim(),
        code_snippet: codeSnippet.trim() || null,
        option_a: optA.trim() || (optAAudio ? 'Opsi A (Audio)' : ''),
        option_b: optB.trim() || (optBAudio ? 'Opsi B (Audio)' : ''),
        option_c: optC.trim() || (optCAudio ? 'Opsi C (Audio)' : ''),
        option_d: optD.trim() || (optDAudio ? 'Opsi D (Audio)' : ''),
        correct_answer: correctAnswer,
        explanation: explanation.trim() || null,
      };
      if (qImageUrl) basePayload.question_image_url = qImageUrl;
      if (qAudioUrl) basePayload.question_audio_url = qAudioUrl;
      if (aUrl) basePayload.option_a_audio_url = aUrl;
      if (bUrl) basePayload.option_b_audio_url = bUrl;
      if (cUrl) basePayload.option_c_audio_url = cUrl;
      if (dUrl) basePayload.option_d_audio_url = dUrl;

      const { error } = editingId
        ? await supabase.from('questions').update(basePayload).eq('id', editingId)
        : await supabase.from('questions').insert({
            ...basePayload,
            quiz_id: id,
            sort_order: questions.length + 1,
          });

      if (error) throw new Error(error.message);

      showToast(editingId ? 'Perubahan soal berhasil disimpan.' : 'Soal baru berhasil ditambahkan.');
      resetForm();
      await loadData();
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Gagal menyimpan soal.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (q: QuestionRow) => {
    setEditingId(q.id);
    setQuestionText(q.question_text);
    setCodeSnippet(q.code_snippet ?? '');
    setOptA(q.option_a);
    setOptB(q.option_b);
    setOptC(q.option_c);
    setOptD(q.option_d);
    setCorrectAnswer(q.correct_answer);
    setExplanation(q.explanation ?? '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const executeDelete = async () => {
    if (!deleteTarget) return;
    const supabase = createBrowserSupabase();
    await supabase.from('questions').delete().eq('id', deleteTarget.id);
    setDeleteTarget(null);
    showToast('Soal berhasil dihapus.');
    loadData();
  };

  const handleDownloadTemplate = () => {
    const sample = [
      'pertanyaan;opsi_a;opsi_b;opsi_c;opsi_d;kunci;pembahasan',
      'Contoh pertanyaan pilihan ganda?;Pilihan A;Pilihan B;Pilihan C;Pilihan D;B;Penjelasan singkat jawaban benar.',
    ].join('\n');
    const blob = new Blob([sample], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'template-soal-skillwork.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCsvImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const lines = text.split(/\r?\n/).filter((l) => l.trim());
    if (lines.length < 2) return;

    const rows = lines
      .slice(1)
      .map((line, idx) => {
        const cols = line.split(';').length >= 6 ? line.split(';') : line.split(',');
        const [qText, a, b, c, d, key, exp = ''] = cols.map((v) => v.trim().replace(/^"|"$/g, ''));
        const cleanKey = ['A', 'B', 'C', 'D'].includes(key?.toUpperCase()) ? key.toUpperCase() : 'A';
        return {
          quiz_id: id,
          question_text: qText,
          option_a: a || '-',
          option_b: b || '-',
          option_c: c || '-',
          option_d: d || '-',
          correct_answer: cleanKey,
          explanation: exp || null,
          sort_order: questions.length + idx + 1,
        };
      })
      .filter((r) => r.question_text);

    if (rows.length > 0) {
      const supabase = createBrowserSupabase();
      await supabase.from('questions').insert(rows);
      showToast(`${rows.length} soal berhasil diimpor.`);
      loadData();
    }
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href="/mentor/kuis"
            className="cursor-pointer text-xs font-semibold text-blue-600 underline-offset-2 hover:underline dark:text-amber-400"
          >
            ← Kembali ke Paket Kuis
          </Link>
          <h1 className="mt-1 text-lg font-bold">
            Soal: {quizTitle}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadTemplate}
            className="cursor-pointer rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 underline-offset-2 transition hover:bg-blue-100 hover:underline dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-950"
          >
            Unduh Template CSV
          </button>
          <label className="cursor-pointer rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 underline-offset-2 transition hover:bg-blue-100 hover:underline dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-950">
            Impor CSV Soal
            <input type="file" accept=".csv" onChange={handleCsvImport} className="hidden" />
          </label>
        </div>
      </div>

      <form onSubmit={handleFormSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold">
            {editingId ? 'Edit Soal Pilihan Ganda' : 'Tambah Soal Pilihan Ganda'}
          </h2>
          {editingId ? (
            <button
              type="button"
              onClick={resetForm}
              className="cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium text-slate-500 underline hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Batal edit
            </button>
          ) : null}
        </div>

        <div>
          <label className="block text-xs font-semibold">Pertanyaan</label>
          <textarea rows={2} required value={questionText} onChange={(e) => setQuestionText(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700" />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold">Potongan kode opsional</label>
            <textarea rows={2} value={codeSnippet} onChange={(e) => setCodeSnippet(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 font-mono text-xs dark:border-slate-700" />
          </div>
          <div>
            <label className="block text-xs font-semibold">Gambar pertanyaan opsional</label>
            <input type="file" accept="image/*" onChange={(e) => setQuestionImage(e.target.files?.[0] ?? null)} className="mt-1 w-full cursor-pointer rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-700 underline-offset-2 transition hover:bg-amber-100 hover:underline dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300 dark:hover:bg-amber-950/50" />
          </div>
          <div>
            <label className="block text-xs font-semibold">Audio pertanyaan opsional</label>
            <input type="file" accept="audio/*" onChange={(e) => setQuestionAudio(e.target.files?.[0] ?? null)} className="mt-1 w-full cursor-pointer rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-700 underline-offset-2 transition hover:bg-amber-100 hover:underline dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300 dark:hover:bg-amber-950/50" />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {[
            { key: 'A', val: optA, setVal: setOptA, audio: optAAudio, setAudio: setOptAAudio },
            { key: 'B', val: optB, setVal: setOptB, audio: optBAudio, setAudio: setOptBAudio },
            { key: 'C', val: optC, setVal: setOptC, audio: optCAudio, setAudio: setOptCAudio },
            { key: 'D', val: optD, setVal: setOptD, audio: optDAudio, setAudio: setOptDAudio },
          ].map((o) => (
            <div key={o.key} className="space-y-2 rounded-xl border border-slate-200 p-3 dark:border-slate-800">
              <label className="block text-xs font-bold">Opsi {o.key}</label>
              <input type="text" required={!o.audio} value={o.val} onChange={(e) => o.setVal(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-1.5 text-sm dark:border-slate-700" />
              <input type="file" accept="audio/*" onChange={(e) => o.setAudio(e.target.files?.[0] ?? null)} className="w-full cursor-pointer rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-700 underline-offset-2 transition hover:bg-amber-100 hover:underline dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300 dark:hover:bg-amber-950/50" />
            </div>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold">Jawaban benar</label>
            <select value={correctAnswer} onChange={(e) => setCorrectAnswer(e.target.value as 'A' | 'B' | 'C' | 'D')} className="mt-1 w-full cursor-pointer rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950">
              {(['A', 'B', 'C', 'D'] as const).map((k) => (<option key={k} value={k}>{k}</option>))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold">Pembahasan opsional</label>
            <input type="text" value={explanation} onChange={(e) => setExplanation(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700" />
          </div>
        </div>

        <button type="submit" disabled={saving} className="cursor-pointer rounded-xl bg-blue-600 px-5 py-2 text-sm font-bold text-white transition hover:bg-blue-500 disabled:opacity-50">
          {saving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan Soal' : 'Tambah Soal'}
        </button>
      </form>

      <QuestionList questions={questions} onEdit={handleEdit} onDelete={setDeleteTarget} />

      <ConfirmDialog
        open={confirmSaveOpen}
        title={editingId ? 'Simpan Perubahan Soal?' : 'Tambahkan Soal Baru?'}
        message={
          editingId
            ? 'Perubahan pada soal ini akan langsung diperbarui.'
            : 'Soal pilihan ganda ini akan ditambahkan ke paket kuis.'
        }
        confirmLabel="Ya, Simpan"
        cancelLabel="Batal"
        onConfirm={executeSave}
        onCancel={() => setConfirmSaveOpen(false)}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        danger
        title="Hapus Soal?"
        message="Soal yang dihapus tidak dapat dikembalikan."
        confirmLabel="Ya, Hapus"
        cancelLabel="Batal"
        onConfirm={executeDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <ToastBanner message={toast} onClose={() => setToast(null)} />
    </div>
  );
}
