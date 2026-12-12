import { NextResponse } from 'next/server';
import { z } from 'zod';
import { handleAttemptRequest } from '@/lib/attemptSubmission';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = z.object({ quizSlug: z.string().trim().min(1).max(160) }).safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Paket kuis tidak valid.' }, { status: 400 });
  }

  return handleAttemptRequest(req, parsed.data.quizSlug, body);
}
