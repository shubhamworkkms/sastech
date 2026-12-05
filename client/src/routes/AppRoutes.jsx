import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import ServicesPage from '../pages/ServicesPage';
import ServiceDetailPage from '../pages/ServiceDetailPage';
import ProjectsPage from '../pages/ProjectsPage';
import ProjectDetailPage from '../pages/ProjectDetailPage';
import IndustriesPage from '../pages/IndustriesPage';
import ContactPage from '../pages/ContactPage';
import LoginPage from '../pages/LoginPage';
import ProfilePage from '../pages/ProfilePage';
import NotFoundPage from '../pages/NotFoundPage';

import AdminLoginPage from '../admin/AdminLoginPage';
import AdminLayout from '../admin/AdminLayout';
import AdminDashboardOverview from '../admin/AdminDashboardOverview';
import AdminLeadsPage from '../admin/AdminLeadsPage';
import AdminProjectsPage from '../admin/AdminProjectsPage';
import AdminServicesPage from '../admin/AdminServicesPage';
import AdminUsersPage from '../admin/AdminUsersPage';
import AdminTestimonialsPage from '../admin/AdminTestimonialsPage';
import AdminFaqsPage from '../admin/AdminFaqsPage';
import AdminContentPage from '../admin/AdminContentPage';
import AdminNotificationsPage from '../admin/AdminNotificationsPage';
import AdminSettingsPage from '../admin/AdminSettingsPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);
  return null;
}

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public Website Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Admin Auth & Protected Dashboard */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardOverview />} />
          <Route path="leads" element={<AdminLeadsPage />} />
          <Route path="projects" element={<AdminProjectsPage />} />
          <Route path="services" element={<AdminServicesPage />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="testimonials" element={<AdminTestimonialsPage />} />
          <Route path="faqs" element={<AdminFaqsPage />} />
          <Route path="content" element={<AdminContentPage />} />
          <Route path="notifications" element={<AdminNotificationsPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
        </Route>
      </Routes>
    </>
  );
}

