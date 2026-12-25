import assert from 'node:assert/strict';
import { generateKeyPairSync, randomUUID, sign } from 'node:crypto';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { vietnamDate, addDays, vietnamMidnight, summarizeActivity, summarizeCards } from '../dist/modules/reviews/review.model.js';

test('Vietnam day boundary, overdue status, and seven-day aggregation',()=>{
  assert.equal(vietnamDate('2026-12-24T16:59:59Z'),'2026-12-24');
  assert.equal(vietnamDate('2026-12-24T17:00:00Z'),'2026-12-25');
  assert.equal(addDays('2026-12-24',7),'2026-12-31');
  assert.equal(addDays('2026-12-31',1),'2027-01-01');
  assert.equal(vietnamMidnight('2026-12-25'),'2026-12-24T17:00:00.000Z');
  const cards=['A','B','C','D'].map(id=>({id,lesson_code:'T01',english:id,vietnamese:id}));
  const rows=[
    {card_id:'A',stage:0,started_on:'2026-12-24',due_at:vietnamMidnight('2026-12-25'),updated_at:'2026-12-24T08:00:00Z'},
    {card_id:'B',stage:2,started_on:'2026-12-20',due_at:vietnamMidnight('2026-12-27'),updated_at:'2026-12-24T08:00:00Z'},
    {card_id:'C',stage:4,started_on:'2026-12-01',due_at:null,updated_at:'2026-12-24T08:00:00Z'},
  ];
  assert.deepEqual(summarizeCards(cards,rows,'2026-12-25').counts,{new:1,due:1,scheduled:1,mastered:1});
  const activity=summarizeActivity([{reviewed_at:'2026-12-24T17:00:00Z',outcome:'remembered'},{reviewed_at:'2026-12-25T04:00:00Z',outcome:'again'},{reviewed_at:'2026-12-17T08:00:00Z',outcome:'again'}],'2026-12-25');
  assert.equal(activity.length,7);assert.deepEqual(activity.at(-1),{date:'2026-12-25',remembered:1,again:1});
});

