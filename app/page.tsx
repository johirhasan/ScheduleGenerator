'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function HomePage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user'); // 'admin' or 'user'
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
  e.preventDefault();

  if (role === 'admin' && username === 'admin' && password === 'admin') {
    document.cookie = "role=admin; path=/;";
    router.push('/admin');
  } else if (role === 'user') {
    document.cookie = "role=user; path=/;";
    router.push('/batch/1');
  } else {
    setError('Invalid credentials');
  }
};


  return (
    <div className="min-h-screen flex flex-col">
      {/* ---------------- Header / Navbar ---------------- */}
      <header className="bg-blue-600 text-white shadow">
        <div className="container mx-auto flex justify-between items-center p-4">
          <h1 className="text-xl font-bold">Routine Management System</h1>
          <nav className="space-x-4">
            <Link href="#features" className="hover:underline">Features</Link>
            <Link href="#login" className="hover:underline">Login</Link>
          </nav>
        </div>
      </header>

      {/* ---------------- Hero Section ---------------- */}
      <section className="flex-1 bg-gray-50 flex items-center justify-center py-20 px-4">
        <div className="max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Automatic University Routine Generator
          </h2>
          <p className="text-gray-600 mb-8">
            Efficiently generate optimized class routines for teachers, rooms, and batches with minimal gaps and conflicts.
          </p>
          <Link
            href="#login"
            className="px-8 py-4 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* ---------------- Features Section ---------------- */}
      <section id="features" className="bg-white py-16 px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 border rounded shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">Conflict-Free Scheduling</h3>
            <p className="text-gray-600">No room or teacher collisions, optimized class timing for smooth workflow.</p>
          </div>
          <div className="p-6 border rounded shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">Batch & Teacher Views</h3>
            <p className="text-gray-600">Students and teachers can view their routines easily anytime.</p>
          </div>
          <div className="p-6 border rounded shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">Admin Dashboard</h3>
            <p className="text-gray-600">Admins can manage teachers, rooms, courses, and generate schedules quickly.</p>
          </div>
        </div>
      </section>

      {/* ---------------- Login Section ---------------- */}
      <section id="login" className="bg-gray-50 py-16 px-4 flex justify-center">
        <div className="w-full max-w-md bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>
          {error && <p className="text-red-600 mb-4">{error}</p>}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block mb-1 font-medium">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 border rounded"
                required
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded"
                required
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2 border rounded"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Log In
            </button>
          </form>
        </div>
      </section>

      {/* ---------------- Footer ---------------- */}
      <footer className="bg-gray-800 text-white py-6 mt-auto">
        <div className="max-w-5xl mx-auto text-center text-sm">
          © {new Date().getFullYear()} Routine Management System. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
