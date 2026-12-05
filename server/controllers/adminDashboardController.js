const Lead = require('../models/Lead');
const Project = require('../models/Project');
const Service = require('../models/Service');
const User = require('../models/User');
const Notification = require('../models/Notification');
const ActivityLog = require('../models/ActivityLog');

const LEAD_STATUSES = ['New', 'Contacted', 'In Discussion', 'Follow-up', 'Converted', 'Rejected'];

exports.getDashboardOverview = async (req, res, next) => {
  try {
    const [
      totalLeads,
      newEnquiries,
      pendingLeads,
      contactedLeads,
      convertedLeads,
      totalProjects,
      publishedProjects,
      totalServices,
      publishedServices,
      registeredUsers,
      unreadNotifications,
      statusAggregation,
      recentEnquiries,
      recentActivity,
    ] = await Promise.all([
      Lead.countDocuments(),
      Lead.countDocuments({ status: 'New' }),
      Lead.countDocuments({ status: { $in: ['New', 'In Discussion', 'Follow-up'] } }),
      Lead.countDocuments({ status: 'Contacted' }),
      Lead.countDocuments({ status: 'Converted' }),
      Project.countDocuments(),
      Project.countDocuments({ published: true }),
      Service.countDocuments(),
      Service.countDocuments({ published: true }),
      User.countDocuments(),
      Notification.countDocuments({ isRead: false }),
      Lead.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      Lead.find().sort({ createdAt: -1 }).limit(6).lean(),
      ActivityLog.find().sort({ createdAt: -1 }).limit(10).lean(),
    ]);

    const statusMap = new Map(statusAggregation.map((s) => [s._id, s.count]));
    const leadConversionOverview = LEAD_STATUSES.map((status) => ({
      status,
      count: statusMap.get(status) || 0,
    }));

    res.json({
      success: true,
      stats: {
        totalLeads,
        newEnquiries,
        pendingLeads,
        contactedLeads,
        convertedLeads,
        totalProjects,
        publishedProjects,
        totalServices,
        publishedServices,
        registeredUsers,
        unreadNotifications,
      },
      leadConversionOverview,
      recentEnquiries,
      recentActivity,
    });
  } catch (err) {
    next(err);
  }
};

exports.getAnalytics = async (req, res, next) => {
  try {
    const now = new Date();
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
    const sevenDaysAgo = new Date(now);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const [monthlyAgg, weeklyAgg, serviceAgg, formTypeAgg] = await Promise.all([
      Lead.aggregate([
        { $match: { createdAt: { $gte: sixMonthsAgo } } },
        {
          $group: {
            _id: {
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' },
            },
            total: { $sum: 1 },
            converted: {
              $sum: { $cond: [{ $eq: ['$status', 'Converted'] }, 1, 0] },
            },
          },
        },
        { $sort: { '_id.year': 1, '_id.month': 1 } },
      ]),
      Lead.aggregate([
        { $match: { createdAt: { $gte: sevenDaysAgo } } },
        {
          $group: {
            _id: {
              $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
            },
            enquiries: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]),
      Lead.aggregate([
        { $group: { _id: '$serviceRequired', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 6 },
      ]),
      Lead.aggregate([
        { $group: { _id: '$formType', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
    ]);

    // Fill all 6 months cleanly so chart always has ordered month labels
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyMap = new Map(monthlyAgg.map((m) => [`${m._id.year}-${m._id.month}`, m]));
    const monthlyLeads = [];
    for (let i = 5; i >= 0; i -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${d.getMonth() + 1}`;
      const found = monthlyMap.get(key);
      monthlyLeads.push({
        month: `${monthNames[d.getMonth()]} ${String(d.getFullYear()).slice(-2)}`,
        total: found ? found.total : 0,
        converted: found ? found.converted : 0,
      });
    }

    // Fill last 7 days cleanly
    const weeklyMap = new Map(weeklyAgg.map((w) => [w._id, w.enquiries]));
    const weeklyEnquiries = [];
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const isoDate = d.toISOString().split('T')[0];
      const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
      weeklyEnquiries.push({
        day: dayLabel,
        date: isoDate,
        enquiries: weeklyMap.get(isoDate) || 0,
      });
    }

    res.json({
      success: true,
      monthlyLeads,
      weeklyEnquiries,
      leadsByService: serviceAgg.map((s) => ({ service: s._id, count: s.count })),
      leadsByFormType: formTypeAgg.map((f) => ({ formType: f._id, count: f.count })),
    });
  } catch (err) {
    next(err);
  }
};

exports.getActivityLogs = async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 25, 1), 100);
    const [logs, total] = await Promise.all([
      ActivityLog.find()
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      ActivityLog.countDocuments(),
    ]);

    res.json({
      success: true,
      logs,
      pagination: { total, page, limit, pages: Math.ceil(total / limit) || 1 },
    });
  } catch (err) {
    next(err);
  }
};

exports.getNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 }).limit(50).lean();
    const unreadCount = await Notification.countDocuments({ isRead: false });
    res.json({ success: true, notifications, unreadCount });
  } catch (err) {
    next(err);
  }
};

exports.markNotificationRead = async (req, res, next) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    if (!notification) {
      return res.status(404).json({ success: false, message: 'Notification not found.' });
    }
    res.json({ success: true, notification });
  } catch (err) {
    next(err);
  }
};

exports.markAllNotificationsRead = async (req, res, next) => {
  try {
    await Notification.updateMany({ isRead: false }, { isRead: true });
    res.json({ success: true, message: 'All notifications marked as read.' });
  } catch (err) {
    next(err);
  }
};

exports.globalSearch = async (req, res, next) => {
  try {
    const q = String(req.query.q || '').trim();
    if (!q) {
      return res.json({ success: true, leads: [], projects: [], services: [], users: [] });
    }
    const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    const [leads, projects, services, users] = await Promise.all([
      Lead.find({ $or: [{ leadId: regex }, { fullName: regex }, { email: regex }, { serviceRequired: regex }] })
        .limit(5)
        .select('leadId fullName email serviceRequired status')
        .lean(),
      Project.find({ $or: [{ title: regex }, { category: regex }] })
        .limit(5)
        .select('title slug category published')
        .lean(),
      Service.find({ $or: [{ title: regex }, { category: regex }] })
        .limit(5)
        .select('title slug category published')
        .lean(),
      User.find({ $or: [{ name: regex }, { email: regex }] })
        .limit(5)
        .select('name email status')
        .lean(),
    ]);

    res.json({ success: true, leads, projects, services, users });
  } catch (err) {
    next(err);
  }
};
