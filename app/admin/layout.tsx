'use client';

import React from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Admin Navbar */}
      <header className="bg-blue-700 text-white px-6 py-4 shadow">
        <h1 className="text-xl font-bold">Admin Dashboard</h1>
      </header>

      {/* Page Content */}
      <main className="p-6">
        {children}
      </main>
    </div>
  );
}
