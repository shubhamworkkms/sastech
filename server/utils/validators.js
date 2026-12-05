const validator = require('validator');

function isValidEmail(email) {
  return typeof email === 'string' && validator.isEmail(email.trim());
}

function isValidMobile(mobile) {
  if (typeof mobile !== 'string') return false;
  const digits = mobile.replace(/[\s\-().+]/g, '');
  return /^\d{7,15}$/.test(digits);
}

function isValidHttpUrl(url) {
  if (!url) return true;
  return validator.isURL(String(url).trim(), {
    protocols: ['http', 'https'],
    require_protocol: true,
  });
}

function validateLeadPayload(body) {
  const errors = [];
  const fullName = String(body.fullName || '').trim();
  const email = String(body.email || '').trim();
  const mobile = String(body.mobile || '').trim();
  const serviceRequired = String(body.serviceRequired || '').trim();

  if (fullName.length < 2 || fullName.length > 120) {
    errors.push('Full name must be between 2 and 120 characters.');
  }
  if (!isValidEmail(email)) {
    errors.push('Please provide a valid email address.');
  }
  if (!isValidMobile(mobile)) {
    errors.push('Please provide a valid mobile number (7 to 15 digits).');
  }
  if (!serviceRequired) {
    errors.push('Please select a required service.');
  }

  return errors;
}

module.exports = {
  isValidEmail,
  isValidMobile,
  isValidHttpUrl,
  validateLeadPayload,
};
