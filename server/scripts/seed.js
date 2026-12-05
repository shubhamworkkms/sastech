const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const mongoose = require('mongoose');
const connectDB = require('../config/db');
const { seedDatabase } = require('./seedData');

async function runSeed() {
  try {
    await connectDB();
    console.log('Connected to MongoDB.');

    const summary = await seedDatabase({
      adminName: process.env.ADMIN_NAME || 'SAS Techs Administrator',
      adminEmail: process.env.ADMIN_EMAIL || 'admin@sastechs.in',
      adminPassword: process.env.ADMIN_PASSWORD || 'ChangeMe@StrongPassword2026!',
    });

    console.log('Seed completed:', summary);
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

runSeed();
