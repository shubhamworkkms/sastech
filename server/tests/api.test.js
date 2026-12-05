const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test_user_jwt_secret_1234567890';
process.env.ADMIN_JWT_SECRET = 'test_admin_jwt_secret_1234567890';

const app = require('../app');
const { seedDatabase } = require('../scripts/seedData');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

let mongod;
let adminToken;
let createdLeadId;
let createdProjectId;
let createdServiceId;

describe('SAS Techs MERN Backend API Integration Tests', () => {
  before(async () => {
    mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    await mongoose.connect(uri);
    await seedDatabase({
      adminName: 'Test Admin',
      adminEmail: 'admin@sastechs.in',
      adminPassword: 'TestAdminPassword@2026!',
    });
  });

  after(async () => {
    await mongoose.disconnect();
    if (mongod) await mongod.stop();
  });

  it('GET /api/health returns ok', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.status, 'ok');
  });

  it('GET /api/services returns all 14 seeded published services without auth', async () => {
    const res = await request(app).get('/api/services');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.services.length, 14);
  });

  it('GET /api/projects returns seeded portfolio projects without auth', async () => {
    const res = await request(app).get('/api/projects');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.ok(res.body.projects.length >= 6);
  });

  it('GET /api/cms/public returns settings, testimonials, and faqs without auth', async () => {
    const res = await request(app).get('/api/cms/public');
    assert.equal(res.status, 200);
    assert.equal(res.body.settings.hero.heading, 'Transform Your Ideas Into Powerful Digital Experiences.');
    assert.ok(res.body.faqs.length >= 6);
  });

  it('GET /api/auth/google/status matches server Google OAuth config', async () => {
    const res = await request(app).get('/api/auth/google/status');
    assert.equal(res.status, 200);
    assert.equal(res.body.configured, Boolean(process.env.GOOGLE_CLIENT_ID));
  });

  it('POST /api/leads validates payload, creates lead with unique leadId, and rejects immediate duplicate', async () => {
    // Invalid payload
    const badRes = await request(app).post('/api/leads').send({
      fullName: 'A',
      email: 'not-an-email',
      mobile: '123',
      serviceRequired: '',
    });
    assert.equal(badRes.status, 400);

    // Valid lead submission without login
    const payload = {
      formType: 'quote',
      fullName: 'Priya Sharma',
      email: 'priya@example.com',
      mobile: '+91 9876543210',
      companyName: 'Priya Exports',
      serviceRequired: 'Custom Website Development',
      projectBudget: '₹75,000 – ₹2,00,000',
      projectDescription: 'Need a modern B2B catalog website.',
      sourcePage: '/services/custom-website-development',
    };

    const res = await request(app).post('/api/leads').send(payload);
    assert.equal(res.status, 201);
    assert.equal(res.body.success, true);
    assert.match(res.body.lead.leadId, /^SAS-\d{6}-[A-F0-9]{6}$/);
    createdLeadId = res.body.lead._id;

    // Duplicate within 5 minutes blocked
    const dupRes = await request(app).post('/api/leads').send(payload);
    assert.equal(dupRes.status, 409);
  });

  it('Protected admin endpoints reject unauthenticated requests', async () => {
    const res1 = await request(app).get('/api/leads');
    assert.equal(res1.status, 401);

    const res2 = await request(app).get('/api/admin/dashboard');
    assert.equal(res2.status, 401);
  });

  it('Admin login authenticates with bcrypt + JWT and rejects wrong password', async () => {
    const failRes = await request(app).post('/api/admin/auth/login').send({
      email: 'admin@sastechs.in',
      password: 'WrongPassword123',
    });
    assert.equal(failRes.status, 401);

    const okRes = await request(app).post('/api/admin/auth/login').send({
      email: 'admin@sastechs.in',
      password: 'TestAdminPassword@2026!',
      rememberMe: true,
    });
    assert.equal(okRes.status, 200);
    assert.equal(okRes.body.success, true);
    assert.ok(okRes.body.token);
    adminToken = okRes.body.token;
  });

  it('Admin dashboard & analytics return live MongoDB statistics', async () => {
    const dashRes = await request(app)
      .get('/api/admin/dashboard')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(dashRes.status, 200);
    assert.equal(dashRes.body.stats.totalLeads, 1);
    assert.equal(dashRes.body.stats.newEnquiries, 1);
    assert.equal(dashRes.body.stats.totalServices, 14);

    const anaRes = await request(app)
      .get('/api/admin/analytics')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(anaRes.status, 200);
    assert.equal(anaRes.body.monthlyLeads.length, 6);
    assert.equal(anaRes.body.weeklyEnquiries.length, 7);
  });

  it('Admin can manage leads (list, update status + note, export CSV, delete)', async () => {
    const listRes = await request(app)
      .get('/api/leads')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(listRes.status, 200);
    assert.equal(listRes.body.leads.length, 1);

    const updRes = await request(app)
      .put(`/api/leads/${createdLeadId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'Converted', newNote: 'Signed proposal and advance paid.' });
    assert.equal(updRes.status, 200);
    assert.equal(updRes.body.lead.status, 'Converted');
    assert.equal(updRes.body.lead.notes.length, 1);

    const csvRes = await request(app)
      .get('/api/leads/export/csv')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(csvRes.status, 200);
    assert.match(csvRes.text, /Priya Sharma/);

    const delRes = await request(app)
      .delete(`/api/leads/${createdLeadId}`)
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(delRes.status, 200);
  });

  it('Admin can create, update, and delete projects and services', async () => {
    const projRes = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'Test Logistics Portal',
        category: 'Logistics',
        shortDescription: 'Fleet and shipment tracking web app.',
        description: 'Full-stack fleet management system.',
        technologies: 'React.js, Node.js, MongoDB',
      });
    assert.equal(projRes.status, 201);
    createdProjectId = projRes.body.project._id;

    const projUpd = await request(app)
      .put(`/api/projects/${createdProjectId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ published: false });
    assert.equal(projUpd.status, 200);
    assert.equal(projUpd.body.project.published, false);

    const projDel = await request(app)
      .delete(`/api/projects/${createdProjectId}`)
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(projDel.status, 200);

    const servRes = await request(app)
      .post('/api/services')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'Cloud Architecture Consulting',
        category: 'Consulting',
        shortDescription: 'Scalable cloud deployment consulting.',
        description: 'Full deployment and infrastructure advisory.',
        features: ['AWS Setup', 'Dockerization'],
      });
    assert.equal(servRes.status, 201);
    createdServiceId = servRes.body.service._id;

    const servDel = await request(app)
      .delete(`/api/services/${createdServiceId}`)
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(servDel.status, 200);
  });

  it('User profile endpoint & Admin user management work end-to-end', async () => {
    const user = await User.create({
      name: 'Google Client',
      email: 'client@example.com',
      googleId: 'google-sub-123',
      status: 'active',
    });

    const userToken = jwt.sign(
      { id: user._id.toString(), type: 'user', email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    const profRes = await request(app)
      .get('/api/auth/profile')
      .set('Authorization', `Bearer ${userToken}`);
    assert.equal(profRes.status, 200);
    assert.equal(profRes.body.user.email, 'client@example.com');

    const adminUsersRes = await request(app)
      .get('/api/admin/users')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(adminUsersRes.status, 200);
    assert.equal(adminUsersRes.body.users.length, 1);

    const blockRes = await request(app)
      .put(`/api/admin/users/${user._id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'blocked' });
    assert.equal(blockRes.status, 200);
    assert.equal(blockRes.body.user.status, 'blocked');

    const blockedProfRes = await request(app)
      .get('/api/auth/profile')
      .set('Authorization', `Bearer ${userToken}`);
    assert.equal(blockedProfRes.status, 403);
  });
});
