'use client';

import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import React from 'react';

const UserInfo = () => {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
 
  

  // avoids a flash of the "sign in" buttons while the session loads
  if (isPending) {
    return <div className="h-10 w-28 animate-pulse rounded-full bg-base-300" />;
  }

  return (
    <div>
      {user ? (
        <div className="flex items-center gap-3">
          {/* Avatar + name */}
          <div className="flex items-center gap-2.5 rounded-full border border-base-300 bg-base-100 py-1 pl-1 pr-4 shadow-sm">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-red-600 text-sm font-bold text-white">
              <Link href={'/profile'}>
                {user.name?.charAt(0).toUpperCase()}
              </Link>
            </span>
            <span className="max-w-32 truncate text-sm font-semibold">
              {user.name}
            </span>
          </div>

          <button
            onClick={() => authClient.signOut()}
            className="btn btn-sm rounded-full border border-red-600 bg-transparent px-4 font-semibold text-red-600 transition hover:bg-red-600 hover:text-white"
          >
            সাইন আউট
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <Link
            href="/sign-in"
            className="btn btn-md rounded-full border border-base-300 bg-transparent px-5 font-semibold transition hover:border-red-600 hover:text-red-600"
          >
            সাইন ইন
          </Link>
          <Link
            href="/sign-up"
            className="btn btn-md rounded-full border-0 bg-red-600 px-5 font-semibold text-white shadow-md shadow-red-600/25 transition hover:bg-red-700"
          >
            সাইন আপ
          </Link>
        </div>
      )}
    </div>
  );
};

export default UserInfo;
