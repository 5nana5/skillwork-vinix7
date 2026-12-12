import { createAdminClient } from '@/lib/supabase/admin';
import { AboutVinixSection } from './AboutVinixSection';
import { HeroSection } from './HeroSection';
import { KatalogSection } from './KatalogSection';
import { QuizCardItem } from './StartQuizModal';

type SearchParams = Promise<{ kategori?: string }>;

export default async function KatalogPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { kategori = '' } = await searchParams;
  const supabase = createAdminClient();

  const [{ data: categories }, { data: quizzes }] = await Promise.all([
    supabase.from('categories').select('id, name, slug').order('name'),
    supabase
      .from('quizzes')
      .select('id, title, slug, description, level, duration_seconds, categories(name, slug)')
      .eq('is_published', true)
      .order('created_at', { ascending: false }),
  ]);

  const mappedQuizzes: QuizCardItem[] = (quizzes ?? []).map((item) => {
    const cat = Array.isArray(item.categories) ? item.categories[0] : item.categories;
    return {
      id: item.id,
      title: item.title,
      slug: item.slug,
      description: item.description ?? null,
      level: item.level,
      duration_seconds: item.duration_seconds,
      categoryName: cat?.name ?? 'Umum',
      categorySlug: cat?.slug ?? 'umum',
    };
  });

  const filtered = mappedQuizzes.filter(
    (item) => !kategori || item.categorySlug === kategori
  );

  return (
    <div className="space-y-12">
      <HeroSection />
      <KatalogSection
        categories={categories ?? []}
        quizzes={filtered}
        kategori={kategori}
        q=""
      />
      <AboutVinixSection />
    </div>
  );
}
