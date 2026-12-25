import assert from 'node:assert/strict';
import { generateKeyPairSync, randomUUID, sign } from 'node:crypto';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { gradeExercise, extractListeningScript, submissionSchema } from '../dist/modules/exercises/grading.js';

const quiz = { id: 'T01-quiz', session_code: 'T01-B1', kind: 'quiz', checkpoint_code: null, title: 'Quiz', prompt_markdown: 'Choose', questions: [
  { id: 'q1', prompt: 'I ___ in QC.', options: [{id:'A',text:'work'},{id:'B',text:'works'}] },
  { id: 'q2', prompt: 'Repeat?', options: [{id:'A',text:'Could you repeat?'},{id:'B',text:'No.'}] },
], rubric: {} };
const key = [{ questionId: 'q1', answer: 'A', explanation: 'First person.' }, { questionId: 'q2', answer: 'A', explanation: 'Polite request.' }];
const practice = { ...quiz, id: 'T01-speaking', kind: 'speaking', questions: [], rubric: { maxScore: 2, criteria: [{id:'content',label:'Content',max:2}] } };
const listening = { ...quiz, id: 'T01-listening', kind: 'listening', questions: [] };
const placementSpeaking = {...practice,id:'placement-speaking',checkpoint_code:'placement',rubric:{maxScore:8,criteria:['content','accuracy','clarity','interaction'].map(id=>({id,label:id,max:2}))}};
const references = [{kind:'reference',markdown:'Answer: 18'}, {kind:'script',markdown:'> Eighteen cartons.'}];
const submitQuiz = (answers, request_id=randomUUID()) => ({mode:'quiz',answers,request_id,duration_seconds:30});
const submitPractice = (rubric_scores, request_id=randomUUID()) => ({mode:'practice',text:'I work in quality control.',rubric_scores,request_id,duration_seconds:50});

test('grade quiz on server and self-assess practice without inventing scores', () => {
  const result = gradeExercise(quiz, submitQuiz({q1:'A',q2:'B'}), key);
  assert.equal(result.correct_count, 1); assert.equal(result.question_count, 2); assert.equal(result.response.review[1].answer,'A');
  assert.throws(()=>gradeExercise(quiz,submitQuiz({q1:'A'}),key),{status:400});
  assert.throws(()=>gradeExercise(quiz,submitQuiz({q1:'A',q2:'Z'}),key),{status:400});
  assert.throws(()=>gradeExercise(quiz,submitQuiz({q1:'A',q2:'B'}),[key[0]]),{status:502});
  assert.equal(submissionSchema.safeParse({...submitQuiz({q1:'A',q2:'B'}),user_id:randomUUID()}).success,false);
  assert.equal(submissionSchema.safeParse(submitPractice({content:-1})).success,false);
  const self=gradeExercise(practice,submitPractice({content:1}),undefined);
  assert.equal(self.correct_count,null); assert.deepEqual(self.rubric_scores,{content:1});
  assert.deepEqual(self.response.references,[]);
  assert.throws(()=>gradeExercise(practice,submitPractice({content:3}),undefined),{status:400});
  assert.throws(()=>gradeExercise(practice,submitPractice({other:1}),undefined),{status:400});
  assert.equal(gradeExercise(listening,submitPractice({}),references).rubric_scores,null);
  assert.equal(extractListeningScript(references),'Eighteen cartons.');
});

test('all seeded exercises support current grader including intentionally missing practice references',()=>{
  const sql=readFileSync(new URL('../../../supabase/seed.sql',import.meta.url),'utf8');
  function rows(table) {
    const start=sql.indexOf('insert into public.'+table);
    const statement=sql.slice(start,sql.indexOf('on conflict',start));
    const output=[]; let row=null;
    for(const match of statement.slice(statement.indexOf(' values')+7).matchAll(/'((?:''|[^'])*)'|\bnull\b|::jsonb|[(),]/g)){
      if(match[0]==='(')row=[];
      else if(match[0]===')'){if(row)output.push(row);row=null;}
      else if(row&&(match[1]!==undefined||match[0]==='null'))row.push(match[1]===undefined?null:match[1].replaceAll("''","'"));
    }
    return output;
  }
  const exercises=rows('exercises');
  const keys=new Map(rows('exercise_answer_keys').map(r=>[r[0],JSON.parse(r[1])]));
  assert.equal(exercises.length,77); assert.equal(keys.size,68);
  let totalQuizQuestions=0;
  for(const [id,,kind,,, ,questionsJSON,rubricJSON] of exercises){
    const questions=JSON.parse(questionsJSON),rubric=JSON.parse(rubricJSON),answers=keys.get(id);
    const example=kind==='quiz'?submitQuiz(Object.fromEntries(answers.map(a=>[a.questionId,a.answer]))):submitPractice(Object.fromEntries((rubric.criteria??[]).map(c=>[c.id,c.max])));
    const result=gradeExercise({id,kind,questions,rubric},example,answers);
    if(kind==='quiz'){assert.equal(result.correct_count,result.question_count);totalQuizQuestions+=result.question_count;}
  }
  assert.equal(totalQuizQuestions,34);
});

