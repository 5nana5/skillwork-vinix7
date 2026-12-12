import { handleAttemptRequest } from '@/lib/attemptSubmission';

export async function POST(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  return handleAttemptRequest(req, slug);
}
