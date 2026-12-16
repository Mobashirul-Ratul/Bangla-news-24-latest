'use client';
import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: send `email` to your API / mailing service
    setDone(true);
    setEmail('');
  };

  if (done) {
    return (
      <p className="rounded-full bg-white/10 px-5 py-3 text-sm font-medium text-white">
        ✓ ধন্যবাদ! আপনি সাবস্ক্রাইব করেছেন।
      </p>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full max-w-md gap-2 rounded-full bg-white/10 p-1.5 ring-1 ring-white/15 focus-within:ring-red-500"
    >
      <input
        type="email"
        required
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="আপনার ইমেইল"
        className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white placeholder:text-white/50 focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500 active:scale-95"
      >
        সাবস্ক্রাইব
      </button>
    </form>
  );
}
