// home page - redirects to materials page since that's our main functionality

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    // Automatically redirect to materials page
    router.push('/materials');
  }, [router]);

  // Show loading state while redirecting
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <div className="text-2xl mb-2">⏳</div>
        <p className="text-gray-600">Loading Tally...</p>
      </div>
    </div>
  );
}