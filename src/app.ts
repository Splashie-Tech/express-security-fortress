import express from 'express';
import { helmetMiddleware, corsMiddleware } from './middleware/security.js';
import { globalLimiter } from './middleware/rateLimiter.js';
import authRouter from './routes/auth.js';

const app = express();

app.use(express.json());
app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use('/api', globalLimiter);

// Routes
app.use('/api/auth', authRouter);

export default app;