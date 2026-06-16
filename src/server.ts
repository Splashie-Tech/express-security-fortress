// src/server.ts
import app from './app.js';
import { env } from './config/env.js';

app.listen(env.PORT, () => {
  console.log(` Fortress API engaged and listening on: http://localhost:${env.PORT}`);
});