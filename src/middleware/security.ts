import helmet from 'helmet';
import cors from 'cors';
import { env } from '../config/env.js';

// Strict Helmet Configuration
export const helmetMiddleware = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'"],
      imgSrc: ["'self'", "data:"],
      connectSrc: ["'self'"],
      upgradeInsecureRequests: [], // Force HTTPS conversions
    },
  },
  frameguard: { action: 'deny' }, // Anti-Clickjacking
  hsts: {
    maxAge: 31536000, // 1 Year in seconds
    includeSubDomains: true,
    preload: true,
  },
  hidePoweredBy: true, // Strips X-Powered-By
});

// Explicit Environment-Driven CORS
export const corsMiddleware = cors({
  origin: (origin, callback) => {
    // Allow server-to-server or tools like Postman/tests (where origin is undefined) conditionally if required,
    // but validate strictly against the ENV in production web flows.
    if (!origin || origin === env.CORS_ORIGIN) {
      callback(null, true);
    } else {
      callback(new Error('Blocked by CORS policy: Explicit origin mismatch.'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
});