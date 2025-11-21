"use client";

import { useState } from "react";

export default function AdminCreatePage() {
  // SESSION STATE
  const [session, setSession] = useState("");

  // BATCH STATE
  const [batch, setBatch] = useState({
    name: "",
    semester: "",
    studentCount: "",
  });

  // SUBJECT STATE
  const [subject, setSubject] = useState({
    name: "",
    code: "",
    teacher: "",
  });

  // TEACHER LOAD STATE
  const [load, setLoad] = useState({
    daily: "",
    weekly: "",
  });

  // CLASS DETAILS
  const [classDetails, setClassDetails] = useState({
    credit: "",
    duration: "",
  });

  const [message, setMessage] = useState("");

  // Generic submit handler
  async function handleSubmit(type: string, data: any) {
    const res = await fetch("/api/admin/create/" + type, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      setMessage(`${type} saved successfully!`);
    } else {
      setMessage("Error saving " + type);
    }
  }

  return (
    <div className="p-8 space-y-10">

      {/* SESSION FORM */}
      <section className="p-6 bg-white shadow rounded-xl">
        <h2 className="text-xl font-semibold mb-4">Add Session</h2>

        <input
          type="text"
          className="border p-2 w-full mb-4"
          placeholder="Session (e.g. 2021-22)"
          value={session}
          onChange={(e) => setSession(e.target.value)}
        />

        <button
          onClick={() => handleSubmit("session", { session })}
          className="px-5 py-2 bg-blue-600 text-white rounded"
        >
          Save Session
        </button>
      </section>

      {/* BATCH FORM */}
      <section className="p-6 bg-white shadow rounded-xl">
        <h2 className="text-xl font-semibold mb-4">Add Batch</h2>

        <input
          type="text"
          className="border p-2 w-full mb-3"
          placeholder="Batch Name"
          value={batch.name}
          onChange={(e) => setBatch({ ...batch, name: e.target.value })}
        />

        <input
          type="text"
          className="border p-2 w-full mb-3"
          placeholder="Semester"
          value={batch.semester}
          onChange={(e) => setBatch({ ...batch, semester: e.target.value })}
        />

        <input
          type="number"
          className="border p-2 w-full mb-4"
          placeholder="Number of Students"
          value={batch.studentCount}
          onChange={(e) => setBatch({ ...batch, studentCount: e.target.value })}
        />

        <button
          onClick={() => handleSubmit("batch", batch)}
          className="px-5 py-2 bg-blue-600 text-white rounded"
        >
          Save Batch
        </button>
      </section>

      {/* SUBJECT FORM */}
      <section className="p-6 bg-white shadow rounded-xl">
        <h2 className="text-xl font-semibold mb-4">Add Subject</h2>

        <input
          type="text"
          className="border p-2 w-full mb-3"
          placeholder="Subject Name"
          value={subject.name}
          onChange={(e) => setSubject({ ...subject, name: e.target.value })}
        />

        <input
          type="text"
          className="border p-2 w-full mb-3"
          placeholder="Subject Code"
          value={subject.code}
          onChange={(e) => setSubject({ ...subject, code: e.target.value })}
        />

        <input
          type="text"
          className="border p-2 w-full mb-4"
          placeholder="Teacher Name (required)"
          value={subject.teacher}
          onChange={(e) => setSubject({ ...subject, teacher: e.target.value })}
          required
        />

        <button
          onClick={() => {
            if (!subject.teacher) {
              return setMessage("Teacher Name is required!");
            }
            handleSubmit("subject", subject);
          }}
          className="px-5 py-2 bg-blue-600 text-white rounded"
        >
          Save Subject
        </button>
      </section>

      {/* TEACHER LOAD FORM */}
      <section className="p-6 bg-white shadow rounded-xl">
        <h2 className="text-xl font-semibold mb-4">Teacher Load</h2>

        <input
          type="number"
          className="border p-2 w-full mb-3"
          placeholder="Daily Load"
          value={load.daily}
          onChange={(e) => setLoad({ ...load, daily: e.target.value })}
        />

        <input
          type="number"
          className="border p-2 w-full mb-4"
          placeholder="Weekly Load"
          value={load.weekly}
          onChange={(e) => setLoad({ ...load, weekly: e.target.value })}
        />

        <button
          onClick={() => handleSubmit("load", load)}
          className="px-5 py-2 bg-blue-600 text-white rounded"
        >
          Save Load
        </button>
      </section>

      {/* CLASS DETAILS */}
      <section className="p-6 bg-white shadow rounded-xl">
        <h2 className="text-xl font-semibold mb-4">Class Details</h2>

        <input
          type="number"
          className="border p-2 w-full mb-3"
          placeholder="Credit"
          value={classDetails.credit}
          onChange={(e) => setClassDetails({ ...classDetails, credit: e.target.value })}
        />

        <input
          type="text"
          className="border p-2 w-full mb-4"
          placeholder="Duration (e.g. 1.5 hours)"
          value={classDetails.duration}
          onChange={(e) => setClassDetails({ ...classDetails, duration: e.target.value })}
        />

        <button
          onClick={() => handleSubmit("class", classDetails)}
          className="px-5 py-2 bg-blue-600 text-white rounded"
        >
          Save Class Details
        </button>
      </section>

      {message && <p className="text-green-600 font-semibold">{message}</p>}
    </div>
  );
}
