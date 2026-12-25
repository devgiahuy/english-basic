import cors from 'cors';
import express, { type ErrorRequestHandler } from 'express';
import helmet from 'helmet';
import { fileURLToPath } from 'node:url';
import { env } from './config/env.js';
import { healthRouter } from './modules/health/health.routes.js';
import { authRouter } from './modules/auth/auth.routes.js';
import { learningRouter } from './modules/learning/learning.routes.js';
import { exercisesRouter } from './modules/exercises/exercises.routes.js';
import { reviewsRouter } from './modules/reviews/reviews.routes.js';
import { journalRouter } from './modules/journal/journal.routes.js';
import { checkpointsRouter } from './modules/exercises/checkpoints.routes.js';

export const app = express();

app.disable('x-powered-by');
app.use(helmet(env.SERVE_WEB ? {contentSecurityPolicy:{directives:{
  connectSrc:["'self'",new URL(env.SUPABASE_URL).origin], mediaSrc:["'self'","blob:"],
  // HTTPS is enforced by the deployment platform. Keep local HTTP smoke tests usable.
  upgradeInsecureRequests:env.CLIENT_URL.startsWith('https:')?[]:null,
}}} : {}));
app.use(cors({ origin: env.CLIENT_URL }));
app.use(express.json({ limit: '1mb' }));
app.use('/api', (_req,res,next)=>{res.setHeader('Cache-Control','no-store');next();});
app.use('/api/v1/health', healthRouter);
app.use('/api/v1', authRouter);
app.use('/api/v1/learning', learningRouter);
app.use('/api/v1/exercises', exercisesRouter);
app.use('/api/v1/reviews', reviewsRouter);
app.use('/api/v1/journal', journalRouter);
app.use('/api/v1/checkpoints', checkpointsRouter);

// API routes always respond with JSON, including unknown paths.
app.use('/api', (_req,res)=>{res.status(404).json({message:'Route not found.'});});
if(env.SERVE_WEB){
  const webDist=fileURLToPath(new URL('../../web/dist/',import.meta.url));
  app.use('/assets',express.static(fileURLToPath(new URL('../../web/dist/assets/',import.meta.url)),{immutable:true,maxAge:'1y',index:false,dotfiles:'deny'}));
  app.use(express.static(webDist,{index:false,dotfiles:'deny',setHeaders:res=>res.setHeader('Cache-Control','no-cache')}));
  app.use((req,res,next)=>{
    if((req.method==='GET'||req.method==='HEAD')&&!req.path.includes('.')&&!req.path.startsWith('/assets/')){
      res.sendFile('index.html',{root:webDist,headers:{'Cache-Control':'no-store'}},error=>{if(error)next(error);});return;
    }
    next();
  });
}
app.use((_request, response) => {
  response.status(404).json({ message: 'Route not found.' });
});

const errorHandler: ErrorRequestHandler = (error, _request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }
  if (error instanceof SyntaxError && 'status' in error && error.status === 400) {
    response.status(400).json({ message: 'Invalid JSON body.' });
    return;
  }
  if (error?.status === 404 || error?.status === 413) {
    response.status(error.status).json({message:error.status===404?'Route not found.':'Request body too large.'});
    return;
  }
  console.error('API request failed:', error instanceof Error ? error.name : 'Unknown error');
  response.status(500).json({ message: 'Internal server error.' });
};

app.use(errorHandler);

// Vercel's Express integration imports this entrypoint as a serverless handler.
// Local development and the standalone production service still use server.ts.
export default app;
