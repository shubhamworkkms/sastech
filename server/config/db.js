const mongoose = require('mongoose');
const env = require('./env');

async function connectDB(uriOverride, options = {}) {
  const uri = uriOverride || env.mongodbUri;
  mongoose.set('strictQuery', true);
  const conn = await mongoose.connect(uri, options);
  return conn;
}

module.exports = connectDB;
