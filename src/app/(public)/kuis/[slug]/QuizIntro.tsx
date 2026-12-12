'use client';

import { INDONESIAN_LOCATIONS } from '@/lib/indonesianLocations';

type Props = {
  categoryName?: string;
  title: string;
  questionCount: number;
  durationSeconds: number;
  participantName: string;
  origin: string;
  age: string;
  cityProvince: string;
  onNameChange: (v: string) => void;
  onOriginChange: (v: string) => void;
  onAgeChange: (v: string) => void;
  onCityProvinceChange: (v: string) => void;
  onBegin: (e: React.FormEvent) => void;
};

export function QuizIntro({
  categoryName,
  title,
  questionCount,
  durationSeconds,
  participantName,
  origin,
  age,
  cityProvince,
  onNameChange,
  onOriginChange,
  onAgeChange,
  onCityProvinceChange,
  onBegin,
}: Props) {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="text-xs font-semibold text-amber-500 dark:text-amber-400">{categoryName}</div>
      <h1 className="mt-1 text-xl font-bold">{title}</h1>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        {questionCount} soal · {Math.ceil(durationSeconds / 60)} menit total
      </p>

      {questionCount === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed border-slate-300 p-4 text-xs text-slate-500 dark:border-slate-700">
          Paket kuis ini belum memiliki soal.
        </p>
      ) : (
        <form onSubmit={onBegin} className="mt-6 space-y-4">
          <div>
            <label htmlFor="participantName" className="block text-sm font-medium">
              Nama panggilan
            </label>
            <input
              id="participantName"
              type="text"
              required
              minLength={2}
              maxLength={80}
              value={participantName}
              onChange={(e) => onNameChange(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700"
            />
          </div>

          <div>
            <label htmlFor="origin" className="block text-sm font-medium">
              Kampus atau instansi
            </label>
            <input
              id="origin"
              type="text"
              required
              minLength={2}
              maxLength={100}
              value={origin}
              onChange={(e) => onOriginChange(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700"
            />
          </div>

          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-4">
              <label htmlFor="age" className="block text-sm font-medium">
                Umur
              </label>
              <input
                id="age"
                type="number"
                required
                min={13}
                max={70}
                inputMode="numeric"
                placeholder="Misal: 21"
                value={age}
                onChange={(e) => onAgeChange(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700"
              />
            </div>
            <div className="col-span-8">
              <label htmlFor="cityProvince" className="block text-sm font-medium">
                Kota / Provinsi
              </label>
              <input
                id="cityProvince"
                type="text"
                required
                minLength={2}
                maxLength={100}
                list="indonesian-locations"
                placeholder="Pilih atau ketik lokasi"
                value={cityProvince}
                onChange={(e) => onCityProvinceChange(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700"
              />
            </div>
          </div>

          <datalist id="indonesian-locations">
            {INDONESIAN_LOCATIONS.map((location) => (
              <option key={location} value={location} />
            ))}
          </datalist>

          <button
            type="submit"
            className="w-full rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-300"
          >
            Mulai
          </button>
        </form>
      )}
    </div>
  );
}
