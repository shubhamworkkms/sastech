const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const env = require('../config/env');
const User = require('../models/User');
const Lead = require('../models/Lead');
const { logActivity, createNotification } = require('../services/activityService');

const oauthClient = env.googleClientId ? new OAuth2Client(env.googleClientId) : null;

function setUserCookie(res, user) {
  const token = jwt.sign(
    { id: user._id.toString(), type: 'user', email: user.email },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );

  res.cookie('sas_user_token', token, {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return token;
}

exports.getGoogleStatus = (req, res) => {
  res.json({
    success: true,
    configured: Boolean(env.googleClientId),
    clientId: env.googleClientId || null,
  });
};

exports.googleLogin = async (req, res, next) => {
  try {
    if (!env.googleClientId || !oauthClient) {
      return res.status(503).json({
        success: false,
        message: 'Google OAuth is not configured on this server.',
      });
    }

    const { credential } = req.body;
    if (!credential || typeof credential !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Google ID token credential is required.',
      });
    }

    const ticket = await oauthClient.verifyIdToken({
      idToken: credential,
      audience: env.googleClientId,
    });
    const payload = ticket.getPayload();

    if (!payload || !payload.email || !payload.email_verified) {
      return res.status(401).json({
        success: false,
        message: 'Unable to verify your Google account email.',
      });
    }

    const email = payload.email.toLowerCase();
    let user = await User.findOne({ $or: [{ googleId: payload.sub }, { email }] });
    let isNewUser = false;

    if (!user) {
      isNewUser = true;
      user = await User.create({
        name: payload.name || email.split('@')[0],
        email,
        googleId: payload.sub,
        avatar: payload.picture || '',
        status: 'active',
        lastLoginAt: new Date(),
      });

      await createNotification({
        type: 'user',
        title: 'New User Signed In',
        message: `${user.name} (${user.email}) registered via Google OAuth.`,
        link: '/admin/users',
        relatedId: user._id,
      });
    } else {
      if (user.status !== 'active') {
        return res.status(403).json({
          success: false,
          message: 'Your account has been suspended or deactivated. Please contact support.',
        });
      }
      user.googleId = user.googleId || payload.sub;
      user.avatar = payload.picture || user.avatar;
      user.name = user.name || payload.name;
      user.lastLoginAt = new Date();
      await user.save();
    }

    const token = setUserCookie(res, user);

    await logActivity({
      actorType: 'user',
      actorId: user._id,
      actorName: user.name,
      action: isNewUser ? 'USER_GOOGLE_REGISTER' : 'USER_GOOGLE_LOGIN',
      entityType: 'User',
      entityId: user._id,
      details: `${user.email} authenticated via Google OAuth`,
      ipAddress: req.ip,
    });

    res.json({
      success: true,
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        phone: user.phone,
        company: user.company,
        status: user.status,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    if (err.message && err.message.includes('Token')) {
      return res.status(401).json({ success: false, message: 'Invalid or expired Google credential.' });
    }
    return next(err);
  }
};

exports.logout = (req, res) => {
  res.clearCookie('sas_user_token', {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
  });
  res.json({ success: true, message: 'Logged out successfully.' });
};

exports.getProfile = async (req, res, next) => {
  try {
    const enquiries = await Lead.find({
      $or: [{ userRef: req.user._id }, { email: req.user.email }],
    })
      .sort({ createdAt: -1 })
      .select('leadId formType serviceRequired projectBudget status createdAt')
      .lean();

    res.json({
      success: true,
      user: req.user,
      enquiries,
    });
  } catch (err) {
    next(err);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { name, phone, company } = req.body;
    if (name && String(name).trim().length >= 2) {
      req.user.name = String(name).trim();
    }
    if (phone !== undefined) {
      req.user.phone = String(phone).trim();
    }
    if (company !== undefined) {
      req.user.company = String(company).trim();
    }
    await req.user.save();

    res.json({
      success: true,
      message: 'Profile updated.',
      user: req.user,
    });
  } catch (err) {
    next(err);
  }
};
