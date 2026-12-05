const crypto = require('crypto');

function generateLeadId() {
  const now = new Date();
  const ym = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}`;
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `SAS-${ym}-${randomPart}`;
}

module.exports = generateLeadId;