test('review and journal routes scope every read/write to verified user and retry RPC ids',async()=>{
  const userId='11111111-1111-4111-8111-111111111111',otherId='22222222-2222-4222-8222-222222222222';
  const {publicKey,privateKey}=generateKeyPairSync('rsa',{modulusLength:2048});
  const jwk={...publicKey.export({format:'jwk'}),kid:'review-test',alg:'RS256',use:'sig'};
  const secret='sb_secret_test_fixture',publishable='sb_publishable_test_fixture';
  const cards=[{id:'T01-V01',english:'introduce',vietnamese:'gioi thieu',lesson_code:'T01'}];
  const states=new Map(),events=[],errors=[],drafts=[];
  const today=vietnamDate();
  let token,otherToken,server;
  const mock=createServer(async(req,res)=>{
    const url=new URL(req.url,'http://127.0.0.1');
    const send=(body,status=200)=>{res.statusCode=status;res.setHeader('Content-Type','application/json');res.end(JSON.stringify(body));};
    if(url.pathname==='/auth/v1/.well-known/jwks.json')return send({keys:[jwk]});
    const table=url.pathname.split('/').at(-1),params=url.searchParams,admin=req.headers.apikey===secret;
    const user=req.headers.authorization===`Bearer ${token}`?userId:req.headers.authorization===`Bearer ${otherToken}`?otherId:null;
    let body=''; for await(const chunk of req)body+=chunk;
    const payload=body?JSON.parse(body):{};
    if(url.pathname.includes('/rpc/')){
      if(!admin||![userId,otherId].includes(payload.p_user_id))return send({message:'Forbidden'},403);
      const key=payload.p_user_id+'|'+payload.p_card_id;
      if(!cards.some(c=>c.id===payload.p_card_id))return send({code:'P0002'},404);
      if(table==='english_add_review_card'){
        if(!states.has(key))states.set(key,{user_id:payload.p_user_id,card_id:payload.p_card_id,stage:0,started_on:today,due_at:vietnamMidnight(addDays(today,1)),updated_at:new Date().toISOString()});
        const {user_id,...state}=states.get(key);assert.equal(user_id,payload.p_user_id);return send(state);
      }
      if(table==='english_review_card'){
        const row=states.get(key);
        if(!row)return send({code:'P0002'},404);
        const {user_id,...state}=row;
        const previous=events.find(e=>e.user_id===user_id&&e.request_id===payload.p_request_id);
        if(previous)return previous.card_id===state.card_id&&previous.outcome===payload.p_outcome?send({state,duplicate:true}):send({code:'PT409'},409);
        if(row.updated_at!==payload.p_expected_updated_at||vietnamDate(row.due_at)>today||row.stage===4)return send({code:'PT409'},409);
        const stage=payload.p_outcome==='remembered'?row.stage+1:row.stage;
        const target=addDays(row.started_on,[1,3,7,14][stage]??0);
        row.stage=stage;row.due_at=stage===4?null:vietnamMidnight(payload.p_outcome==='again'?addDays(today,1):[target,addDays(today,1)].sort().at(-1));
        row.updated_at=new Date(Date.parse(row.updated_at)+1000).toISOString();
        events.push({user_id,card_id:row.card_id,request_id:payload.p_request_id,outcome:payload.p_outcome,reviewed_at:new Date().toISOString()});
        const result={...row};delete result.user_id;return send({state:result,duplicate:false});
      }
    }
    if(admin||!user||req.headers.apikey!==publishable)return send({message:'Unauthorized'},401);
    if(['review_states','review_events','error_logs','drafts'].includes(table)&&['GET','HEAD','PATCH'].includes(req.method)&&params.get('user_id')!==`eq.${user}`)return send({message:'Missing owner'},403);
    const projection=(row,select)=>Object.fromEntries(select.split(',').map(k=>[k,row[k]]));
    if(req.method==='HEAD'){
      const count=errors.filter(e=>e.user_id===user&&!e.resolved).length;
      res.setHeader('Content-Range',`*/${count}`);res.statusCode=200;return res.end();
    }
    if(req.method==='GET'){
      const select=params.get('select')??'';
      let rows=table==='vocabulary_cards'?cards:table==='review_states'?[...states.values()].filter(e=>e.user_id===user):table==='review_events'?events.filter(e=>e.user_id===user):table==='error_logs'?errors.filter(e=>e.user_id===user):table==='drafts'?drafts.filter(e=>e.user_id===user&&(!params.has('exercise_id')||params.get('exercise_id')===`eq.${e.exercise_id}`)):table==='exercises'?[{id:'T01-writing',kind:'writing'}]:[];
      if(table==='error_logs')res.setHeader('Content-Range',rows.length?`0-${rows.length-1}/${rows.length}`:'*/0');
      rows=table==='drafts'&&select.includes('exercise:')?rows.map(({exercise_id,content,updated_at})=>({exercise_id,content,updated_at,exercise:{title:'Writing',kind:'writing'}})):rows.map(row=>projection(row,select));
      return send(rows);
    }
    if(table==='error_logs'&&req.method==='POST'){
      if(payload.user_id!==user)return send({message:'Wrong user'},403);
      if(errors.some(e=>e.id===payload.id))return send({code:'23505'},409);
      const row={...payload,created_at:new Date().toISOString()};errors.push(row);return send(projection(row,params.get('select')),201);
    }
    if(table==='error_logs'&&req.method==='PATCH'){
      const row=errors.find(e=>e.user_id===user&&params.get('id')===`eq.${e.id}`);
      if(!row)return send([]);
      Object.assign(row,payload);return send([projection(row,params.get('select'))]);
    }
    if(table==='drafts'&&req.method==='POST'){
      if(payload.user_id!==user)return send({message:'Wrong owner'},403);
      const existing=drafts.find(e=>e.user_id===user&&e.exercise_id===payload.exercise_id);
      if(existing)Object.assign(existing,payload);else drafts.push(payload);
      return send(projection(payload,params.get('select')),201);
    }
    return send({message:'Unexpected request'},404);
  });
  await new Promise((resolve,reject)=>{mock.listen(0,'127.0.0.1',resolve);mock.once('error',reject);});
  const base=`http://127.0.0.1:${mock.address().port}`;
  process.env.SUPABASE_URL=base;process.env.SUPABASE_PUBLISHABLE_KEY=publishable;process.env.SUPABASE_SECRET_KEY=secret;
  const b64=v=>Buffer.from(JSON.stringify(v)).toString('base64url');
  const jwt=id=>{const input=`${b64({alg:'RS256',kid:jwk.kid,typ:'JWT'})}.${b64({iss:base+'/auth/v1',aud:'authenticated',sub:id,role:'authenticated',exp:Math.floor(Date.now()/1000)+300,iat:Math.floor(Date.now()/1000)})}`;return input+'.'+sign('RSA-SHA256',Buffer.from(input),privateKey).toString('base64url');};
  token=jwt(userId);otherToken=jwt(otherId);
  try{
    const {app}=await import('../dist/app.js');
    server=await new Promise((resolve,reject)=>{const instance=app.listen(0,'127.0.0.1',()=>resolve(instance));instance.once('error',reject);});
    const api=`http://127.0.0.1:${server.address().port}/api/v1`;
    const req=(path,method='GET',data,auth=token)=>fetch(api+path,{method,headers:{Authorization:`Bearer ${auth}`,'Content-Type':'application/json'},body:data===undefined?undefined:JSON.stringify(data)});
    const card=cards[0].id;
    assert.equal((await fetch(api+'/reviews')).status,401);
    let resp=await req('/reviews');assert.equal(resp.status,200);assert.equal((await resp.json()).counts.new,1);
    assert.equal((await req('/reviews/'+card+'/enroll','POST',{user_id:otherId})).status,400);
    resp=await req('/reviews/'+card+'/enroll','POST',{});assert.equal(resp.status,200);
    const first=await resp.json();assert.equal(vietnamDate(first.due_at),addDays(today,1));assert.equal(states.size,1);
    resp=await req('/reviews/'+card+'/enroll','POST',{});assert.equal((await resp.json()).updated_at,first.updated_at);assert.equal(states.size,1);
    resp=await req('/reviews','GET',undefined,otherToken);assert.equal((await resp.json()).counts.new,1);
    const submission={request_id:randomUUID(),outcome:'remembered',expected_updated_at:first.updated_at};
    assert.equal((await req('/reviews/'+card+'/grade','POST',submission)).status,409);
    // Simulate next review day in fixture only; check API idempotency and eligibility.
    const row=states.get(userId+'|'+card);row.started_on=addDays(today,-3);row.due_at=vietnamMidnight(today);row.stage=1;
    const forgotten={request_id:randomUUID(),outcome:'again',expected_updated_at:row.updated_at};
    resp=await req('/reviews/'+card+'/grade','POST',forgotten);assert.equal(resp.status,200);
    let result=await resp.json();assert.equal(result.state.stage,1);assert.equal(vietnamDate(result.state.due_at),addDays(today,1));
    resp=await req('/reviews/'+card+'/grade','POST',forgotten);assert.equal((await resp.json()).duplicate,true);assert.equal(events.length,1);
    row.due_at=vietnamMidnight(today);row.started_on=addDays(today,-4);
    resp=await req('/reviews/'+card+'/grade','POST',{request_id:randomUUID(),outcome:'remembered',expected_updated_at:row.updated_at});assert.equal(resp.status,200);result=await resp.json();assert.equal(result.state.stage,2);assert.equal(vietnamDate(result.state.due_at),addDays(today,3));
    assert.equal((await req('/reviews/'+card+'/grade','POST',{...submission,user_id:otherId})).status,400);
    const id=randomUUID(),entry={id,original_text:'I am work',correction:'I work',category:'grammar',note:'Use present simple',resolved:false,review_on:today};
    resp=await req('/journal/errors','POST',entry);assert.equal(resp.status,201);assert.equal(errors[0].user_id,userId);
    assert.equal((await req('/journal/errors/'+id,'PATCH',{resolved:true},otherToken)).status,404);
    resp=await req('/journal/errors/'+id,'PATCH',{resolved:true});assert.equal(resp.status,200);assert.equal((await resp.json()).resolved,true);
    resp=await req('/journal/drafts/T01-writing','PUT',{content:'My draft'});assert.equal(resp.status,200);
    resp=await req('/journal/drafts/T01-writing');assert.equal((await resp.json()).content,'My draft');
    resp=await req('/journal/drafts/T01-writing','GET',undefined,otherToken);assert.equal(await resp.json(),null);
    resp=await req('/journal');assert.equal(resp.status,200);const overview=await resp.json();assert.equal(overview.entries.length,1);assert.equal(overview.drafts.length,1);
    resp=await req('/journal','GET',undefined,otherToken);assert.equal((await resp.json()).entries.length,0);
  } finally{if(server)await new Promise(resolve=>server.close(resolve));await new Promise(resolve=>mock.close(resolve));}
});
