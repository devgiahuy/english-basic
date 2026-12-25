import assert from 'node:assert/strict';
import { generateKeyPairSync, sign } from 'node:crypto';
import { createServer } from 'node:http';
import { test } from 'node:test';

// In-memory Supabase-shaped HTTP fixture: no hosted credentials, calls or mutations.
test('learning endpoints forward verified JWT and scope progress to its owner', async () => {
  const userId = '11111111-1111-4111-8111-111111111111';
  const { publicKey, privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
  const publicJwk = { ...publicKey.export({ format: 'jwk' }), kid: 'local-learning-test', alg: 'RS256', use: 'sig' };
  const lesson = { code: 'T01', week_number: 1, title: 'Test lesson', objective: 'Test objective', content_markdown: '**Lesson**' };
  const session = { code: 'T01-B1', lesson_code: 'T01', session_number: 1, title: 'Test session', task: 'Read and practise' };
  const card = { id: 'C01', lesson_code: 'T01', english: 'hello', vietnamese: 'xin chào' };
  let progress;
  let token;
  const calls = [];
  const mock = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1');
    res.setHeader('Content-Type', 'application/json');
    const send = (body, code = 200) => { res.statusCode = code; res.end(JSON.stringify(body)); };
    if (url.pathname === '/auth/v1/.well-known/jwks.json') return send({ keys: [publicJwk] });
    if (!url.pathname.startsWith('/rest/v1/')) return send({ message: 'Unexpected route' }, 404);
    if (req.headers.authorization !== `Bearer ${token}`) return send({ message: 'Missing user token' }, 401);
    const name = url.pathname.split('/').at(-1);
    calls.push({ name, method: req.method, filter: url.searchParams.get('user_id') });
    if (name === 'session_progress' && req.method === 'GET' && url.searchParams.get('user_id') !== `eq.${userId}`) return send({ message: 'Missing owner filter' }, 403);
    if (req.method === 'GET') {
      let rows = name === 'lessons' ? [lesson] : name === 'study_sessions' ? [session] : name === 'vocabulary_cards' ? [card] : name === 'session_progress' ? (progress ? [progress] : []) : [];
      const columns = url.searchParams.get('select');
      if (columns && columns !== '*') rows = rows.map(row => Object.fromEntries(columns.split(',').map(field=>[field,row[field]])));
      return send(req.headers.accept?.includes('application/vnd.pgrst.object+json') ? rows[0] : rows);
    }
    let body = '';
    for await (const chunk of req) body += chunk;
    const payload = JSON.parse(body);
    if (name !== 'session_progress') return send({ message: 'Unexpected write' }, 403);
    if (req.method === 'POST') {
      if (payload.user_id !== userId || payload.session_code !== session.code) return send({ message: 'Wrong user or session' }, 403);
      if (!progress || !req.headers.prefer?.includes('resolution=ignore-duplicates')) progress = { status: 'not_started', minutes_spent: 0, note: '', completed_at: null, ...progress, ...payload };
    } else if (req.method === 'PATCH') {
      if (url.searchParams.get('user_id') !== `eq.${userId}`) return send({ message: 'Missing owner filter' }, 403);
      if (progress?.status === 'not_started') progress = { ...progress, ...payload };
    }
    res.statusCode = 204; res.end();
  });
  await new Promise((resolve, reject) => { mock.listen(0, '127.0.0.1', resolve); mock.once('error', reject); });
  const supabaseUrl = `http://127.0.0.1:${mock.address().port}`;
  process.env.SUPABASE_URL = supabaseUrl;
  process.env.SUPABASE_PUBLISHABLE_KEY = 'local-mock-publishable';
  const base64 = value => Buffer.from(JSON.stringify(value)).toString('base64url');
  const input = `${base64({ alg: 'RS256', kid: publicJwk.kid, typ: 'JWT' })}.${base64({ iss: `${supabaseUrl}/auth/v1`, aud: 'authenticated', sub: userId, role: 'authenticated', exp: Math.floor(Date.now()/1000)+300, iat: Math.floor(Date.now()/1000), is_anonymous: false })}`;
  token = `${input}.${sign('RSA-SHA256', Buffer.from(input), privateKey).toString('base64url')}`;
  let server;
  try {
    const { app } = await import('../dist/app.js');
    server = await new Promise((resolve, reject) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); instance.once('error', reject); });
    const api = `http://127.0.0.1:${server.address().port}/api/v1/learning`;
    const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
    assert.equal((await fetch(`${api}/roadmap`)).status, 401);
    assert.equal((await fetch(`${api}/roadmap`, { headers: { Authorization: 'Bearer invalid' } })).status, 401);
    let response = await fetch(`${api}/roadmap`, { headers });
    assert.equal(response.status, 200); assert.equal(response.headers.get('cache-control'), 'no-store');
    let roadmap = await response.json();
    assert.equal(roadmap.total_sessions, 1); assert.equal(roadmap.total_vocabulary, 1); assert.equal(roadmap.completed_sessions, 0);
    assert.equal(roadmap.lessons[0].sessions[0].progress, null);
    assert.equal((await fetch(`${api}/lessons/invalid`, { headers })).status, 400);
    response = await fetch(`${api}/lessons/T01`, { headers }); assert.equal(response.status, 200);
    const detail = await response.json(); assert.equal(detail.content_markdown, '**Lesson**'); assert.equal(detail.vocabulary[0].english, 'hello');
    const patch = action => fetch(`${api}/sessions/T01-B1/progress`, { method: 'PATCH', headers, body: JSON.stringify(action) });
    assert.equal((await patch({ status: 'completed', note: '', minutes_spent: 10 })).status, 400);
    assert.equal((await patch({ status: 'in_progress', user_id: 'another-user' })).status, 400);
    response = await patch({ status: 'in_progress' }); assert.equal(response.status, 200); assert.equal((await response.json()).status, 'in_progress');
    response = await patch({ status: 'completed', note: 'Practised introduction', minutes_spent: 20 }); assert.equal(response.status, 200); assert.equal((await response.json()).status, 'completed');
    response = await patch({ status: 'in_progress' }); assert.equal(response.status, 200); assert.equal((await response.json()).status, 'completed');
    response = await fetch(`${api}/roadmap`, { headers }); roadmap = await response.json();
    assert.equal(roadmap.completed_sessions, 1); assert.equal(roadmap.minutes_spent, 20);
    assert.equal(calls.some(call => call.name === 'exercise_answer_keys'), false);
  } finally {
    if (server) await new Promise(resolve => server.close(resolve));
    await new Promise(resolve => mock.close(resolve));
  }
});
