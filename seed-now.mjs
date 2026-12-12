import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const env = Object.fromEntries(
  fs.readFileSync('.env.local', 'utf8').split(/\r?\n/).filter((l) => l.includes('=')).map((l) => {
    const i = l.indexOf('=');
    return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
  })
);
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
const { data: catRows } = await supabase.from('categories').select('id, slug');
const catMap = Object.fromEntries((catRows ?? []).map((c) => [c.slug, c.id]));

const meta = [
  { file: '1-tech.csv', cat: 'tech', title: 'Logika Dasar Web & Database', slug: 'logika-dasar-web-database', desc: 'Seri 1: Tipe data JS, status HTTP, Git workflow, dan indexing SQL.' },
  { file: '2-business.csv', cat: 'business', title: 'Product Thinking & Strategi Bisnis', slug: 'product-thinking-strategi-bisnis', desc: 'Seri 1: Validasi MVP, prioritas RICE, retensi awal, dan user story.' },
  { file: '3-marketing.csv', cat: 'marketing', title: 'Digital Marketing & Metrik Campaign', slug: 'digital-marketing-metrik-campaign', desc: 'Seri 1: Hitungan CTR/CPC, marketing funnel, A/B testing, dan bounce rate.' },
  { file: '4-finance.csv', cat: 'finance', title: 'Dasar Laporan Keuangan & Cashflow', slug: 'dasar-laporan-keuangan-cashflow', desc: 'Seri 1: Neraca, gross profit margin, burn rate, dan arus kas operasi.' },
  { file: '5-english-teks.csv', cat: 'english', title: 'Workplace English & Listening Check', slug: 'workplace-english-listening-check', desc: 'Seri 1: Korespondensi email kerja dan simulasi audio listening meeting.' },
];

for (const m of meta) {
  const category_id = catMap[m.cat];
  if (!category_id) { console.log('Skip kategori:', m.cat); continue; }
  const { data: existing } = await supabase.from('quizzes').select('id').eq('slug', m.slug).maybeSingle();
  if (existing) { console.log('Sudah ada:', m.title); continue; }
  const { data: quiz, error } = await supabase.from('quizzes').insert({ category_id, title: m.title, slug: m.slug, description: m.desc, level: 'Pemula', duration_seconds: 300, is_published: true }).select('id').single();
  if (error) { console.error('Error:', error.message); continue; }
  const lines = fs.readFileSync(`bank-soal-csv/${m.file}`, 'utf8').split(/\r?\n/).filter(Boolean).slice(1);
  const rows = lines.map((line, idx) => {
    const [q, a, b, c, d, key, exp] = line.split(';');
    return { quiz_id: quiz.id, question_text: q.trim(), option_a: a.trim(), option_b: b.trim(), option_c: c.trim(), option_d: d.trim(), correct_answer: key.trim(), explanation: (exp ?? '').trim() || null, sort_order: idx + 1 };
  });
  await supabase.from('questions').insert(rows);
  console.log(`OK: ${m.title} (${rows.length} soal)`);
}
