import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const supabase = createAdminClient();

  const { data: quiz, error } = await supabase
    .from('quizzes')
    .select('id, title, slug, description, level, duration_seconds, categories(name, slug)')
    .eq('slug', slug)
    .eq('is_published', true)
    .single();

  if (error || !quiz) {
    return NextResponse.json({ error: 'Kuis tidak ditemukan.' }, { status: 404 });
  }

  const { data: questions, error: qErr } = await supabase
    .from('questions')
    .select(
      'id, question_text, code_snippet, question_audio_url, option_a, option_b, option_c, option_d, option_a_audio_url, option_b_audio_url, option_c_audio_url, option_d_audio_url, sort_order'
    )
    .eq('quiz_id', quiz.id)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });

  if (qErr) {
    return NextResponse.json({ error: 'Gagal memuat soal.' }, { status: 500 });
  }

  return NextResponse.json({
    quiz,
    questions: questions ?? [],
  });
}
