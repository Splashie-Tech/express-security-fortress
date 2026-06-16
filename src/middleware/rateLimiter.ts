import rateLimit from 'express-rate-limit';

const createLimiter = (windowMs: number, max: number, message: string) => {
  return rateLimit({
    windowMs,
    max,
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false,  // Disable the `X-RateLimit-*` headers
    handler: (req, res) => {
      res.status(429).json({
        status: 429,
        error: 'Too Many Requests',
        message,
        retryAfter: Math.ceil(windowMs / 1000) + 's'
      });
    },
  });
};

// Global API Limiter (e.g., 100 requests per 15 mins)
export const globalLimiter = createLimiter(
  15 * 60 * 1000, 
  100, 
  'Too many requests from this IP, please try again later.'
);

// High-Risk Route Limiter (e.g., 5 requests per 15 mins)
export const authLimiter = createLimiter(
  15 * 60 * 1000, 
  5, 
  'Strict rate limit exceeded. Too many authentication attempts.'
);