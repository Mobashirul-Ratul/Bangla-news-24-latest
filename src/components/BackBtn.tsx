'use client';
import { useRouter } from 'next/navigation';

export default function BackButton() {
  const router = useRouter();
  return (
    <button
      onClick={() => router.back()}
      className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-base-300 bg-base-100/90 px-5 py-2.5 text-sm font-semibold text-red-600 shadow-lg backdrop-blur transition hover:bg-red-600 hover:text-white cursor-pointer"
    >
      ← ফিরে যান
    </button>
  );
}
