'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboardPage() {
  const router = useRouter();
  //const [loading, setLoading] = useState(true);

  // Form state
  const [batchName, setBatchName] = useState("");
  const [session, setSession] = useState("");
  const [teacherName, setTeacherName] = useState("");
  const [students, setStudents] = useState("");
  const [message, setMessage] = useState("");

  // useEffect(() => {    // No need for access check — middleware already protects this page.
  //   const role = localStorage.getItem('role');
  //   if (role !== 'admin') {
  //     router.push('/');
  //   } else {
  //     setLoading(false);
  //   }
  // }, [router]);

  // if (loading) return <p>Loading...</p>;

  // Submit Handler
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const res = await fetch("/api/admin/add", {
      method: "POST",
      body: JSON.stringify({
        batchName,
        session,
        students,
        teacherName
      }),
      headers: { "Content-Type": "application/json" }
    });

    const data = await res.json();
    if (res.ok) {
      setMessage("Successfully inserted!");
      setBatchName("");
      setSession("");
      setTeacherName("");
      setStudents("");
    } else {
      setMessage("Error inserting data");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>

      <div className="bg-white p-6 rounded shadow max-w-lg">
        <h2 className="text-xl font-bold mb-4">Add New Batch Info</h2>

        {message && <p className="mb-4 text-green-600">{message}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-semibold">Batch Name</label>
            <input
              type="text"
              value={batchName}
              onChange={(e) => setBatchName(e.target.value)}
              className="w-full border px-3 py-2 rounded"
              placeholder="CSE-1, BBA-2..."
              required
            />
          </div>

          <div>
            <label className="block font-semibold">Session</label>
            <input
              type="text"
              value={session}
              onChange={(e) => setSession(e.target.value)}
              className="w-full border px-3 py-2 rounded"
              placeholder="2023-24"
              required
            />
          </div>

          <div>
            <label className="block font-semibold">Teacher Name</label>
            <input
              type="text"
              value={teacherName}
              onChange={(e) => setTeacherName(e.target.value)}
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block font-semibold">Number of Students</label>
            <input
              type="number"
              value={students}
              onChange={(e) => setStudents(e.target.value)}
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
