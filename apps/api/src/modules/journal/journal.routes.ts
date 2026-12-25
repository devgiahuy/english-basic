import { Router } from 'express';
import { z } from 'zod';
import type { ErrorEntry, ExerciseDraft, ExerciseKind, JournalDraft, JournalOverview } from '@english-checkpoint/shared';
import { createUserSupabaseClient } from '../../lib/supabase.js';
import { requireAuth } from '../auth/auth.middleware.js';
import { vietnamDate } from '../reviews/review.model.js';

export const journalRouter = Router();
journalRouter.use(requireAuth, (_req,res,next)=>{res.setHeader('Cache-Control','no-store');next();});
const category = z.enum(['grammar','vocabulary','pronunciation','listening','writing','data','other']);
const values = {
  original_text:z.string().trim().min(1).max(2000), correction:z.string().trim().min(1).max(2000),
  category, note:z.string().trim().max(4000), resolved:z.boolean(), review_on:z.iso.date().nullable(),
};
const createError = z.strictObject({id:z.uuid(),...values});
const patchError = z.strictObject(values).partial().refine(value=>Object.keys(value).length>0);
const exerciseId = z.string().regex(/^[A-Za-z0-9-]{1,80}$/);
const columns='id,original_text,correction,category,note,resolved,review_on,created_at';
const legacyCols='id,original_text,correction,category,note,resolved,created_at';
const draftCols='exercise_id,content,updated_at';
const missingDate = (code:string|undefined)=>code==='42703'||code==='PGRST204';

journalRouter.get('/',async (_req,res)=>{
  const user=res.locals.user.id as string, client=createUserSupabaseClient(res.locals.accessToken);
  const signal=AbortSignal.timeout(8000);
  const [initial,unresolved,drafts]=await Promise.all([
    client.from('error_logs').select(columns,{count:'exact'}).eq('user_id',user).order('created_at',{ascending:false}).order('id',{ascending:false}).limit(100).abortSignal(signal).returns<ErrorEntry[]>(),
    client.from('error_logs').select('id',{count:'exact',head:true}).eq('user_id',user).eq('resolved',false).abortSignal(signal),
    client.from('drafts').select(draftCols+',exercise:exercises!drafts_exercise_id_fkey(title,kind)').eq('user_id',user).order('updated_at',{ascending:false}).abortSignal(signal)
      .returns<(ExerciseDraft&{exercise:{title:string;kind:ExerciseKind}|null})[]>(),
  ]);
  const setup=missingDate(initial.error?.code);
  let entries=initial.data ?? [], count=initial.count??0;
  if (setup) {
    const legacy=await client.from('error_logs').select(legacyCols,{count:'exact'}).eq('user_id',user).order('created_at',{ascending:false}).order('id',{ascending:false}).limit(100).abortSignal(signal).returns<Omit<ErrorEntry,'review_on'>[]>();
    if (legacy.error){res.status(502).json({message:'Unable to load error journal.'});return;}
    entries=legacy.data.map(e=>({...e,review_on:null}));count=legacy.count??0;
  }
  if ((initial.error&&!setup)||unresolved.error||drafts.error){res.status(502).json({message:'Unable to load journal.'});return;}
  const visibleDrafts:JournalDraft[]=drafts.data.filter(d=>d.exercise!==null).map(({exercise,...draft})=>({...draft,title:exercise!.title,kind:exercise!.kind}));
  const data:JournalOverview={entries,drafts:visibleDrafts,unresolved_count:unresolved.count??0,total_errors:count,today:vietnamDate(),setup_required:setup};
  res.json(data);
});

journalRouter.post('/errors',async (req,res)=>{
  const parsed=createError.safeParse(req.body);
  if(!parsed.success){res.status(400).json({message:'Invalid error entry.'});return;}
  const user=res.locals.user.id as string,client=createUserSupabaseClient(res.locals.accessToken),signal=AbortSignal.timeout(8000);
  const result=await client.from('error_logs').insert({...parsed.data,user_id:user}).select(columns).abortSignal(signal).single<ErrorEntry>();
  if(result.error?.code==='23505'){
    const existing=await client.from('error_logs').select(columns).eq('user_id',user).eq('id',parsed.data.id).abortSignal(signal).maybeSingle<ErrorEntry>();
    if(!existing.error&&existing.data){res.json(existing.data);return;}
    res.status(409).json({message:'Entry already exists.'});return;
  }
  if(result.error){res.status(missingDate(result.error.code)?503:502).json({message:'Unable to save error entry.'});return;}
  res.status(201).json(result.data);
});

journalRouter.patch('/errors/:id',async (req,res)=>{
  const id=z.uuid().safeParse(req.params.id), parsed=patchError.safeParse(req.body);
  if(!id.success||!parsed.success){res.status(400).json({message:'Invalid error entry.'});return;}
  const client=createUserSupabaseClient(res.locals.accessToken);
  const result=await client.from('error_logs').update(parsed.data).eq('id',id.data).eq('user_id',res.locals.user.id)
    .select(columns).abortSignal(AbortSignal.timeout(8000)).maybeSingle<ErrorEntry>();
  if(result.error){res.status(missingDate(result.error.code)?503:502).json({message:'Unable to update error entry.'});return;}
  if(!result.data){res.status(404).json({message:'Error entry not found.'});return;}
  res.json(result.data);
});

journalRouter.get('/drafts/:exerciseId',async(req,res)=>{
  const id=exerciseId.safeParse(req.params.exerciseId);
  if(!id.success){res.status(400).json({message:'Invalid exercise.'});return;}
  const client=createUserSupabaseClient(res.locals.accessToken);
  const result=await client.from('drafts').select(draftCols).eq('user_id',res.locals.user.id).eq('exercise_id',id.data)
    .abortSignal(AbortSignal.timeout(8000)).maybeSingle<ExerciseDraft>();
  if(result.error){res.status(502).json({message:'Unable to load draft.'});return;}
  res.json(result.data);
});

journalRouter.put('/drafts/:exerciseId',async(req,res)=>{
  const id=exerciseId.safeParse(req.params.exerciseId), parsed=z.strictObject({content:z.string().trim().min(1).max(8000)}).safeParse(req.body);
  if(!id.success||!parsed.success){res.status(400).json({message:'Invalid draft.'});return;}
  const client=createUserSupabaseClient(res.locals.accessToken),signal=AbortSignal.timeout(8000);
  const exercise=await client.from('exercises').select('id,kind').eq('id',id.data).abortSignal(signal).maybeSingle<{id:string;kind:ExerciseKind}>();
  if(exercise.error){res.status(502).json({message:'Unable to verify exercise.'});return;}
  if(!exercise.data||exercise.data.kind==='quiz'){res.status(404).json({message:'Practice exercise not found.'});return;}
  const result=await client.from('drafts').upsert({user_id:res.locals.user.id,exercise_id:id.data,content:parsed.data.content,updated_at:new Date().toISOString()},{onConflict:'user_id,exercise_id'})
    .select(draftCols).abortSignal(signal).single<ExerciseDraft>();
  if(result.error){res.status(502).json({message:'Unable to save draft.'});return;}
  res.json(result.data);
});
