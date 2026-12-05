const jwt = require('jsonwebtoken');
const env = require('../config/env');
const User = require('../models/User');
const Admin = require('../models/Admin');

function extractToken(req, cookieName) {
  if (req.cookies && req.cookies[cookieName]) {
    return req.cookies[cookieName];
  }
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  return null;
}

async function optionalUser(req, res, next) {
  try {
    const token = extractToken(req, 'sas_user_token');
    if (!token) return next();

    const decoded = jwt.verify(token, env.jwtSecret);
    if (decoded && decoded.type === 'user' && decoded.id) {
      const user = await User.findById(decoded.id).lean();
      if (user && user.status === 'active') {
        req.user = user;
      }
    }
  } catch {
    // Optional auth ignores expired/invalid tokens for public browsing
  }
  return next();
}

async function protectUser(req, res, next) {
  try {
    const token = extractToken(req, 'sas_user_token');
    if (!token) {
      return res.status(401).json({ success: false, message: 'Authentication required.' });
    }
    const decoded = jwt.verify(token, env.jwtSecret);
    if (!decoded || decoded.type !== 'user' || !decoded.id) {
      return res.status(401).json({ success: false, message: 'Invalid user session.' });
    }

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ success: false, message: 'User account not found.' });
    }
    if (user.status !== 'active') {
      return res.status(403).json({
        success: false,
        message: 'Your account has been suspended or deactivated. Please contact SAS Techs support.',
      });
    }

    req.user = user;
    return next();
  } catch {
    return res.status(401).json({ success: false, message: 'Session expired or invalid. Please sign in again.' });
  }
}

async function protectAdmin(req, res, next) {
  try {
    const token = extractToken(req, 'sas_admin_token');
    if (!token) {
      return res.status(401).json({ success: false, message: 'Admin authentication required.' });
    }
    const decoded = jwt.verify(token, env.adminJwtSecret);
    if (!decoded || decoded.type !== 'admin' || !decoded.id) {
      return res.status(401).json({ success: false, message: 'Invalid admin token.' });
    }

    const admin = await Admin.findById(decoded.id);
    if (!admin || !admin.active) {
      return res.status(403).json({ success: false, message: 'Admin access revoked or inactive.' });
    }
    if (!['admin', 'superadmin'].includes(admin.role)) {
      return res.status(403).json({ success: false, message: 'Insufficient role permissions.' });
    }

    req.admin = admin;
    return next();
  } catch {
    return res.status(401).json({ success: false, message: 'Admin session expired. Please log in again.' });
  }
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.admin || !roles.includes(req.admin.role)) {
      return res.status(403).json({ success: false, message: 'Forbidden: insufficient role privileges.' });
    }
    return next();
  };
}

module.exports = {
  optionalUser,
  protectUser,
  protectAdmin,
  requireRole,
};
