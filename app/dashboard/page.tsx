'use client';

import { useRouter } from 'next/navigation';
import { sessionStore } from '@/lib/store';
import { useEffect } from 'react';

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    const user = sessionStore.getCurrentUser();
    if (!user) {
      router.push('/');
    } else if (user.role === 'admin') {
      router.push('/admin');
    } else {
      router.push('/vote');
    }
  }, [router]);

  return <div className="min-h-screen bg-background flex items-center justify-center">Redirecting...</div>;
}
