import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createAdminClient } from '@/lib/supabase/admin';

const SubmitSchema = z.object({
  quizSlug: z.string().trim().min(1).max(160),
  participantName: z.string().trim().min(2).max(80),
  origin: z.string().trim().min(2).max(100),
  age: z.number().int().min(13).max(70),
  cityProvince: z.string().trim().min(2).max(100),
  answers: z.record(z.string().uuid(), z.enum(['A', 'B', 'C', 'D']).nullable()),
});

function getReadinessVerdict(score: number): string {
  if (score >= 80) return 'Siap Masuk Industri';
  if (score >= 60) return 'Hampir Siap';
  return 'Perlu Latihan Lagi';
}

export async function handleAttemptRequest(req: Request, slug: string, suppliedBody?: unknown) {
  const body = suppliedBody === undefined ? await req.json().catch(() => null) : suppliedBody;
  const bodyRecord =
    body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
  const parsed = SubmitSchema.safeParse({ ...bodyRecord, quizSlug: slug });

  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Nama, asal, umur, kota/provinsi, atau format jawaban tidak valid.' },
      { status: 400 }
    );
  }

  const supabase = createAdminClient();
  const { data: quiz } = await supabase
    .from('quizzes')
    .select('id, title')
    .eq('slug', slug)
    .eq('is_published', true)
    .single();

  if (!quiz) {
    return NextResponse.json({ error: 'Kuis tidak ditemukan.' }, { status: 404 });
  }

  const { data: questions, error: qErr } = await supabase
    .from('questions')
    .select('id, question_text, option_a, option_b, option_c, option_d, correct_answer, explanation, sort_order')
    .eq('quiz_id', quiz.id)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });

  if (qErr || !questions?.length) {
    return NextResponse.json({ error: 'Soal belum tersedia.' }, { status: 400 });
  }

  let correctCount = 0;
  const review = questions.map((q) => {
    const selected = parsed.data.answers[q.id] ?? null;
    const isCorrect = selected === q.correct_answer;
    if (isCorrect) correctCount += 1;

    const optionMap: Record<string, string> = {
      A: q.option_a,
      B: q.option_b,
      C: q.option_c,
      D: q.option_d,
    };

    return {
      questionId: q.id,
      questionText: q.question_text,
      selected,
      selectedText: selected ? optionMap[selected] : 'Tidak dijawab',
      correctAnswer: q.correct_answer,
      correctText: optionMap[q.correct_answer],
      isCorrect,
      explanation: q.explanation ?? '',
    };
  });

  const totalQuestions = questions.length;
  const score = Math.round((correctCount / totalQuestions) * 100);
  const readinessVerdict = getReadinessVerdict(score);

  const { data: attempt, error: insErr } = await supabase
    .from('quiz_attempts')
    .insert({
      quiz_id: quiz.id,
      participant_name: parsed.data.participantName,
      origin: parsed.data.origin,
      age: parsed.data.age,
      city_province: parsed.data.cityProvince,
      score,
      correct_count: correctCount,
      total_questions: totalQuestions,
      readiness_verdict: readinessVerdict,
      answers_json: review,
    })
    .select('id, created_at')
    .single();

  if (insErr) {
    return NextResponse.json({ error: 'Gagal menyimpan hasil.' }, { status: 500 });
  }

  return NextResponse.json({
    attemptId: attempt.id,
    quizTitle: quiz.title,
    participantName: parsed.data.participantName,
    origin: parsed.data.origin,
    age: parsed.data.age,
    cityProvince: parsed.data.cityProvince,
    score,
    correctCount,
    totalQuestions,
    readinessVerdict,
    lmsUrl: process.env.NEXT_PUBLIC_VINIX_LMS_URL ?? 'https://vinix7.id',
    review,
  });
}
