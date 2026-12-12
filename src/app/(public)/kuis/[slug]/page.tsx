'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { QuizIntro } from './QuizIntro';
import { QuestionItem, QuizPlay } from './QuizPlay';
import { QuizResult, ResultData } from './QuizResult';

type QuizInfo = {
  id: string;
  title: string;
  slug: string;
  description: string;
  level: string;
  duration_seconds: number;
  categories: { name: string; slug: string } | { name: string; slug: string }[];
};

export default function QuizRunnerPage() {
  const { slug } = useParams<{ slug: string }>();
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
  const [step, setStep] = useState<'loading' | 'intro' | 'play' | 'result' | 'error'>('loading');
  const [errorMsg, setErrorMsg] = useState('');
  const [quiz, setQuiz] = useState<QuizInfo | null>(null);
  const [questions, setQuestions] = useState<QuestionItem[]>([]);

  const [participantName, setParticipantName] = useState(typeof savedPlayer?.name === 'string' ? savedPlayer.name : '');
  const [origin, setOrigin] = useState(typeof savedPlayer?.origin === 'string' ? savedPlayer.origin : '');
  const [age, setAge] = useState(savedPlayer?.age ? String(savedPlayer.age) : '');
  const [cityProvince, setCityProvince] = useState(typeof savedPlayer?.cityProvince === 'string' ? savedPlayer.cityProvince : '');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D' | null>>({});
  const [secondsLeft, setSecondsLeft] = useState(300);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ResultData | null>(null);

  useEffect(() => {
    fetch(`/api/quizzes/${slug}/start`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Gagal memuat kuis.');
        setQuiz(data.quiz);
        setQuestions(data.questions);
        setSecondsLeft(data.quiz.duration_seconds);
        setStep('intro');
      })
      .catch((err) => {
        setErrorMsg(err.message);
        setStep('error');
      });
  }, [slug]);

  const handleSubmit = useCallback(async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/attempts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          quizSlug: slug,
          participantName,
          origin,
          age: Number(age),
          cityProvince,
          answers,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal mengirim jawaban.');
      setResult(data);
      setStep('result');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Terjadi kesalahan.');
      setStep('error');
    } finally {
      setSubmitting(false);
    }
  }, [age, answers, cityProvince, origin, participantName, slug, submitting]);

  useEffect(() => {
    if (step !== 'play') return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [step, handleSubmit]);

  const handleBegin = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAge = Number(age);
    if (
      !participantName.trim() ||
      !origin.trim() ||
      !Number.isInteger(parsedAge) ||
      parsedAge < 13 ||
      parsedAge > 70 ||
      !cityProvince.trim() ||
      questions.length === 0
    ) return;
    sessionStorage.setItem(
      'skillwork-player',
      JSON.stringify({
        name: participantName.trim(),
        origin: origin.trim(),
        age: parsedAge,
        cityProvince: cityProvince.trim(),
      })
    );
    setQuestions((prev) => [...prev].sort(() => Math.random() - 0.5));
    setCurrentIdx(0);
    setAnswers({});
    setSecondsLeft(quiz?.duration_seconds ?? 300);
    setStep('play');
  };

  if (step === 'loading') {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
        Memuat paket kuis...
      </div>
    );
  }

  if (step === 'error' || !quiz) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-rose-300 bg-white p-6 text-center dark:border-rose-900/60 dark:bg-slate-900">
        <p className="text-sm text-rose-600 dark:text-rose-400">{errorMsg || 'Kuis tidak ditemukan.'}</p>
        <Link href="/" className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white">
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const cat = Array.isArray(quiz.categories) ? quiz.categories[0] : quiz.categories;

  if (step === 'intro') {
    return (
      <QuizIntro
        categoryName={cat?.name}
        title={quiz.title}
        questionCount={questions.length}
        durationSeconds={quiz.duration_seconds}
        participantName={participantName}
        origin={origin}
        age={age}
        cityProvince={cityProvince}
        onNameChange={setParticipantName}
        onOriginChange={setOrigin}
        onAgeChange={setAge}
        onCityProvinceChange={setCityProvince}
        onBegin={handleBegin}
      />
    );
  }

  if (step === 'play') {
    const q = questions[currentIdx];
    return (
      <QuizPlay
        question={q}
        currentIdx={currentIdx}
        total={questions.length}
        secondsLeft={secondsLeft}
        selected={answers[q.id] ?? null}
        submitting={submitting}
        onSelect={(ans) => setAnswers((prev) => ({ ...prev, [q.id]: ans }))}
        onPrev={() => setCurrentIdx((i) => Math.max(0, i - 1))}
        onNext={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
        onSubmit={handleSubmit}
      />
    );
  }

  return result ? <QuizResult result={result} onRetry={() => setStep('intro')} /> : null;
}
