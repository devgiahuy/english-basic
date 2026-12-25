import { Router } from 'express';
import { requireAuth } from './auth.middleware.js';

export const authRouter = Router();
authRouter.get('/me', requireAuth, (_request, response) => {
  response.set('Cache-Control', 'no-store').json(response.locals.user);
});
