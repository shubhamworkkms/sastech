const rateLimit = require('express-rate-limit');

const isTestEnv = process.env.NODE_ENV === 'test';

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isTestEnv ? 1000 : 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP. Please try again shortly.',
  },
});

const leadSubmissionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isTestEnv ? 200 : 12,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many enquiries submitted recently. Please wait a few minutes or call us directly.',
  },
});

const adminLoginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isTestEnv ? 100 : 8,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many failed login attempts. Please wait 15 minutes before trying again.',
  },
});

module.exports = {
  apiLimiter,
  leadSubmissionLimiter,
  adminLoginLimiter,
};
