'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';
import { object } from 'better-auth';

const dateFormatter = new Intl.DateTimeFormat('bn-BD', {
  dateStyle: 'long',
  timeZone: 'Asia/Dhaka',
});

const ProfilePage = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleSave = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = new FormData(e.currentTarget)
    const newName = Object.fromEntries(name.entries());
    if (!name) return setMessage('নাম খালি রাখা যাবে না');

    setSaving(true);
    const { error } = await authClient.updateUser({
      ...newName,
    });
    setSaving(false);

    if (error) return setMessage('নাম আপডেট করা যায়নি। আবার চেষ্টা করুন।');
    setMessage('');
    setEditing(false);
  };

  const handleSignOut = () =>
    authClient.signOut({ fetchOptions: { onSuccess: () => router.push('/') } });

  if (isPending) {
    return (
      <main className="mx-auto my-12 max-w-md animate-pulse px-4">
        <div className="space-y-4 rounded-3xl border border-base-300 p-8">
          <div className="mx-auto h-24 w-24 rounded-full bg-base-300" />
          <div className="mx-auto h-6 w-40 rounded bg-base-300" />
          <div className="h-12 rounded-xl bg-base-300" />
          <div className="h-12 rounded-xl bg-base-300" />
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="mx-auto my-20 max-w-md px-4 text-center">
        <div className="rounded-3xl border border-base-300 bg-base-100 p-10 shadow-lg">
          <h1 className="text-xl font-bold">আপনি লগইন করেননি</h1>
          <p className="mb-6 mt-2 text-sm text-base-content/60">
            প্রোফাইল দেখতে আগে সাইন ইন করুন।
          </p>
          <Link
            href="/sign-in"
            className="inline-flex rounded-full bg-red-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            সাইন ইন করুন
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto my-12 max-w-md px-4">
      <section className="rounded-3xl border border-base-300 bg-base-100 p-6 shadow-lg sm:p-8">
        {/* Avatar */}
        <div className="flex flex-col items-center text-center">
          {user.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.image}
              alt={user.name}
              referrerPolicy="no-referrer"
              className="h-24 w-24 rounded-full object-cover ring-4 ring-red-600/15"
            />
          ) : (
            <div className="grid h-24 w-24 place-items-center rounded-full bg-red-600 text-4xl font-bold text-white ring-4 ring-red-600/15">
              {user.name?.charAt(0).toUpperCase() || '?'}
            </div>
          )}
          <h1 className="mt-4 text-2xl font-extrabold tracking-tight">
            {user.name}
          </h1>
          <p className="text-sm text-base-content/60">{user.email}</p>
        </div>

        {/* Details */}
        <div className="mt-8 divide-y divide-base-300 rounded-2xl border border-base-300">
          {/* Name row */}
          <div className="p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs text-base-content/50">নাম</p>
                {!editing && (
                  <p className="truncate font-semibold">{user.name}</p>
                )}
              </div>
              <button
                onClick={() => {
                  setEditing(v => !v);
                  setMessage('');
                }}
                className="cursor-pointer text-sm font-semibold text-red-600 hover:underline"
              >
                {editing ? 'বাতিল' : 'পরিবর্তন'}
              </button>
            </div>

            {editing && (
              <form onSubmit={handleSave} className="mt-3 flex gap-2">
                <input
                  name="name"
                  defaultValue={user.name}
                  autoFocus
                  placeholder="আপনার নাম"
                  className="min-w-0 flex-1 rounded-xl border border-base-300 bg-base-100 px-4 py-2.5 text-sm outline-none transition focus:border-red-600 focus:ring-4 focus:ring-red-600/15"
                />
                <button
                  type="submit"
                  disabled={saving}
                  className="cursor-pointer rounded-xl bg-red-600 px-5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-70"
                >
                  {saving ? '...' : 'সেভ'}
                </button>
              </form>
            )}
            {message && (
              <p className="mt-2 text-xs text-red-600">⚠ {message}</p>
            )}
          </div>

          {/* Email row */}
          <div className="p-4">
            <p className="text-xs text-base-content/50">ইমেইল</p>
            <p className="truncate font-semibold">{user.email}</p>
          </div>

          {/* Joined row */}
          <div className="p-4">
            <p className="text-xs text-base-content/50">সদস্য হয়েছেন</p>
            <p className="font-semibold">
              {dateFormatter.format(new Date(user.createdAt))}
            </p>
          </div>
        </div>

        {/* Actions */}
        <button
          onClick={handleSignOut}
          className="mt-6 w-full cursor-pointer rounded-xl border border-red-600 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-600 hover:text-white"
        >
          সাইন আউট
        </button>
        <Link
          href="/"
          className="mt-4 block text-center text-sm text-base-content/60 hover:text-red-600"
        >
          ← হোমে ফিরে যান
        </Link>
      </section>
    </main>
  );
};

export default ProfilePage;
