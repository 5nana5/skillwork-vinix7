'use client';

export type QuestionItem = {
  id: string;
  question_text: string;
  code_snippet: string | null;
  question_audio_url: string | null;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  option_a_audio_url: string | null;
  option_b_audio_url: string | null;
  option_c_audio_url: string | null;
  option_d_audio_url: string | null;
};

type Props = {
  question: QuestionItem;
  currentIdx: number;
  total: number;
  secondsLeft: number;
  selected: 'A' | 'B' | 'C' | 'D' | null;
  submitting: boolean;
  onSelect: (ans: 'A' | 'B' | 'C' | 'D') => void;
  onPrev: () => void;
  onNext: () => void;
  onSubmit: () => void;
};

export function QuizPlay({
  question: q,
  currentIdx,
  total,
  secondsLeft,
  selected,
  submitting,
  onSelect,
  onPrev,
  onNext,
  onSubmit,
}: Props) {
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const options: Array<{ key: 'A' | 'B' | 'C' | 'D'; text: string; audio: string | null }> = [
    { key: 'A', text: q.option_a, audio: q.option_a_audio_url },
    { key: 'B', text: q.option_b, audio: q.option_b_audio_url },
    { key: 'C', text: q.option_c, audio: q.option_c_audio_url },
    { key: 'D', text: q.option_d, audio: q.option_d_audio_url },
  ];

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>Soal {currentIdx + 1} dari {total}</span>
        <span className="font-mono font-semibold text-amber-500 dark:text-amber-400">
          {mins}:{secs}
        </span>
      </div>

      <h1 className="mt-4 text-lg font-semibold leading-snug">{q.question_text}</h1>

      {q.code_snippet ? (
        <pre className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-slate-900 p-4 text-xs text-slate-100 dark:border-slate-800">
          <code>{q.code_snippet}</code>
        </pre>
      ) : null}

      {q.question_audio_url ? (
        <div className="mt-4 min-h-12">
          <audio controls preload="metadata" className="h-10 w-full" src={q.question_audio_url} />
        </div>
      ) : null}

      <div className="mt-6 space-y-3">
        {options.map((opt) => (
          <div
            key={opt.key}
            className={`rounded-xl border p-3 transition ${
              selected === opt.key
                ? 'border-blue-600 bg-blue-50/50 dark:border-blue-500 dark:bg-blue-950/30'
                : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            <label className="flex cursor-pointer items-start gap-3 text-sm">
              <input
                type="radio"
                name={`q-${q.id}`}
                value={opt.key}
                checked={selected === opt.key}
                onChange={() => onSelect(opt.key)}
                className="mt-1"
              />
              <span>
                <strong>{opt.key}.</strong> {opt.text}
              </span>
            </label>
            {opt.audio ? (
              <div className="mt-2 min-h-10">
                <audio controls preload="metadata" className="h-9 w-full" src={opt.audio} />
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        {currentIdx > 0 ? (
          <button
            type="button"
            onClick={onPrev}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            Sebelumnya
          </button>
        ) : (
          <span />
        )}

        {currentIdx < total - 1 ? (
          <button
            type="button"
            onClick={onNext}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500"
          >
            Lanjut
          </button>
        ) : (
          <button
            type="button"
            disabled={submitting}
            onClick={onSubmit}
            className="rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-300 disabled:opacity-50"
          >
            {submitting ? 'Menyimpan...' : 'Kumpulkan'}
          </button>
        )}
      </div>
    </div>
  );
}
