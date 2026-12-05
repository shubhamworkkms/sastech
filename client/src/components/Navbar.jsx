import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  ArrowRight,
  PhoneCall,
  User as UserIcon,
  LogOut,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { useAuth } from '../context/AuthContext';
import GoogleLoginButton from './GoogleLoginButton';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/industries', label: 'Industries' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const { settings, openEnquiryModal } = useSite();
  const { user, logout, googleAuthConfig } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  const announcement = settings?.announcementBar;

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* 1. Announcement Bar */}
      {announcement?.enabled && (
        <div className="bg-gradient-to-r from-[#203B60] via-[#1B4978] to-[#08A9D5] px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2">
            <Sparkles className="hidden h-3.5 w-3.5 text-[#FFB800] sm:inline" />
            <span>{announcement.text}</span>
            {announcement.linkText && (
              <Link
                to={announcement.linkUrl || '/contact'}
                className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-0.5 text-xs font-semibold text-[#FFB800] transition hover:bg-white/25"
              >
                {announcement.linkText}
                <ArrowRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        </div>
      )}

      {/* 2. Responsive Navigation Header */}
      <nav className="border-b border-[#DCEAF7]/80 bg-white/90 backdrop-blur-lg">
        <div className="section-container flex h-18 items-center justify-between py-3.5">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#203B60] to-[#08A9D5] text-white shadow-sm transition-transform group-hover:scale-105">
              <span className="font-display text-lg font-extrabold tracking-tight">S</span>
            </div>
            <div>
              <span className="block font-display text-lg font-extrabold leading-none text-[#203B60]">
                SAS <span className="text-[#08A9D5]">Techs</span>
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Web Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#EAF4FC] text-[#08A9D5]'
                      : 'text-[#203B60]/80 hover:bg-[#F5F8FC] hover:text-[#08A9D5]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={() => openEnquiryModal({ formType: 'callback' })}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-[#203B60] hover:bg-[#EAF4FC] hover:text-[#08A9D5]"
            >
              <PhoneCall className="h-4 w-4 text-[#08A9D5]" />
              Callback
            </button>

            <button
              type="button"
              onClick={() => openEnquiryModal({ formType: 'quote' })}
              className="btn-cyan px-4 py-2.5 text-sm"
            >
              Get a Free Quote
            </button>

            {/* Optional User Authentication (Only shown when logged in or Google OAuth configured) */}
            {user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((p) => !p)}
                  className="flex items-center gap-2 rounded-full border border-[#DCEAF7] bg-[#F5F8FC] py-1 pl-1.5 pr-3 text-sm font-semibold text-[#203B60] hover:border-[#08A9D5]"
                >
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="h-7 w-7 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#08A9D5] text-xs font-bold text-white">
                      {user.name?.[0]?.toUpperCase() || 'U'}
                    </div>
                  )}
                  <span className="max-w-[90px] truncate">{user.name.split(' ')[0]}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-[#DCEAF7] bg-white p-1.5 shadow-glass">
                    <Link
                      to="/profile"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#203B60] hover:bg-[#EAF4FC]"
                    >
                      <UserIcon className="h-4 w-4 text-[#08A9D5]" />
                      My Profile
                    </Link>
                    <button
                      type="button"
                      onClick={async () => {
                        setUserMenuOpen(false);
                        await logout();
                        navigate('/');
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : googleAuthConfig.configured ? (
              <GoogleLoginButton compact />
            ) : null}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="rounded-xl border border-[#DCEAF7] p-2 text-[#203B60] lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#DCEAF7] bg-white px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-2.5 text-sm font-semibold ${
                      isActive ? 'bg-[#EAF4FC] text-[#08A9D5]' : 'text-[#203B60] hover:bg-[#F5F8FC]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openEnquiryModal({ formType: 'quote' });
                }}
                className="btn-cyan w-full"
              >
                Get a Free Quote
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openEnquiryModal({ formType: 'callback' });
                }}
                className="btn-outline w-full"
              >
                Request a Callback
              </button>
              {user ? (
                <div className="flex items-center justify-between rounded-xl bg-[#F5F8FC] px-4 py-2.5">
                  <Link
                    to="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="text-sm font-semibold text-[#203B60]"
                  >
                    Profile ({user.name})
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      logout();
                    }}
                    className="text-xs font-semibold text-red-600"
                  >
                    Logout
                  </button>
                </div>
              ) : googleAuthConfig.configured ? (
                <div className="flex justify-center pt-1">
                  <GoogleLoginButton />
                </div>
              ) : null}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

