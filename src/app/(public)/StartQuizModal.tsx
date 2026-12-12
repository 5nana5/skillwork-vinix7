'use client';

import { ArrowRight, Building2, Clock, MapPin, Sparkles, User, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { INDONESIAN_LOCATIONS } from '@/lib/indonesianLocations';

export type QuizCardItem = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  level: string;
  duration_seconds: number;
  categoryName: string;
  categorySlug: string;
};

export function StartQuizModal({
  quiz,
  onClose,
}: {
  quiz: QuizCardItem | null;
  onClose: () => void;
}) {
  const router = useRouter();
  const getSavedPlayer = () => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = sessionStorage.getItem('skillwork-player');
      return saved ? JSON.parse(saved) as Record<string, unknown> : null;
    } catch {
      return null;
    }
  };
  const savedPlayer = getSavedPlayer();
  const [name, setName] = useState(typeof savedPlayer?.name === 'string' ? savedPlayer.name : '');
  const [origin, setOrigin] = useState(typeof savedPlayer?.origin === 'string' ? savedPlayer.origin : '');
  const [age, setAge] = useState(savedPlayer?.age ? String(savedPlayer.age) : '');
  const [cityProvince, setCityProvince] = useState(typeof savedPlayer?.cityProvince === 'string' ? savedPlayer.cityProvince : '');

  useEffect(() => {
    if (!quiz) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quiz, onClose]);

  if (!quiz) return null;

  const handleGo = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAge = Number(age);
    if (!name.trim() || !origin.trim() || !Number.isInteger(parsedAge) || parsedAge < 13 || parsedAge > 70 || !cityProvince.trim()) return;
    sessionStorage.setItem(
      'skillwork-player',
      JSON.stringify({
        name: name.trim(),
        origin: origin.trim(),
        age: parsedAge,
        cityProvince: cityProvince.trim(),
      })
    );
    router.push(`/kuis/${quiz.slug}?autostart=1`);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-pop-in relative w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pop-up"
          className="absolute right-4 top-4 rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-600 dark:text-amber-300">
          <Sparkles className="h-3 w-3" />
          <span>{quiz.categoryName}</span>
        </div>

        <h2 className="mt-2.5 pr-6 text-lg font-bold leading-snug">{quiz.title}</h2>

        <div className="mt-1.5 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-amber-500" />
            {Math.ceil(quiz.duration_seconds / 60)} menit
          </span>
          <span>•</span>
          <span>Level {quiz.level}</span>
        </div>

        <form onSubmit={handleGo} className="mt-5 space-y-3.5">
          <div>
            <label htmlFor="modal-name" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Nama panggilan kamu
            </label>
            <div className="relative mt-1">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="modal-name"
                type="text"
                required
                autoFocus
                minLength={2}
                maxLength={80}
                placeholder="Misal: Nadya"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-3.5 text-sm transition focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950/70 dark:focus:border-blue-500 dark:focus:bg-slate-950"
              />
            </div>
          </div>

          <div>
            <label htmlFor="modal-origin" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Asal kampus atau instansi
            </label>
            <div className="relative mt-1">
              <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="modal-origin"
                type="text"
                required
                minLength={2}
                maxLength={100}
                placeholder="Misal: UNESA / Universitas Terbuka"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-3.5 text-sm transition focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950/70 dark:focus:border-blue-500 dark:focus:bg-slate-950"
              />
            </div>
          </div>

          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-4">
              <label htmlFor="modal-age" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Umur
              </label>
              <input
                id="modal-age"
                type="number"
                required
                min={13}
                max={70}
                inputMode="numeric"
                placeholder="Misal: 21"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-sm transition focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950/70 dark:focus:border-blue-500 dark:focus:bg-slate-950"
              />
            </div>
            <div className="col-span-8">
              <label htmlFor="modal-city-province" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Kota / Provinsi
              </label>
              <div className="relative mt-1">
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="modal-city-province"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  list="indonesian-locations"
                  placeholder="Pilih atau ketik lokasi"
                  value={cityProvince}
                  onChange={(e) => setCityProvince(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-3.5 text-sm transition focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950/70 dark:focus:border-blue-500 dark:focus:bg-slate-950"
                />
              </div>
            </div>
          </div>

          <datalist id="indonesian-locations">
            {INDONESIAN_LOCATIONS.map((location) => (
              <option key={location} value={location} />
            ))}
          </datalist>

          <button
            type="submit"
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-amber-300 active:scale-[0.98]"
          >
            <span>Langsung Mulai</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
