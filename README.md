# SAS Techs — Premium Web Development Agency Platform

Complete, full-stack MERN (MongoDB, Express.js, React.js, Node.js) web agency platform and lead generation system for **SAS Techs** (`https://sastechs.in/`).

## Architecture & Directory Structure

```
/client
  src/
    admin/       # Admin Login & full CMS/CRM Dashboard pages
    assets/      # Brand assets
    components/  # Reusable UI, 3D Hero Illustration, Lead Forms, Modals, Navbar, Footer
    context/     # AuthContext, AdminAuthContext, SiteContext, ToastContext
    hooks/       # Custom hooks
    layouts/     # PublicLayout
    pages/       # Public pages (Home, About, Services, ServiceDetail, Projects, ProjectDetail, Industries, Contact, Login, Profile, 404)
    routes/      # AppRoutes
    services/    # Axios API clients (api.js, adminApi.js)

/server
  config/        # Environment, MongoDB connection, Cloudinary config
  controllers/   # Express route handlers
  middleware/    # Auth (JWT/cookie), rate limiters, sanitizer, error handler
  models/        # 10 Mongoose schemas (Admins, Users, Leads, Projects, Services, Testimonials, FAQs, WebsiteSettings, Notifications, ActivityLogs)
  routes/        # REST API routers
  scripts/       # Database seed script (seed.js & seedData.js)
  services/      # Nodemailer email service, Multer/Cloudinary upload service, activity/notification service
  tests/         # Backend integration test suite
  uploads/       # Local upload fallback directory
  utils/         # Validators, sanitizers, slugify, leadId generator
```

## Setup Instructions

### 1. Prerequisites
- Node.js v18+ (tested on Node v26.5)
- MongoDB (local MongoDB Community Server or MongoDB Atlas connection string)

### 2. Install Dependencies
```bash
npm --prefix server install
npm --prefix client install
```

### 3. Configure Environment Variables
Create `server/.env` from `server/.env.example`:
```bash
cp server/.env.example server/.env
```
Update `server/.env` with:
- `MONGODB_URI`: your MongoDB connection string
- `JWT_SECRET` and `ADMIN_JWT_SECRET`: strong random secrets
- `ADMIN_EMAIL` and `ADMIN_PASSWORD`: initial administrator credentials for seeding
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `ADMIN_NOTIFICATION_EMAIL`: Brevo or transactional SMTP credentials
- `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET` (optional; Google Login activates automatically only when configured)
- `CLOUDINARY_*` (optional; falls back to `/uploads` locally if omitted)

Create `client/.env` from `client/.env.example` if overriding API URL or enabling Google OAuth:
```bash
cp client/.env.example client/.env
```

### 4. Seed Initial Database (Admin, 14 Services, Projects, FAQs, Testimonials, Settings)
```bash
npm --prefix server run seed
```

### 5. Run Development Servers
In two terminals:
```bash
# Terminal 1: Backend Express API (http://localhost:5000)
npm --prefix server run dev

# Terminal 2: Frontend Vite React App (http://localhost:5173)
npm --prefix client run dev
```

### 6. Run Tests & Production Build
```bash
# Run backend API integration tests (uses mongodb-memory-server)
npm --prefix server test

# Build optimized frontend bundle
npm --prefix client run build
```

## Key Features Implemented
- **Public Lead Generation**: 5 enquiry types (`quote`, `callback`, `consultation`, `contact`, `service_enquiry`) accessible without login, validated on client & server, spam/duplicate guarded, saved to MongoDB with unique `SAS-YYYYMM-XXXXXX` IDs, triggering customer & admin emails via Nodemailer.
- **Optional Google OAuth 2.0 Login**: Activates automatically when `GOOGLE_CLIENT_ID` & `VITE_GOOGLE_CLIENT_ID` are configured; public browsing and enquiries never require registration.
- **Secure Admin Portal (`/admin/login` & `/admin/*`)**: Bcrypt hashing, HTTP-only cookie + JWT auth, login rate limiting, forgot/reset password flow, real-time MongoDB analytics with Recharts, full Lead CRM + CSV export, Project/Service image uploads, User status controls, Testimonials/FAQs/Website Content CMS, Notifications, and Settings.

## API Reference
See [API_DOCS.md](./API_DOCS.md) for the complete REST API documentation.

