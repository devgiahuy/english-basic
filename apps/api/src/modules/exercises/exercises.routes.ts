import { Router } from 'express';
import { z } from 'zod';
import type { AttemptSummary, ExerciseAttempt, ExerciseCatalog, ExerciseDetail, ExerciseSummary } from '@english-checkpoint/shared';
import { env } from '../../config/env.js';
import { createGradingSupabaseClient, createUserSupabaseClient } from '../../lib/supabase.js';
import { requireAuth } from '../auth/auth.middleware.js';
import { extractListeningScript, gradeExercise, GradingError, submissionSchema } from './grading.js';

export const exercisesRouter = Router();
exercisesRouter.use(requireAuth);
exercisesRouter.use((_req, res, next) => { res.setHeader('Cache-Control', 'no-store'); next(); });
const exerciseId = z.string().regex(/^[a-zA-Z0-9-]{1,80}$/);
const summaryColumns = 'id,session_code,kind,checkpoint_code,title,rubric';
const attemptSummary = 'id,exercise_id,correct_count,question_count,rubric_scores,created_at,duration_seconds';
const attemptColumns = attemptSummary + ',response,feedback';
type ExerciseRow = Omit<ExerciseDetail, 'attempts' | 'grading_available'>;

exercisesRouter.get('/', async (_req, res) => {
  const client = createUserSupabaseClient(res.locals.accessToken);
  const { data, error } = await client.from('exercises')
    .select(summaryColumns + ',latest:attempts!attempts_exercise_id_fkey(' + attemptSummary + ')')
    .eq('latest.user_id', res.locals.user.id)
    .order('created_at', { referencedTable: 'latest', ascending: false })
    .order('id', { referencedTable: 'latest', ascending: false })
    .limit(1, { referencedTable: 'latest' }).order('id').abortSignal(AbortSignal.timeout(8000))
    .returns<(Omit<ExerciseSummary, 'latest_attempt'> & { latest: AttemptSummary[] })[]>();
  if (error) { res.status(502).json({ message: 'Unable to load exercises.' }); return; }
  const result: ExerciseCatalog = { grading_available: Boolean(env.SUPABASE_SECRET_KEY), exercises: data.map(({ latest, ...row }) => ({ ...row, latest_attempt: latest[0] ?? null })) };
  res.json(result);
});

exercisesRouter.get('/:id', async (req, res) => {
  const id = exerciseId.safeParse(req.params.id);
  if (!id.success) { res.status(400).json({ message: 'Invalid exercise id.' }); return; }
  const client = createUserSupabaseClient(res.locals.accessToken);
  const signal = AbortSignal.timeout(8000);
  const [exercise, history] = await Promise.all([
    client.from('exercises').select(summaryColumns + ',prompt_markdown,questions').eq('id', id.data).abortSignal(signal).maybeSingle<ExerciseRow>(),
    client.from('attempts').select(attemptSummary).eq('user_id', res.locals.user.id).eq('exercise_id', id.data)
      .order('created_at', { ascending: false }).order('id', { ascending: false }).limit(30).abortSignal(signal).returns<AttemptSummary[]>(),
  ]);
  if (exercise.error || history.error) { res.status(502).json({ message: 'Unable to load exercise.' }); return; }
  if (!exercise.data) { res.status(404).json({ message: 'Exercise not found.' }); return; }
  const detail: ExerciseDetail = { ...exercise.data, attempts: history.data, grading_available: Boolean(env.SUPABASE_SECRET_KEY) };
  res.json(detail);
});

exercisesRouter.get('/:id/listening-script', async (req, res) => {
  const id = exerciseId.safeParse(req.params.id);
  if (!id.success) { res.status(400).json({ message: 'Invalid exercise id.' }); return; }
  const client = createUserSupabaseClient(res.locals.accessToken);
  const signal = AbortSignal.timeout(8000);
  const exercise = await client.from('exercises').select('kind').eq('id', id.data).abortSignal(signal).maybeSingle<{kind: string}>();
  if (exercise.error) { res.status(502).json({ message: 'Unable to load exercise.' }); return; }
  if (!exercise.data || (exercise.data.kind !== 'listening' && !['T04-checkpoint','T12-final-speaking','T12-final-writing'].includes(id.data))) { res.status(404).json({ message: 'Listening script not found.' }); return; }
  const grader = createGradingSupabaseClient();
  if (!grader) { res.status(503).json({ message: 'Grading service is not configured.' }); return; }
  const key = await grader.from('exercise_answer_keys').select('answers').eq('exercise_id', id.data).abortSignal(signal).maybeSingle<{answers: unknown}>();
  if (key.error) { res.status(502).json({ message: 'Unable to load listening script.' }); return; }
  try { res.json({ script: extractListeningScript(key.data?.answers, ['placement-listening','T04-checkpoint'].includes(id.data)) || null }); }
  catch (error) { if (error instanceof GradingError) { res.status(error.status).json({ message: error.message }); return; } throw error; }
});

