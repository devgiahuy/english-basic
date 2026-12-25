import { Router } from 'express';
import { createUserSupabaseClient } from '../../lib/supabase.js';
import { requireAuth } from '../auth/auth.middleware.js';
import { checkpointCodes, evaluateCheckpoints, type CheckpointAttempt } from './checkpoints.js';

export const checkpointsRouter = Router();
checkpointsRouter.get('/', requireAuth, async (_req, res) => {
  const client = createUserSupabaseClient(res.locals.accessToken);
  const { data, error } = await client.from('exercises')
    .select('id,latest:attempts!attempts_exercise_id_fkey(correct_count,question_count,rubric_scores,response)')
    .in('checkpoint_code', checkpointCodes).eq('latest.user_id', res.locals.user.id)
    .order('created_at', {referencedTable:'latest',ascending:false}).order('id',{referencedTable:'latest',ascending:false})
    .limit(1,{referencedTable:'latest'}).abortSignal(AbortSignal.timeout(8000))
    .returns<{id:string;latest:CheckpointAttempt[]}[]>();
  if(error){res.status(502).json({message:'Unable to load checkpoints.'});return;}
  const attempts = new Map<string,CheckpointAttempt>();
  for(const row of data) if(row.latest[0]) attempts.set(row.id,row.latest[0]);
  res.json(evaluateCheckpoints(attempts));
});
