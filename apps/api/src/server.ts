import { app } from './app.js';
import { env } from './config/env.js';

app.listen(env.PORT, env.HOST, () => {
  console.log(`English Checkpoint API: http://${env.HOST}:${env.PORT}/api/v1`);
});
