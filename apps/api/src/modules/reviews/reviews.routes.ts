import { Router } from 'express';
import { z } from 'zod';
import type { ReviewCatalog, ReviewResult, ReviewState, ReviewOutcome, VocabularyCard } from '@english-checkpoint/shared';
import { env } from '../../config/env.js';
import { createGradingSupabaseClient, createUserSupabaseClient } from '../../lib/supabase.js';
import { requireAuth } from '../auth/auth.middleware.js';
import { addDays, summarizeActivity, summarizeCards, vietnamDate, vietnamMidnight } from './review.model.js';

export const reviewsRouter = Router();
reviewsRouter.use(requireAuth, (_req, res, next) => { res.setHeader('Cache-Control', 'no-store'); next(); });
const cardId = z.string().regex(/^[A-Za-z0-9_-]{1,80}$/);
const submission = z.strictObject({
  request_id: z.uuid(),
  outcome: z.enum(['again','remembered']),
  // PostgREST emits RFC3339 timestamps with optional offsets and microseconds.
  expected_updated_at: z.iso.datetime({ offset: true }),
});
const stateColumns = 'card_id,stage,started_on,due_at,updated_at';
const setupError = (code: string | undefined) => ['42703','PGRST204','PGRST202','42883'].includes(code ?? '');

reviewsRouter.get('/', async (_req, res) => {
  const client = createUserSupabaseClient(res.locals.accessToken);
  const user: string = res.locals.user.id;
  const today = vietnamDate();
  const signal = AbortSignal.timeout(8000);
  const [cards, initialStates, events] = await Promise.all([
    client.from('vocabulary_cards').select('id,lesson_code,english,vietnamese').order('lesson_code').order('id').abortSignal(signal).returns<VocabularyCard[]>(),
    client.from('review_states').select(stateColumns).eq('user_id',user).abortSignal(signal).returns<ReviewState[]>(),
    client.from('review_events').select('reviewed_at,outcome').eq('user_id',user)
      .gte('reviewed_at',vietnamMidnight(addDays(today,-6))).lt('reviewed_at',vietnamMidnight(addDays(today,1)))
      .limit(1000).abortSignal(signal).returns<{reviewed_at:string;outcome:ReviewOutcome}[]>(),
  ]);
  let states = initialStates.data ?? [];
  const missing = setupError(initialStates.error?.code);
  if (missing) {
    // Allow browsing even before the approved SQL has been applied.
    const legacy = await client.from('review_states').select('card_id,stage,due_at,updated_at').eq('user_id',user).abortSignal(signal).returns<Omit<ReviewState,'started_on'>[]>();
    if (legacy.error) { res.status(502).json({message:'Unable to load review states.'}); return; }
    states = legacy.data.map(s => ({...s,started_on:vietnamDate(s.updated_at)}));
  }
  if (cards.error || events.error || (initialStates.error && !missing)) { res.status(502).json({message:'Unable to load flashcards.'}); return; }
  const data: ReviewCatalog = { ...summarizeCards(cards.data,states,today), today, activity: summarizeActivity(events.data,today),
    write_available: Boolean(env.SUPABASE_SECRET_KEY) && !missing, setup_required: missing };
  res.json(data);
});

// Every privileged write binds user_id to the previously verified JWT, never to a browser body.
reviewsRouter.post('/:cardId/enroll', async (req,res) => {
  const id = cardId.safeParse(req.params.cardId);
  if (!id.success || (req.body !== undefined && !z.strictObject({}).safeParse(req.body).success)) {res.status(400).json({message:'Invalid card.'});return;}
  const server = createGradingSupabaseClient();
  if (!server) {res.status(503).json({message:'Review service is not configured.'});return;}
  const result = await server.rpc('english_add_review_card',{p_user_id:res.locals.user.id,p_card_id:id.data})
    .abortSignal(AbortSignal.timeout(8000)).returns<ReviewState>();
  if (result.error) {
    if (setupError(result.error.code)) {res.status(503).json({message:'Phase 5 SQL setup is required.'});return;}
    res.status(result.error.code==='P0002'?404:502).json({message:'Unable to enroll card.'});return;
  }
  res.json(result.data);
});

reviewsRouter.post('/:cardId/grade', async (req,res) => {
  const id = cardId.safeParse(req.params.cardId);
  const parsed = submission.safeParse(req.body);
  if (!id.success || !parsed.success) {res.status(400).json({message:'Invalid review submission.'});return;}
  const server = createGradingSupabaseClient();
  if (!server) {res.status(503).json({message:'Review service is not configured.'});return;}
  const result = await server.rpc('english_review_card',{
    p_user_id:res.locals.user.id,p_card_id:id.data,p_request_id:parsed.data.request_id,
    p_outcome:parsed.data.outcome,p_expected_updated_at:parsed.data.expected_updated_at,
  }).abortSignal(AbortSignal.timeout(8000)).returns<ReviewResult>();
  if (result.error) {
    if (setupError(result.error.code)) {res.status(503).json({message:'Phase 5 SQL setup is required.'});return;}
    const status = result.error.code==='PT409'?409:result.error.code==='P0002'?404:result.error.code==='22023'?400:502;
    res.status(status).json({message:status===409?'Card changed or is not due. Refresh the review list.':'Unable to save review.'});return;
  }
  res.json(result.data);
});
