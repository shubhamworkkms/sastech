const { sanitizeObject } = require('../utils/sanitize');

function sanitizeRequest(req, res, next) {
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeObject(req.body);
  }
  if (req.params && typeof req.params === 'object') {
    req.params = sanitizeObject(req.params);
  }
  if (req.query && typeof req.query === 'object') {
    const cleanQuery = sanitizeObject(req.query);
    for (const key of Object.keys(req.query)) {
      if (key.startsWith('$') || key.includes('\0')) {
        delete req.query[key];
      } else if (cleanQuery[key] !== undefined) {
        req.query[key] = cleanQuery[key];
      }
    }
  }
  next();
}

module.exports = sanitizeRequest;
