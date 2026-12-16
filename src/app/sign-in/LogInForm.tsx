'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';
import toast, { Toaster } from 'react-hot-toast';

type Errors = { email?: string; password?: string; form?: string };

const errorMessages: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: 'ইমেইল বা পাসওয়ার্ড ভুল হয়েছে',
  INVALID_PASSWORD: 'পাসওয়ার্ড ভুল হয়েছে',
  USER_NOT_FOUND: 'এই ইমেইল দিয়ে কোনো অ্যাকাউন্ট পাওয়া যায়নি',
  EMAIL_NOT_VERIFIED: 'আগে আপনার ইমেইল যাচাই করুন',
};

const handleGoogleSignIn = async () => {
  const data = await authClient.signIn.social({
    provider: 'google',
  });
  
}
const FacebookSignIn = async () => {
  const data = await authClient.signIn.social({
    provider: 'facebook',
  });
};

export default function LogInForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  const onSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: Record<string, FormDataEntryValue> = Object.fromEntries(
      formData.entries(),
    );

    const emailValue = (data.email as string).trim();
    const passwordValue = data.password as string;

    if (!emailValue || !passwordValue) {
      toast.error('ইমেইল ও পাসওয়ার্ড দুটোই দিন');
      return;
    }

    setLoading(true);
    try {
      const { data: resdata, error } = await authClient.signIn.email({
        email: emailValue,
        password: passwordValue,
        rememberMe: true,
        callbackURL: '/',
      });

      console.log('Sign In Response:', resdata, error);

      if (error) {
        toast.error(
          errorMessages[error.code ?? ''] ||
            (error.status === 429
              ? 'অনেকবার চেষ্টা করা হয়েছে, একটু পরে আবার চেষ্টা করুন'
              : 'সাইন ইন করা যায়নি। আবার চেষ্টা করুন।'),
        );
        return;
      }

      toast.success('সফলভাবে সাইন ইন হয়েছে');
    } catch {
      toast.error('নেটওয়ার্কে সমস্যা হয়েছে। ইন্টারনেট সংযোগ দেখুন।');
    } finally {
      setLoading(false);
    }
  };

  const inputBase =
    'w-full rounded-xl border bg-base-100 py-3 pl-11 pr-4 text-sm outline-none transition focus:ring-4';
  const ok = 'border-base-300 focus:border-red-600 focus:ring-red-600/15';
  const bad = 'border-red-500 focus:border-red-500 focus:ring-red-500/15';

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-5">
      {/* Email */}
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
          ইমেইল
        </label>
        <div className="relative">
          <svg
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={`${inputBase} ${errors.email ? bad : ok}`}
          />
        </div>
        {errors.email && (
          <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
        )}
      </div>

      {/* Password */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label htmlFor="password" className="text-sm font-medium">
            পাসওয়ার্ড
          </label>
          <Link
            href="/forgot-password"
            className="text-xs font-semibold text-red-600 hover:underline"
          >
            পাসওয়ার্ড ভুলে গেছেন?
          </Link>
        </div>
        <div className="relative">
          <svg
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <input
            id="password"
            name="password"
            type={show ? 'text' : 'password'}
            autoComplete="current-password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            className={`${inputBase} pr-12 ${errors.password ? bad : ok}`}
          />
          <button
            type="button"
            onClick={() => setShow(s => !s)}
            aria-label={show ? 'পাসওয়ার্ড লুকান' : 'পাসওয়ার্ড দেখান'}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-base-content/50 transition hover:text-red-600 cursor-pointer"
          >
            {show ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>
        {errors.password && (
          <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>
        )}
      </div>

      {/* Remember */}
      <label className="flex cursor-pointer items-center gap-2 text-sm text-base-content/70">
        <input
          name="remember"
          type="checkbox"
          checked={remember}
          onChange={e => setRemember(e.target.checked)}
          className="h-4 w-4 accent-red-600"
        />
        আমাকে মনে রাখুন
      </label>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/25 transition hover:bg-red-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
      >
        {loading && (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
        )}
        {loading ? 'সাইন ইন হচ্ছে...' : 'সাইন ইন করুন'}
      </button>

      {/* Divider */}
      <div className="flex items-center gap-3 text-xs text-base-content/50">
        <span className="h-px flex-1 bg-base-300" />
        অথবা
        <span className="h-px flex-1 bg-base-300" />
      </div>

      {/* Social */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-xl border border-base-300 py-2.5 text-sm font-medium transition hover:bg-base-200 cursor-pointer"
          onClick={handleGoogleSignIn}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.9-5.5 3.9a6 6 0 1 1 0-12c1.9 0 3.1.8 3.8 1.5l2.6-2.5A9.7 9.7 0 0 0 12 2a10 10 0 1 0 0 20c5.8 0 9.6-4 9.6-9.8 0-.7-.1-1.2-.2-1.7H12z"
            />
          </svg>
          Sign In with Google
        </button>
        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-xl border border-base-300 py-2.5 text-sm font-medium transition hover:bg-base-200 cursor-pointer"
          onClick={FacebookSignIn}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2">
            <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6 4.39 10.97 10.13 11.87v-8.4H7.08v-3.47h3.05V9.43c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.69.23 2.69.23v2.95h-1.52c-1.49 0-1.96.93-1.96 1.88v2.25h3.33l-.53 3.47h-2.8v8.4C19.61 23.04 24 18.07 24 12.07z" />
          </svg>
          Sign In with Facebook
        </button>
      </div>

      <p className="text-center text-sm text-base-content/70">
        অ্যাকাউন্ট নেই?{' '}
        <Link
          href="/register"
          className="font-semibold text-red-600 hover:underline"
        >
          রেজিস্টার করুন
        </Link>
      </p>

      {/* Toast inside the form, pinned to its top edge */}
      <Toaster
        position="top-center"
        containerStyle={{ position: 'absolute', top: 8, margin: 0 }}
      />
    </form>
  );
}
