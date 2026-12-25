import { Router } from 'express';
import { z } from 'zod';
import type { LearningRoadmap, LessonDetail, LessonOverview, StudyProgress, StudySession, VocabularyCard } from '@english-checkpoint/shared';
import { requireAuth } from '../auth/auth.middleware.js';
import { createUserSupabaseClient } from '../../lib/supabase.js';

type LessonRow = Omit<LessonOverview, 'sessions' | 'vocabulary_count'>;
type SessionRow = Omit<StudySession, 'progress'>;
const progressColumns = 'session_code,status,minutes_spent,note,completed_at,updated_at';
const weekCode = z.string().regex(/^T(0[1-9]|1[0-2])$/);
const sessionCode = z.string().regex(/^T(0[1-9]|1[0-2])-B[1-6]$/);
const progressAction = z.discriminatedUnion('status', [
  z.object({ status: z.literal('in_progress') }).strict(),
  z.object({ status: z.literal('completed'), note: z.string().trim().min(1).max(2000), minutes_spent: z.number().int().min(0).max(1440) }).strict(),
]);

function combine(lesson: LessonRow, sessions: SessionRow[], progress: StudyProgress[], vocabularyCount: number): LessonOverview {
  const byCode = new Map(progress.map(row => [row.session_code, row]));
  return { ...lesson, vocabulary_count: vocabularyCount,
    sessions: sessions.filter(row => row.lesson_code === lesson.code).map(row => ({ ...row, progress: byCode.get(row.code) ?? null })),
  };
}

export const learningRouter = Router();
learningRouter.use(requireAuth, (_request, response, next) => {
  response.set('Cache-Control', 'no-store');
  next();
});

learningRouter.get('/roadmap', async (_request, response) => {
  const client = createUserSupabaseClient(response.locals.accessToken);
  const userId = response.locals.user.id as string;
  const signal = AbortSignal.timeout(8000);
  const [lessons, sessions, progress, cards] = await Promise.all([
    client.from('lessons').select('code,week_number,title,objective').order('week_number').abortSignal(signal).returns<LessonRow[]>(),
    client.from('study_sessions').select('code,lesson_code,session_number,title,task').order('lesson_code').order('session_number').abortSignal(signal).returns<SessionRow[]>(),
    client.from('session_progress').select(progressColumns).eq('user_id', userId).abortSignal(signal).returns<StudyProgress[]>(),
    client.from('vocabulary_cards').select('lesson_code').abortSignal(signal).returns<{ lesson_code: string }[]>(),
  ]);
  if (lessons.error || sessions.error || progress.error || cards.error) {
    response.status(502).json({ message: 'Unable to load the learning roadmap.' });
    return;
  }
  const data: LearningRoadmap = {
    lessons: lessons.data.map(lesson => combine(lesson, sessions.data, progress.data, cards.data.filter(card => card.lesson_code === lesson.code).length)),
    total_sessions: sessions.data.length,
    completed_sessions: progress.data.filter(row => row.status === 'completed').length,
    minutes_spent: progress.data.reduce((sum, row) => sum + row.minutes_spent, 0),
    total_vocabulary: cards.data.length,
  };
  response.json(data);
});

learningRouter.get('/lessons/:code', async (request, response) => {
  const parsed = weekCode.safeParse(request.params.code);
  if (!parsed.success) { response.status(400).json({ message: 'Invalid lesson code.' }); return; }
  const code = parsed.data;
  const client = createUserSupabaseClient(response.locals.accessToken);
  const signal = AbortSignal.timeout(8000);
  const [lesson, sessions, progress, vocabulary] = await Promise.all([
    client.from('lessons').select('code,week_number,title,objective,content_markdown').eq('code', code).abortSignal(signal).maybeSingle<LessonRow & { content_markdown: string }>(),
    client.from('study_sessions').select('code,lesson_code,session_number,title,task').eq('lesson_code', code).order('session_number').abortSignal(signal).returns<SessionRow[]>(),
    client.from('session_progress').select(progressColumns).eq('user_id', response.locals.user.id).like('session_code', `${code}-B%`).abortSignal(signal).returns<StudyProgress[]>(),
    client.from('vocabulary_cards').select('id,lesson_code,english,vietnamese').eq('lesson_code', code).order('id').abortSignal(signal).returns<VocabularyCard[]>(),
  ]);
  if (lesson.error || sessions.error || progress.error || vocabulary.error) {
    response.status(502).json({ message: 'Unable to load the lesson.' }); return;
  }
  if (!lesson.data) { response.status(404).json({ message: 'Lesson not found.' }); return; }
  const data: LessonDetail = { ...combine(lesson.data, sessions.data, progress.data, vocabulary.data.length), content_markdown: lesson.data.content_markdown, vocabulary: vocabulary.data };
  response.json(data);
});

learningRouter.patch('/sessions/:code/progress', async (request, response) => {
  const code = sessionCode.safeParse(request.params.code);
  const action = progressAction.safeParse(request.body);
  if (!code.success || !action.success) { response.status(400).json({ message: 'Invalid study session or progress. Completion requires a note and minutes.' }); return; }
  const client = createUserSupabaseClient(response.locals.accessToken);
  const userId = response.locals.user.id as string;
  const signal = AbortSignal.timeout(8000);
  const { data: session, error: sessionError } = await client.from('study_sessions').select('code').eq('code', code.data).abortSignal(signal).maybeSingle();
  if (sessionError) { response.status(502).json({ message: 'Unable to check study session.' }); return; }
  if (!session) { response.status(404).json({ message: 'Study session not found.' }); return; }
  const now = new Date().toISOString();
  // Starting an existing session never overwrites notes, scores or a completed status.
  if (action.data.status === 'in_progress') {
    const { error } = await client.from('session_progress').upsert({ user_id: userId, session_code: code.data, status: 'in_progress', updated_at: now }, { onConflict: 'user_id,session_code', ignoreDuplicates: true }).abortSignal(signal);
    if (error) { response.status(502).json({ message: 'Unable to start the session.' }); return; }
    // An existing not_started row may be transitioned; never downgrade a completed one.
    const { error: updateError } = await client.from('session_progress').update({ status: 'in_progress', updated_at: now }).eq('user_id', userId).eq('session_code', code.data).eq('status', 'not_started').abortSignal(signal);
    if (updateError) { response.status(502).json({ message: 'Unable to start the session.' }); return; }
  } else {
    const { error } = await client.from('session_progress').upsert({ user_id: userId, session_code: code.data, status: 'completed', note: action.data.note, minutes_spent: action.data.minutes_spent, completed_at: now, updated_at: now }, { onConflict: 'user_id,session_code' }).abortSignal(signal);
    if (error) { response.status(502).json({ message: 'Unable to save the completed session.' }); return; }
  }
  const result = await client.from('session_progress').select(progressColumns).eq('user_id', userId).eq('session_code', code.data).abortSignal(signal).single<StudyProgress>();
  if (result.error) { response.status(502).json({ message: 'Unable to refresh progress.' }); return; }
  response.json(result.data);
});