exercisesRouter.get('/:id/attempts/:attemptId', async (req, res) => {
  const id = exerciseId.safeParse(req.params.id);
  const attemptId = z.uuid().safeParse(req.params.attemptId);
  if (!id.success || !attemptId.success) { res.status(400).json({ message: 'Invalid exercise or attempt id.' }); return; }
  const client = createUserSupabaseClient(res.locals.accessToken);
  const { data, error } = await client.from('attempts').select(attemptColumns).eq('user_id', res.locals.user.id)
    .eq('exercise_id', id.data).eq('id', attemptId.data).abortSignal(AbortSignal.timeout(8000)).maybeSingle<ExerciseAttempt>();
  if (error) { res.status(502).json({ message: 'Unable to load attempt.' }); return; }
  if (!data) { res.status(404).json({ message: 'Attempt not found.' }); return; }
  res.json(data);
});

exercisesRouter.post('/:id/attempts', async (req, res) => {
  const id = exerciseId.safeParse(req.params.id);
  const submission = submissionSchema.safeParse(req.body);
  if (!id.success || !submission.success) { res.status(400).json({ message: 'Invalid exercise or submission.' }); return; }
  const client = createUserSupabaseClient(res.locals.accessToken);
  const userId: string = res.locals.user.id;
  const signal = AbortSignal.timeout(8000);
  const findExisting = () => client.from('attempts').select(attemptColumns).eq('user_id', userId)
    .eq('request_id', submission.data.request_id).abortSignal(signal).maybeSingle<ExerciseAttempt>();
  const previous = await findExisting();
  if (previous.error) { res.status(502).json({ message: 'Unable to verify submission.' }); return; }
  if (previous.data) {
    if (previous.data.exercise_id !== id.data) { res.status(409).json({ message: 'Submission id is already used for a different exercise.' }); return; }
    res.json(previous.data); return;
  }
  const grader = createGradingSupabaseClient();
  if (!grader) { res.status(503).json({ message: 'Grading service is not configured.' }); return; }
  // Verify that the exercise is visible to this caller before privileged access.
  const exercise = await client.from('exercises').select(summaryColumns + ',prompt_markdown,questions').eq('id', id.data)
    .abortSignal(signal).maybeSingle<ExerciseRow>();
  if (exercise.error) { res.status(502).json({ message: 'Unable to load exercise.' }); return; }
  if (!exercise.data) { res.status(404).json({ message: 'Exercise not found.' }); return; }
  const key = await grader.from('exercise_answer_keys').select('answers').eq('exercise_id', id.data)
    .abortSignal(signal).maybeSingle<{answers: unknown}>();
  if (key.error) { res.status(502).json({ message: 'Unable to grade exercise.' }); return; }
  let grade;
  try { grade = gradeExercise(exercise.data, submission.data, key.data?.answers); }
  catch (error) { if (error instanceof GradingError) { res.status(error.status).json({ message: error.message }); return; } throw error; }
  const result = await grader.from('attempts').insert({
    user_id: userId, exercise_id: exercise.data.id, session_code: exercise.data.session_code,
    request_id: submission.data.request_id, duration_seconds: submission.data.duration_seconds, ...grade,
  }).select(attemptColumns).abortSignal(signal).single<ExerciseAttempt>();
  if (result.error?.code === '23505') {
    const retry = await findExisting();
    if (!retry.error && retry.data?.exercise_id === id.data) { res.json(retry.data); return; }
    if (!retry.error && retry.data) { res.status(409).json({ message: 'Submission id is already used for a different exercise.' }); return; }
  }
  if (result.error) { res.status(502).json({ message: 'Unable to save attempt. Retry the same submission.' }); return; }
  res.status(201).json(result.data);
});
