const ActivityLog = require('../models/ActivityLog');
const Notification = require('../models/Notification');

async function logActivity({
  actorType = 'system',
  actorId = '',
  actorName = 'System',
  action,
  entityType = '',
  entityId = '',
  details = '',
  ipAddress = '',
}) {
  try {
    await ActivityLog.create({
      actorType,
      actorId: actorId ? String(actorId) : '',
      actorName,
      action,
      entityType,
      entityId: entityId ? String(entityId) : '',
      details,
      ipAddress,
    });
  } catch (err) {
    console.error('ActivityLog error:', err.message);
  }
}

async function createNotification({ type = 'lead', title, message, link = '/admin/leads', relatedId = '' }) {
  try {
    await Notification.create({
      type,
      title,
      message,
      link,
      relatedId: relatedId ? String(relatedId) : '',
    });
  } catch (err) {
    console.error('Notification error:', err.message);
  }
}

module.exports = {
  logActivity,
  createNotification,
};
