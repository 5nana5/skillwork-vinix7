import { createAdminClient } from '@/lib/supabase/admin';
import { AttemptSummary, MentorOverviewClient } from './MentorOverviewClient';

export default async function MentorDashboardPage() {
  const supabase = createAdminClient();

  const [
    { count: catCount },
    { count: quizCount },
    { count: questionCount },
    { data: attempts },
  ] = await Promise.all([
    supabase.from('categories').select('*', { count: 'exact', head: true }),
    supabase.from('quizzes').select('*', { count: 'exact', head: true }),
    supabase.from('questions').select('*', { count: 'exact', head: true }),
    supabase
      .from('quiz_attempts')
      .select('id, participant_name, origin, score, readiness_verdict, quizzes(title)')
      .order('created_at', { ascending: false }),
  ]);

  const mapped: AttemptSummary[] = (attempts ?? []).map((row) => {
    const q = Array.isArray(row.quizzes) ? row.quizzes[0] : row.quizzes;
    return {
      id: row.id,
      participant_name: row.participant_name,
      origin: row.origin,
      score: row.score,
      readiness_verdict: row.readiness_verdict,
      quizTitle: q?.title ?? '-',
    };
  });

  return (
    <MentorOverviewClient
      catCount={catCount ?? 0}
      quizCount={quizCount ?? 0}
      questionCount={questionCount ?? 0}
      attempts={mapped}
    />
  );
}
