import { errorResponse, putFile } from '@/lib/admin/github';
import { authorizeRequest } from '@/lib/admin/session';
import { parseTopics, TOPICS_PATH } from '@/lib/admin/topics-file';

// Mavzular ro'yxatini butunligicha saqlaydi. sha eskirgan bo'lsa GitHub rad etadi: boshqa joydagi o'zgarish ustidan yozilmaydi
export async function POST(request: Request) {
  const session = await authorizeRequest(request);
  if (!session) return Response.json({ error: 'Not signed in' }, { status: 401 });

  const input = await request.json();
  const topics = parseTopics(input.topics);
  if (typeof topics === 'string') return Response.json({ error: topics }, { status: 400 });
  if (typeof input.sha !== 'string') return Response.json({ error: 'Invalid request' }, { status: 400 });

  try {
    const content = Buffer.from(`${JSON.stringify(topics, null, 2)}\n`).toString('base64');
    const sha = await putFile(session.accessToken, TOPICS_PATH, content, 'Update topics', input.sha);
    return Response.json({ sha, topics });
  } catch (error) {
    return errorResponse(error);
  }
}
