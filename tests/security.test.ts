import { describe, it, expect } from '@jest/globals';
const request = require('supertest');
import app from '../src/app.js';

describe('🔒 Production Security Architecture Integration Tests', () => {
  
  // 1. Test 400 Bad Request
  it('should return a structured 400 when input validation fails', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: "invalid-email", password: "short" });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error', 'Bad Request');
    expect(response.body.details.length).toBeGreaterThan(0);
  });

  // 2. Test 401 Unauthorized
  it('should return a structured 401 when invalid credentials are provided', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: "validuser@test.com", password: "WrongPassword123!" });

    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty('error', 'Unauthorized');
  });

  // 3. Test 403 Forbidden
  it('should return a structured 403 when trying to access locked resources', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: "honeypot@threat.com", password: "CorrectPassword123!" });

    expect(response.status).toBe(403);
    expect(response.body).toHaveProperty('error', 'Forbidden');
  });

  // 4. Test 429 Too Many Requests
  it('should trigger rate-limiting and return custom 429 status code', async () => {
    // The auth rate limiter allows 5 requests per window. We trip it on the 6th.
    const payload = { email: "user@test.com", password: "CorrectPassword123!" };

    for (let i = 0; i < 5; i++) {
      await request(app).post('/api/auth/login').send(payload);
    }

    const triggerResponse = await request(app).post('/api/auth/login').send(payload);
    expect(triggerResponse.status).toBe(429);
    expect(triggerResponse.body).toHaveProperty('error', 'Too Many Requests');
    expect(triggerResponse.body).toHaveProperty('retryAfter');
  });
});

// Use imported `expect` from '@jest/globals'
