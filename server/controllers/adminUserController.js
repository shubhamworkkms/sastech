const User = require('../models/User');
const Lead = require('../models/Lead');
const { logActivity } = require('../services/activityService');

exports.getUsers = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== 'All') {
      filter.status = req.query.status;
    }
    if (req.query.q) {
      const regex = new RegExp(String(req.query.q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ name: regex }, { email: regex }, { company: regex }];
    }

    const users = await User.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ success: true, users });
  } catch (err) {
    next(err);
  }
};

exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).lean();
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    const leads = await Lead.find({
      $or: [{ userRef: user._id }, { email: user.email }],
    })
      .sort({ createdAt: -1 })
      .lean();

    res.json({ success: true, user, leads });
  } catch (err) {
    next(err);
  }
};

exports.updateUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    if (req.body.status !== undefined) {
      if (!['active', 'blocked', 'deactivated'].includes(req.body.status)) {
        return res.status(400).json({ success: false, message: 'Invalid user status.' });
      }
      user.status = req.body.status;
    }
    if (req.body.name !== undefined) user.name = String(req.body.name).trim();
    if (req.body.phone !== undefined) user.phone = String(req.body.phone).trim();
    if (req.body.company !== undefined) user.company = String(req.body.company).trim();

    await user.save();

    await logActivity({
      actorType: 'admin',
      actorId: req.admin._id,
      actorName: req.admin.name,
      action: 'USER_UPDATED',
      entityType: 'User',
      entityId: user._id,
      details: `Updated user ${user.email} (status: ${user.status})`,
      ipAddress: req.ip,
    });

    res.json({ success: true, message: 'User updated successfully.', user });
  } catch (err) {
    next(err);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    await logActivity({
      actorType: 'admin',
      actorId: req.admin._id,
      actorName: req.admin.name,
      action: 'USER_DELETED',
      entityType: 'User',
      entityId: user._id,
      details: `Deleted user ${user.email}`,
      ipAddress: req.ip,
    });

    res.json({ success: true, message: 'User deleted successfully.' });
  } catch (err) {
    next(err);
  }
};
