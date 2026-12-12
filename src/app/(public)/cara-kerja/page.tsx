import Link from 'next/link';

export default function CaraKerjaPage() {
  const steps = [
    { no: '01', title: 'Pilih Paket Kuis', desc: 'Filter kategori atau cari topik sesuai kompetensi yang ingin diuji.' },
    { no: '02', title: 'Isi Identitas Singkat', desc: 'Masukkan nama panggilan dan asal kampus atau instansi tanpa perlu daftar akun.' },
    { no: '03', title: 'Kerjakan & Cek Pembahasan', desc: 'Jawab soal pilihan ganda (teks, kode, atau audio) sebelum waktu habis, lalu tinjau skor dan pembahasannya.' },
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Cara Kerja SkillWork</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Alur singkat untuk mengukur kesiapan kompetensi sebelum masuk materi lanjutan.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((s) => (
          <div key={s.no} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/50">
            <span className="text-xs font-bold text-amber-500 dark:text-amber-400">Langkah {s.no}</span>
            <h2 className="mt-2 font-semibold">{s.title}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>
          </div>
        ))}
      </div>

      <Link
        href="/"
        className="inline-block rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-300"
      >
        Lihat Katalog Kuis
      </Link>
    </div>
  );
}
