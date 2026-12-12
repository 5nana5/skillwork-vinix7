'use client';

import { createContext, useContext } from 'react';

const dict = {
    exploreQuiz: 'Eksplor Kuis',
    howItWorks: 'Cara Main',
    heroBadge: 'Pre-Assessment Resmi • Ekosistem VINIX7',
    heroTitle1: 'Ukur kesiapan skill kamu',
    heroTitle2: 'sebelum terjun ke industri.',
    heroSub:
      'Nggak perlu bikin akun ribet. Pilih jalur kompetensi, kerjain kuis singkat 5 menit—ada teks, potongan kode, sampai audio listening—langsung dapat skor dan pembahasan lengkap.',
    tagFree: 'Gratis & Tanpa Login',
    tagTime: 'Durasi 5 Menit',
    tagScore: 'Skor & Pembahasan Instan',
    searchPlaceholder: 'Cari topik (misal: JavaScript, Finance, Listening)...',
    searchBtn: 'Cari Topik',
    flowHeader: 'Alur Skill Check',
    flowLive: 'Aktif',
    flow1Title: '01 • Pilih Jalur',
    flow1Desc: '5 Bidang Kompetensi Industri',
    flow2Title: '02 • Kerjain Soal',
    flow2Desc: 'Teks, Studi Kasus Kode & Audio',
    flow3Title: '03 • Lihat Rekomendasi',
    flow3Desc: 'Lanjut ke Kelas Intensif VINIX7',
    tracksTitle: 'Eksplor Jalur Kompetensi',
    tracksSub: 'Pilih bidang yang paling relevan dengan target kariermu',
    resetTrack: 'Atur ulang jalur',
    quizzesTitle: 'Paket Kuis Siap Dicoba',
    quizzesSub: 'Klik salah satu paket untuk isi nama singkat dan langsung mulai',
    emptyQuiz: 'Belum ada paket kuis yang cocok sama filtermu nih.',
    showAll: 'Tampilkan Semua Kuis',
    minutes: 'menit',
    startBtn: 'Mulai',
    modalNameLabel: 'Nama panggilan kamu',
    modalNamePh: 'Misal: Nadya',
    modalOriginLabel: 'Asal kampus atau instansi',
    modalOriginPh: 'Misal: UNESA / Universitas Terbuka',
    modalSubmit: 'Langsung Mulai',
    aboutBadge: 'Tentang SkillWork & VINIX7',
    aboutTitle: 'Jembatan Awal Sebelum Masuk Kelas Pelatihan Intensif',
    aboutBody:
      'SkillWork adalah platform pre-assessment mikro dari ekosistem VINIX7 yang dirancang membantu mahasiswa dan talenta muda memetakan kekuatan skill sebelum melangkah ke program pembelajaran terstruktur di LMS resmi.',
    portalHeader: 'Portal Resmi & Kontak VINIX7',
    webProfile: 'Web Profil VINIX7',
    lmsPortal: 'Portal Belajar LMS',
    partnerNote: 'Info program & kemitraan kampus tersedia langsung melalui portal resmi VINIX7.',
} as const;

const LangContext = createContext<{
  lang: 'id';
  t: typeof dict;
}>({
  lang: 'id',
  t: dict,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  return (
    <LangContext.Provider value={{ lang: 'id', t: dict }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
