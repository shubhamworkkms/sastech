import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import SeoHead from '../components/SeoHead';

export default function NotFoundPage() {
  return (
    <div className="bg-gradient-to-b from-[#EAF4FC] to-white py-24 text-center">
      <SeoHead title="Page Not Found (404) | SAS Techs" />
      <div className="section-container max-w-lg">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#08A9D5] shadow-card">
          <Compass className="h-8 w-8" />
        </div>
        <h1 className="mt-5 font-display text-6xl font-extrabold text-[#203B60]">404</h1>
        <h2 className="mt-2 text-2xl font-bold text-[#203B60]">Page Not Found</h2>
        <p className="mt-3 text-sm text-slate-600">
          The page you are looking for might have been moved or does not exist. Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-cyan">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link to="/services" className="btn-outline">
            Explore Services
          </Link>
        </div>
      </div>
    </div>
  );
}

