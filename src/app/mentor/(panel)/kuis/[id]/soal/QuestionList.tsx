'use client';

export type QuestionRow = {
  id: string;
  question_text: string;
  code_snippet: string | null;
  question_image_url: string | null;
  question_audio_url: string | null;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: 'A' | 'B' | 'C' | 'D';
  explanation: string | null;
};

export function QuestionList({
  questions,
  onEdit,
  onDelete,
}: {
  questions: QuestionRow[];
  onEdit: (q: QuestionRow) => void;
  onDelete: (q: QuestionRow) => void;
}) {
  if (questions.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900/70">
        Belum ada soal di paket kuis ini.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {questions.map((item, idx) => (
        <div
          key={item.id}
          className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/70"
        >
          <div>
            <div className="text-sm font-semibold">{idx + 1}. {item.question_text}</div>
            <div className="mt-1 text-xs text-slate-500">
              Kunci:{' '}
              <strong className="text-emerald-600 dark:text-emerald-400">{item.correct_answer}</strong>
              {item.question_image_url ? ' · Ada Gambar' : ''}
              {item.question_audio_url ? ' · Ada Audio' : ''}
              {item.code_snippet ? ' · Ada Kode' : ''}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => onEdit(item)}
              className="cursor-pointer rounded-lg px-2.5 py-1.5 font-semibold text-blue-600 underline-offset-2 transition hover:bg-blue-600/10 hover:underline dark:text-amber-400 dark:hover:bg-amber-400/10"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => onDelete(item)}
              className="cursor-pointer rounded-lg px-2.5 py-1.5 font-medium text-rose-600 underline-offset-2 transition hover:bg-rose-500/10 hover:underline dark:text-rose-400"
            >
              Hapus
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
