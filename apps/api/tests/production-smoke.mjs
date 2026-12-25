// Run after npm run build:production. This test starts an ephemeral local server,
// uses no real credentials, and never calls a hosted database.
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
process.env.NODE_ENV='production';
process.env.SERVE_WEB='true';
process.env.CLIENT_URL='http://localhost:4000';
process.env.SUPABASE_URL='https://gnsaibyigcfrhangvezv.supabase.co';
process.env.SUPABASE_PUBLISHABLE_KEY='';
process.env.SUPABASE_SECRET_KEY='';
delete process.env.DOTENV_CONFIG_PATH;
const {app}=await import('../dist/app.js');
const server=await new Promise((resolve,reject)=>{const s=app.listen(0,'127.0.0.1',()=>resolve(s));s.once('error',reject);});
const base='http://127.0.0.1:'+server.address().port;
try {
  const root=await fetch(base+'/checkpoints');
  assert.equal(root.status,200);
  assert.match(root.headers.get('content-type'),/text\/html/);
  assert.equal(root.headers.get('cache-control'),'no-store');
  assert.match(root.headers.get('content-security-policy'),/connect-src 'self' https:\/\/gnsaibyigcfrhangvezv\.supabase\.co/);
  assert.match(root.headers.get('content-security-policy'),/media-src 'self' blob:/);
  const html=await root.text();
  const asset=html.match(/src="(\/assets\/[^"]+\.js)"/)?.[1];assert.ok(asset);
  const js=await fetch(base+asset);assert.equal(js.status,200);assert.match(js.headers.get('cache-control'),/immutable/);
  assert.equal((await fetch(base+'/assets/absent.js')).status,404);
  const health=await fetch(base+'/api/v1/health');assert.equal(health.status,200);assert.equal(health.headers.get('cache-control'),'no-store');
  const denied=await fetch(base+'/api/v1/checkpoints');assert.equal(denied.status,401);
  const absent=await fetch(base+'/api/v1/absent');assert.equal(absent.status,404);assert.match(absent.headers.get('content-type'),/application\/json/);
  assert.equal((await fetch(base+'/api/v1/health/supabase')).status,404);
  const assets=new URL('../../web/dist/assets/',import.meta.url);
  for(const file of await readdir(assets)){
    const contents=await readFile(new URL(file,assets),'utf8');
    assert.ok(!/sb_secret_[A-Za-z0-9_-]{20,}/.test(contents),'Unexpected secret-key-shaped string in browser asset');
  }
  console.log('PASS: SPA fallback, asset caching, API JSON/authorization/no-store, CSP, disabled diagnostics API, bundle secret scan.');
} finally {
  await new Promise(resolve=>server.close(resolve));
}
