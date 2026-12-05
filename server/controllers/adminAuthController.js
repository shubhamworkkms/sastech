const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const Admin = require('../models/Admin');
const { sendAdminPasswordResetEmail } = require('../services/emailService');
const { logActivity } = require('../services/activityService');

function setAdminCookie(res, admin, rememberMe = false) {
  const expiresIn = rememberMe ? '7d' : env.adminJwtExpiresIn;
  const maxAge = rememberMe ? 7 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;

  const token = jwt.sign(
    { id: admin._id.toString(), type: 'admin', role: admin.role },
    env.adminJwtSecret,
    { expiresIn }
  );

  res.cookie('sas_admin_token', token, {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
    maxAge,
  });

  return token;
}

exports.login = async (req, res, next) => {
  try {
    const { email, password, rememberMe } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Admin email and password are required.',
      });
    }

    const admin = await Admin.findOne({ email: String(email).toLowerCase().trim() }).select('+passwordHash');
    if (!admin || !admin.active) {
      return res.status(401).json({
        success: false,
        message: 'Invalid admin credentials.',
      });
    }

    const isMatch = await admin.comparePassword(String(password));
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid admin credentials.',
      });
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const token = setAdminCookie(res, admin, Boolean(rememberMe));

    await logActivity({
      actorType: 'admin',
      actorId: admin._id,
      actorName: admin.name,
      action: 'ADMIN_LOGIN',
      entityType: 'Admin',
      entityId: admin._id,
      details: `Admin ${admin.email} logged in`,
      ipAddress: req.ip,
    });

    res.json({
      success: true,
      token,
      admin: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        notificationEmail: admin.notificationEmail,
        lastLoginAt: admin.lastLoginAt,
      },
    });
  } catch (err) {
    next(err);
  }
};

exports.logout = async (req, res) => {
  res.clearCookie('sas_admin_token', {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
  });
  res.json({ success: true, message: 'Admin logged out successfully.' });
};

exports.getMe = async (req, res) => {
  res.json({
    success: true,
    admin: {
      _id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
      avatar: req.admin.avatar,
      notificationEmail: req.admin.notificationEmail,
      lastLoginAt: req.admin.lastLoginAt,
    },
  });
};

exports.forgotPassword = async (req, res, next) => {
  try {
    const email = String(req.body.email || '').toLowerCase().trim();
    if (!email) {
      return res.status(400).json({ success: false, message: 'Please enter your admin email address.' });
    }

    const admin = await Admin.findOne({ email, active: true });
    if (admin) {
      const rawToken = crypto.randomBytes(32).toString('hex');
      const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');

      admin.resetPasswordTokenHash = tokenHash;
      admin.resetPasswordExpires = new Date(Date.now() + 30 * 60 * 1000);
      await admin.save();

      const resetUrl = `${env.clientUrl}/admin/login?resetToken=${rawToken}`;
      try {
        await sendAdminPasswordResetEmail({
          to: admin.email,
          name: admin.name,
          resetUrl,
        });
      } catch (emailErr) {
        console.error('Admin password reset email error:', emailErr.message);
      }
    }

    res.json({
      success: true,
      message: 'If an active admin account matches that email, a password reset link has been sent.',
    });
  } catch (err) {
    next(err);
  }
};

exports.resetPassword = async (req, res, next) => {
  try {
    const { token, newPassword } = req.body;
    if (!token || !newPassword || String(newPassword).length < 8) {
      return res.status(400).json({
        success: false,
        message: 'A valid reset token and a password of at least 8 characters are required.',
      });
    }

    const tokenHash = crypto.createHash('sha256').update(String(token)).digest('hex');
    const admin = await Admin.findOne({
      resetPasswordTokenHash: tokenHash,
      resetPasswordExpires: { $gt: new Date() },
      active: true,
    }).select('+passwordHash');

    if (!admin) {
      return res.status(400).json({
        success: false,
        message: 'Password reset token is invalid or has expired.',
      });
    }

    admin.passwordHash = await Admin.hashPassword(String(newPassword));
    admin.resetPasswordTokenHash = undefined;
    admin.resetPasswordExpires = undefined;
    await admin.save();

    await logActivity({
      actorType: 'admin',
      actorId: admin._id,
      actorName: admin.name,
      action: 'ADMIN_PASSWORD_RESET',
      entityType: 'Admin',
      entityId: admin._id,
      details: `Admin ${admin.email} reset password`,
      ipAddress: req.ip,
    });

    res.json({ success: true, message: 'Password updated successfully. You may now log in.' });
  } catch (err) {
    next(err);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { name, notificationEmail } = req.body;
    if (name && String(name).trim().length >= 2) {
      req.admin.name = String(name).trim();
    }
    if (notificationEmail !== undefined) {
      req.admin.notificationEmail = String(notificationEmail).toLowerCase().trim();
    }
    await req.admin.save();

    await logActivity({
      actorType: 'admin',
      actorId: req.admin._id,
      actorName: req.admin.name,
      action: 'ADMIN_PROFILE_UPDATED',
      entityType: 'Admin',
      entityId: req.admin._id,
      details: 'Updated admin profile / notification settings',
      ipAddress: req.ip,
    });

    res.json({
      success: true,
      message: 'Admin profile updated.',
      admin: {
        _id: req.admin._id,
        name: req.admin.name,
        email: req.admin.email,
        role: req.admin.role,
        notificationEmail: req.admin.notificationEmail,
      },
    });
  } catch (err) {
    next(err);
  }
};

exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword || String(newPassword).length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Current password and a new password (min 8 characters) are required.',
      });
    }

    const admin = await Admin.findById(req.admin._id).select('+passwordHash');
    const isMatch = await admin.comparePassword(String(currentPassword));
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect.' });
    }

    admin.passwordHash = await Admin.hashPassword(String(newPassword));
    await admin.save();

    await logActivity({
      actorType: 'admin',
      actorId: admin._id,
      actorName: admin.name,
      action: 'ADMIN_PASSWORD_CHANGED',
      entityType: 'Admin',
      entityId: admin._id,
      details: 'Admin changed account password',
      ipAddress: req.ip,
    });

    res.json({ success: true, message: 'Password changed successfully.' });
  } catch (err) {
    next(err);
  }
};
