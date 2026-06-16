import { Router } from 'express';
import { z } from 'zod';
import { validateBody } from '../middleware/validate.js';
import { authLimiter } from '../middleware/rateLimiter.js';

const router = Router();

const loginSchema = z.object({
  email: z.string().email('Invalid email address format'),
  password: z.string().min(12, 'Password must be at least 12 characters long')
});

// Appending Auth Limiter and Zod Validation
router.post('/login', authLimiter, validateBody(loginSchema), (req, res) => {
  // Mock check for testing 401/403
  const { email, password } = req.body;
  if (email === "honeypot@threat.com") {
    res.status(403).json({ error: "Forbidden", message: "Account is administratively locked." });
    return;
  }
  if (password !== "CorrectPassword123!") {
    res.status(401).json({ error: "Unauthorized", message: "Invalid credentials." });
    return;
  }
  res.status(200).json({ status: "success", message: "Authenticated successfully" });
});

export default router;