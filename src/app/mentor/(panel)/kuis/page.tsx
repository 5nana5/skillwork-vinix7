'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { createBrowserSupabase } from '@/lib/supabase/client';
import { ConfirmDialog, ToastBanner } from '../MentorFeedback';

type Category = { id: string; name: string };
type QuizRow = {
  id: string;
  title: string;
  description: string | null;
  slug: string;
  level: string;
  duration_seconds: number;
  is_published: boolean;
  category_id: string;
  categories: { name: string } | { name: string }[];
  questions: { count: number }[];
};

export default function MentorQuizzesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [quizzes, setQuizzes] = useState<QuizRow[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [categoryId, setCategoryId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [level, setLevel] = useState('Pemula');
  const [durationMinutes, setDurationMinutes] = useState(5);
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  const [toast, setToast] = useState<string | null>(null);
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<QuizRow | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const loadData = useCallback(async () => {
    const supabase = createBrowserSupabase();
    const [{ data: cats }, { data: qz }] = await Promise.all([
      supabase.from('categories').select('id, name').order('name'),
      supabase
        .from('quizzes')
        .select('id, title, description, slug, level, duration_seconds, is_published, category_id, categories(name), questions(count)')
        .order('created_at', { ascending: false }),
    ]);
    setCategories(cats ?? []);
    if (!categoryId && cats?.[0]) setCategoryId(cats[0].id);
    setQuizzes((qz as QuizRow[]) ?? []);
    setLoading(false);
  }, [categoryId]);

  useEffect(() => {
    void Promise.resolve().then(loadData);
  }, [loadData]);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setLevel('Pemula');
    setDurationMinutes(5);
    setIsPublished(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !categoryId) return;
    setConfirmSaveOpen(true);
  };

  const executeSave = async () => {
    setConfirmSaveOpen(false);
    setSaving(true);
    const supabase = createBrowserSupabase();

    const payload = {
      category_id: categoryId,
      title: title.trim(),
      description: description.trim() || null,
      level,
      duration_seconds: durationMinutes * 60,
      is_published: isPublished,
    };

    if (editingId) {
      await supabase.from('quizzes').update(payload).eq('id', editingId);
      showToast('Perubahan paket kuis berhasil disimpan.');
    } else {
      const slug =
        title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') +
        '-' +
        Math.random().toString(36).slice(2, 7);
      await supabase.from('quizzes').insert({ ...payload, slug });
      showToast('Paket kuis baru berhasil ditambahkan.');
    }

    resetForm();
    setSaving(false);
    loadData();
  };

  const handleEdit = (q: QuizRow) => {
    setEditingId(q.id);
    setCategoryId(q.category_id);
    setTitle(q.title);
    setDescription(q.description ?? '');
    setLevel(q.level);
    setDurationMinutes(Math.ceil(q.duration_seconds / 60));
    setIsPublished(q.is_published);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const executeDelete = async () => {
    if (!deleteTarget) return;
    const supabase = createBrowserSupabase();
    await supabase.from('quizzes').delete().eq('id', deleteTarget.id);
    setDeleteTarget(null);
    showToast('Paket kuis berhasil dihapus.');
    loadData();
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleFormSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70"
      >
        <div className="flex items-center justify-between">
          <h1 className="text-base font-bold">
            {editingId ? 'Edit Paket Kuis' : 'Tambah Paket Kuis Baru'}
          </h1>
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

        <div className="grid gap-4 md:grid-cols-4">
          <div>
            <label className="block text-xs font-semibold">Kategori</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              required
              className="mt-1 w-full cursor-pointer rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold">Judul Paket Kuis</label>
            <input
              type="text"
              required
              maxLength={120}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Logika Dasar JavaScript"
              className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold">Tingkat</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="mt-1 w-full cursor-pointer rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="Pemula">Pemula</option>
                <option value="Menengah">Menengah</option>
                <option value="Lanjutan">Lanjutan</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold">Durasi</label>
              <select
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="mt-1 w-full cursor-pointer rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              >
                <option value={5}>5 menit</option>
                <option value={10}>10 menit</option>
                <option value={15}>15 menit</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold">
            Keterangan Singkat Materi
          </label>
          <input
            type="text"
            maxLength={160}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ringkasan topik yang diujikan pada paket kuis ini"
            className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700"
          />
        </div>

        <div className="flex items-center justify-between pt-1">
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
            />
            <span>Terbitkan ke katalog publik</span>
          </label>

          <button
            type="submit"
            disabled={saving}
            className="cursor-pointer rounded-xl bg-blue-600 px-5 py-2 text-sm font-bold text-white transition hover:bg-blue-500 disabled:opacity-50"
          >
            {saving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Simpan Kuis'}
          </button>
        </div>
      </form>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3">Judul &amp; Keterangan</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3">Tingkat</th>
              <th className="px-4 py-3">Soal</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {loading ? (
              <tr><td colSpan={6} className="px-4 py-6 text-center text-slate-500">Memuat...</td></tr>
            ) : quizzes.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-6 text-center text-slate-500">Belum ada paket kuis.</td></tr>
            ) : (
              quizzes.map((q) => {
                const cat = Array.isArray(q.categories) ? q.categories[0] : q.categories;
                const count = q.questions?.[0]?.count ?? 0;
                const levelText = q.level;
                return (
                  <tr key={q.id}>
                    <td className="px-4 py-3">
                      <div className="font-semibold">{q.title}</div>
                      {q.description ? <div className="mt-0.5 text-xs text-slate-500">{q.description}</div> : null}
                    </td>
                    <td className="px-4 py-3 text-xs">{cat?.name ?? '-'}</td>
                    <td className="px-4 py-3 text-xs font-medium">{levelText}</td>
                    <td className="px-4 py-3">{count}</td>
                    <td className="px-4 py-3 text-xs">
                      <span className={q.is_published ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}>
                        {q.is_published ? 'Terbit' : 'Draf'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1.5 text-xs">
                        <Link
                          href={`/mentor/kuis/${q.id}/soal`}
                          className="cursor-pointer rounded-lg px-2.5 py-1.5 font-semibold text-blue-600 underline-offset-2 transition hover:bg-blue-600/10 hover:underline dark:text-amber-400 dark:hover:bg-amber-400/10"
                        >
                          Kelola Soal
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleEdit(q)}
                          className="cursor-pointer rounded-lg bg-slate-100 px-2.5 py-1.5 font-medium text-slate-700 underline-offset-2 transition hover:bg-slate-200/70 hover:underline dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(q)}
                          className="cursor-pointer rounded-lg px-2.5 py-1.5 font-medium text-rose-600 underline-offset-2 transition hover:bg-rose-500/10 hover:underline dark:text-rose-400"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={confirmSaveOpen}
        title={editingId ? 'Simpan Perubahan Paket Kuis?' : 'Simpan Paket Kuis Baru?'}
        message={
          editingId
            ? `Perubahan pada "${title}" akan langsung diperbarui.`
            : `Paket kuis "${title}" akan ditambahkan ke daftar.`
        }
        confirmLabel="Ya, Simpan"
        cancelLabel="Batal"
        onConfirm={executeSave}
        onCancel={() => setConfirmSaveOpen(false)}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        danger
        title="Hapus Paket Kuis?"
        message={`Paket "${deleteTarget?.title ?? ''}" beserta seluruh soal di dalamnya akan dihapus permanen.`}
        confirmLabel="Ya, Hapus"
        cancelLabel="Batal"
        onConfirm={executeDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <ToastBanner message={toast} onClose={() => setToast(null)} />
    </div>
  );
}
