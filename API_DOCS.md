# SAS Techs REST API Documentation

Base URL: `http://localhost:5000/api`

## Health
- `GET /api/health` — Returns API operational status.

## Optional User Authentication (Google OAuth 2.0)
- `GET /api/auth/google/status` — Returns `{ configured, clientId }`.
- `POST /api/auth/google` — Verifies Google ID token (`{ credential }`), upserts `User`, sets `sas_user_token` cookie, returns `{ token, user }`.
- `POST /api/auth/logout` — Clears user session cookie.
- `GET /api/auth/profile` *(User Protected)* — Returns logged-in user profile and linked enquiries.
- `PUT /api/auth/profile` *(User Protected)* — Updates `name`, `phone`, `company`.

## Leads
- `POST /api/leads` *(Public, rate-limited)* — Validates & stores enquiry (`fullName`, `email`, `mobile`, `serviceRequired`, `formType`, `projectBudget`, `projectDescription`, `companyName`, `preferredDate`). Generates unique `leadId`, creates admin notification, logs activity, sends acknowledgement & admin notification emails.
- `GET /api/leads` *(Admin Protected)* — Paginated list with filters (`q`, `status`, `service`, `formType`, `startDate`, `endDate`).
- `GET /api/leads/export/csv` *(Admin Protected)* — Downloads RFC-4180 CSV of filtered leads.
- `GET /api/leads/:id` *(Admin Protected)* — Returns full lead record.
- `PUT /api/leads/:id` *(Admin Protected)* — Updates fields, status, `followUpDate`, or appends `newNote`.
- `DELETE /api/leads/:id` *(Admin Protected)* — Deletes lead.

## Projects
- `GET /api/projects` — Lists published projects (`?category=&featured=&q=`).
- `GET /api/projects/admin/all` *(Admin Protected)* — Lists all projects including drafts.
- `GET /api/projects/:slugOrId` — Returns single project details.
- `POST /api/projects` *(Admin Protected, multipart)* — Creates project with `coverImage` & up to 5 `galleryImages`.
- `PUT /api/projects/:id` *(Admin Protected, multipart)* — Updates project.
- `DELETE /api/projects/:id` *(Admin Protected)* — Deletes project and cleans up images.

## Services
- `GET /api/services` — Lists published services (`?category=&featured=&q=`).
- `GET /api/services/admin/all` *(Admin Protected)* — Lists all services.
- `GET /api/services/:slugOrId` — Returns single service details.
- `POST /api/services` *(Admin Protected, multipart)* — Creates service with optional `image`.
- `PUT /api/services/:id` *(Admin Protected, multipart)* — Updates service.
- `DELETE /api/services/:id` *(Admin Protected)* — Deletes service.

## Admin Auth, Dashboard & User Management
- `POST /api/admin/auth/login` *(Rate-limited)* — Authenticates admin with email + password (`rememberMe` optional).
- `POST /api/admin/auth/logout` — Clears admin cookie.
- `POST /api/admin/auth/forgot-password` — Sends reset email if account exists.
- `POST /api/admin/auth/reset-password` — Resets password using token.
- `GET /api/admin/auth/me` *(Admin Protected)* — Current admin profile.
- `PUT /api/admin/auth/profile` *(Admin Protected)* — Update `name` and `notificationEmail`.
- `PUT /api/admin/auth/change-password` *(Admin Protected)* — Change password.
- `GET /api/admin/dashboard` *(Admin Protected)* — Real MongoDB KPIs, lead conversion overview, recent enquiries, recent activity.
- `GET /api/admin/analytics` *(Admin Protected)* — Monthly leads, weekly enquiries, top services, form types.
- `GET /api/admin/activity` *(Admin Protected)* — Paginated activity log.
- `GET /api/admin/search?q=` *(Admin Protected)* — Global search across leads, projects, services, users.
- `GET /api/admin/notifications` *(Admin Protected)* — Notifications + unread count.
- `PUT /api/admin/notifications/read-all` *(Admin Protected)* — Mark all notifications read.
- `PUT /api/admin/notifications/:id/read` *(Admin Protected)* — Mark single notification read.
- `GET /api/admin/users` *(Admin Protected)* — List Google-registered users.
- `GET /api/admin/users/:id` *(Admin Protected)* — User profile & linked leads.
- `PUT /api/admin/users/:id` *(Admin Protected)* — Update status (`active`, `blocked`, `deactivated`).
- `DELETE /api/admin/users/:id` *(Admin Protected)* — Delete user.

## CMS (Settings, Testimonials, FAQs)
- `GET /api/cms/public` — Returns `settings`, published `testimonials`, and published `faqs`.
- `GET /api/settings` / `PUT /api/settings` *(Admin Protected)*
- `GET /api/testimonials` / `GET /api/admin/testimonials` / `POST /api/testimonials` / `PUT /api/testimonials/:id` / `DELETE /api/testimonials/:id`
- `GET /api/faqs` / `GET /api/admin/faqs` / `POST /api/faqs` / `PUT /api/faqs/:id` / `DELETE /api/faqs/:id`

