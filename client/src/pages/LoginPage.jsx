import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import GoogleLoginButton from '../components/GoogleLoginButton';
import SeoHead from '../components/SeoHead';

export default function LoginPage() {
  const { user, googleAuthConfig } = useAuth();

  if (user) {
    return <Navigate to="/profile" replace />;
  }

  return (
    <div className="bg-gradient-to-b from-[#EAF4FC] via-[#F5F8FC] to-white py-16 sm:py-24">
      <SeoHead
        title="Optional Client Sign In | SAS Techs"
        description="Sign in optionally with Google to track your submitted project enquiries on SAS Techs."
      />

      <div className="section-container max-w-lg">
        <div className="rounded-3xl border border-white bg-white p-8 text-center shadow-glass sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF4FC] px-3.5 py-1 text-xs font-bold text-[#08A9D5]">
            <Sparkles className="h-3.5 w-3.5" />
            Optional Client Access
          </span>

          <h1 className="mt-4 text-3xl font-extrabold text-[#203B60]">Sign In to SAS Techs</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Logging in is completely optional. You can browse all services, view projects, and submit enquiries without an account.
          </p>

          <div className="mt-8 rounded-2xl border border-[#DCEAF7] bg-[#F5F8FC] p-6">
            {googleAuthConfig.configured ? (
              <div className="flex flex-col items-center gap-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Continue with your Google Account
                </p>
                <GoogleLoginButton />
              </div>
            ) : (
              <div className="text-sm text-slate-600">
                <p className="font-semibold text-[#203B60]">Google Sign-In Not Configured Yet</p>
                <p className="mt-1 text-xs text-slate-500">
                  Google OAuth activates automatically once <code className="rounded bg-white px-1.5 py-0.5">GOOGLE_CLIENT_ID</code> and <code className="rounded bg-white px-1.5 py-0.5">VITE_GOOGLE_CLIENT_ID</code> are set in environment variables.
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-[#08A9D5]" />
            <span>Need to submit an enquiry right away?</span>
          </div>
          <Link to="/contact" className="btn-cyan mt-4 w-full">
            Submit Project Enquiry Without Login
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

