'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function BatchRoutinePage({ params }: { params: { batchId: string } }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const role = localStorage.getItem('role');
    if (!role) {
      router.push('/'); // redirect if not logged in
    } else {
      setLoading(false);
    }
  }, [router]);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">Batch {params.batchId} Routine</h1>
      {/* Show routine table here */}
    </div>
  );
}
