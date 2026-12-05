import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EnquiryModal from '../components/EnquiryModal';

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#203B60]">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <EnquiryModal />
    </div>
  );
}