test('authenticated HTTP flow protects keys, scopes history and saves idempotent attempts', async ()=>{
  const userId='11111111-1111-4111-8111-111111111111', otherId='22222222-2222-4222-8222-222222222222';
  const {publicKey,privateKey}=generateKeyPairSync('rsa',{modulusLength:2048});
  const jwk={...publicKey.export({format:'jwk'}),kid:'exercise-test',alg:'RS256',use:'sig'};
  const secret='sb_secret_local_fixture_only';
  const publishable='sb_publishable_local_fixture_only';
  let token, otherToken, server;
  const attempts=[], calls=[];
  const mock=createServer(async(req,res)=>{
    const url=new URL(req.url,'http://127.0.0.1');
    const send=(body,status=200)=>{res.statusCode=status;res.setHeader('Content-Type','application/json');res.end(JSON.stringify(body));};
    if(url.pathname==='/auth/v1/.well-known/jwks.json')return send({keys:[jwk]});
    const table=url.pathname.split('/').at(-1), params=url.searchParams;
    const admin=req.headers.apikey===secret;
    const user=req.headers.authorization===`Bearer ${token}`?userId:req.headers.authorization===`Bearer ${otherToken}`?otherId:null;
    calls.push({table,method:req.method,admin,user});
    if(!admin&&(!user||req.headers.apikey!==publishable))return send({message:'Unauthorized'},401);
    if(table==='exercise_answer_keys'){
      if(!admin)return send({message:'Forbidden'},403);
      const id=params.get('exercise_id');
      return send(id===`eq.${quiz.id}`?[{answers:key}]:id===`eq.${listening.id}`?[{answers:references}]:[]);
    }
    if(table==='exercises'&&req.method==='GET'){
      if(admin)return send({message:'Exercise must use user token'},403);
      const rows=[quiz,practice,listening,placementSpeaking].filter(x=>(!params.has('id')||params.get('id')===`eq.${x.id}`)&&(!params.has('checkpoint_code')||Boolean(x.checkpoint_code)));
      const fields=params.get('select');
      if(fields.includes('latest:attempts!')){
        if(params.get('latest.user_id')!==`eq.${user}`)return send({message:'Missing owner filter'},403);
        return send(rows.map(row=>({...Object.fromEntries(Object.entries(row).filter(([field])=>!['questions','prompt_markdown'].includes(field))),latest:attempts.filter(a=>a.exercise_id===row.id&&a.user_id===user).slice(-1).map(a=>Object.fromEntries(Object.entries(a).filter(([field])=>!(params.has('checkpoint_code')?['feedback','user_id','request_id']:['response','feedback','user_id','request_id']).includes(field))))})));
      }
      return send(rows.map(row=>Object.fromEntries(fields.split(',').map(field=>[field,row[field]]))));
    }
    if(table==='attempts'&&req.method==='GET'){
      if(admin||params.get('user_id')!==`eq.${user}`)return send({message:'Missing user filter'},403);
      const rows=attempts.filter(a=>a.user_id===user&&['id','exercise_id','request_id'].every(field=>!params.has(field)||params.get(field)===`eq.${a[field]}`));
      return send(rows.map(row=>Object.fromEntries(params.get('select').split(',').map(field=>[field,row[field]]))));
    }
    if(table==='attempts'&&req.method==='POST'){
      if(!admin)return send({message:'Forbidden'},403);
      let body='';for await(const chunk of req)body+=chunk;
      const payload=JSON.parse(body);
      if(attempts.some(a=>a.user_id===payload.user_id&&a.request_id===payload.request_id))return send({code:'23505',message:'Duplicate'},409);
      const row={...payload,id:randomUUID(),created_at:new Date().toISOString()};attempts.push(row);
      return send(Object.fromEntries(params.get('select').split(',').map(field=>[field,row[field]])),201);
    }
    return send({message:'Unexpected request'},404);
  });
  await new Promise((resolve,reject)=>{mock.listen(0,'127.0.0.1',resolve);mock.once('error',reject);});
  const base=`http://127.0.0.1:${mock.address().port}`;
  process.env.SUPABASE_URL=base;process.env.SUPABASE_PUBLISHABLE_KEY=publishable;process.env.SUPABASE_SECRET_KEY=secret;
  const b64=v=>Buffer.from(JSON.stringify(v)).toString('base64url');
  const jwt=id=>{const input=`${b64({alg:'RS256',kid:jwk.kid,typ:'JWT'})}.${b64({iss:base+'/auth/v1',aud:'authenticated',sub:id,role:'authenticated',exp:Math.floor(Date.now()/1000)+300,iat:Math.floor(Date.now()/1000)})}`;return input+'.'+sign('RSA-SHA256',Buffer.from(input),privateKey).toString('base64url');};
  token=jwt(userId);otherToken=jwt(otherId);
  try {
    const {app}=await import('../dist/app.js');
    server=await new Promise((resolve,reject)=>{const instance=app.listen(0,'127.0.0.1',()=>resolve(instance));instance.once('error',reject);});
    const api=`http://127.0.0.1:${server.address().port}/api/v1/exercises`;
    const headers=(t=token)=>({Authorization:`Bearer ${t}`,'Content-Type':'application/json'});
    const get=(path='',t=token)=>fetch(api+path,{headers:headers(t)});
    const post=(id,body,t=token)=>fetch(api+'/'+id+'/attempts',{method:'POST',headers:headers(t),body:JSON.stringify(body)});
    assert.equal((await fetch(api)).status,401);
    let resp=await get();assert.equal(resp.status,200);
    assert.equal((await resp.json()).exercises[0].latest_attempt,null);
    resp=await get('/'+quiz.id);assert.equal(resp.status,200);assert.equal(resp.headers.get('cache-control'),'no-store');
    assert.equal((await resp.json()).questions.length,2);assert.equal(calls.some(c=>c.table==='exercise_answer_keys'),false);
    resp=await get('/'+listening.id+'/listening-script');assert.deepEqual(await resp.json(),{script:'Eighteen cartons.'});
    assert.equal((await get('/'+quiz.id+'/listening-script')).status,404);
    assert.equal((await post(quiz.id,submitQuiz({q1:'A'}))).status,400);
    const submission=submitQuiz({q1:'A',q2:'B'});
    resp=await post(quiz.id,submission);assert.equal(resp.status,201);
    const saved=await resp.json();assert.equal(saved.correct_count,1);assert.equal(saved.response.review[1].answer,'A');assert.equal(attempts[0].user_id,userId);
    resp=await post(quiz.id,submission);assert.equal(resp.status,200);assert.equal((await resp.json()).id,saved.id);assert.equal(attempts.length,1);
    assert.equal((await post(practice.id,submitPractice({content:2},submission.request_id))).status,409);
    assert.equal((await get('/'+quiz.id+'/attempts/'+saved.id,otherToken)).status,404);
    resp=await get('/'+quiz.id+'/attempts/'+saved.id);assert.equal(resp.status,200);
    resp=await get();assert.equal((await resp.json()).exercises[0].latest_attempt.id,saved.id);
    resp=await post(practice.id,submitPractice({content:2}));assert.equal(resp.status,201);assert.equal((await resp.json()).correct_count,null);
    const checkpointUrl=api.replace('/exercises','/checkpoints');
    assert.equal((await fetch(checkpointUrl)).status,401);
    const assessed={...submitPractice({content:2,accuracy:2,clarity:1,interaction:1}),assessment:{speaking_seconds:45}};
    resp=await post(placementSpeaking.id,assessed);assert.equal(resp.status,201);
    resp=await fetch(checkpointUrl,{headers:headers()});assert.equal(resp.status,200);assert.equal(resp.headers.get('cache-control'),'no-store');
    const report=await resp.json();assert.equal(report.checkpoints[0].criteria.find(c=>c.id==='placement-speaking-speech').value,'45 giây');
    assert.equal(JSON.stringify(report).includes(assessed.text),false);
    const otherReport=await (await fetch(checkpointUrl,{headers:headers(otherToken)})).json();
    assert.equal(otherReport.checkpoints[0].criteria.find(c=>c.id==='placement-speaking-speech').state,'missing');
    assert.ok(calls.filter(c=>c.table==='exercise_answer_keys').every(c=>c.admin));
    assert.ok(calls.filter(c=>c.table==='attempts'&&c.method==='POST').every(c=>c.admin));
    const {env}=await import('../dist/config/env.js');
    env.SUPABASE_SECRET_KEY='';
    resp=await get();assert.equal((await resp.json()).grading_available,false);
    assert.equal((await post(quiz.id,submitQuiz({q1:'A',q2:'A'}))).status,503);
  } finally {if(server)await new Promise(resolve=>server.close(resolve));await new Promise(resolve=>mock.close(resolve));}
});
