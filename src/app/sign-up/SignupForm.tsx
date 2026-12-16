'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';
import toast, { Toaster } from 'react-hot-toast';

const inputClass =
  'w-full rounded-xl border border-base-300 bg-base-100 px-4 py-3 text-sm outline-none transition focus:border-red-600 focus:ring-4 focus:ring-red-600/15';

// Better Auth error code -> Bangla message
const errorMessages: Record<string, string> = {
  USER_ALREADY_EXISTS: 'এই ইমেইল দিয়ে আগেই অ্যাকাউন্ট খোলা হয়েছে',
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL:
    'এই ইমেইল দিয়ে আগেই অ্যাকাউন্ট খোলা হয়েছে',
  PASSWORD_TOO_SHORT: 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে',
  PASSWORD_TOO_LONG: 'পাসওয়ার্ড অনেক বড় হয়ে গেছে',
  INVALID_EMAIL: 'সঠিক ইমেইল দিন',
};

const SignupForm = () => {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formEl = e.currentTarget; // the <form> element (has reset)
    const formData = new FormData(formEl); // the data (no reset)
    const data = Object.fromEntries(formData.entries());

    const name = (data.name as string).trim();
    const email = (data.email as string).trim();
    const password = data.password as string;

    if (!name) return void toast.error('আপনার নাম লিখুন');
    if (!/^\S+@\S+\.\S+$/.test(email))
      return void toast.error('সঠিক ইমেইল দিন');
    if (password.length < 6)
      return void toast.error('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে');

    setLoading(true);
    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
      });

      if (error) {
        console.log('error:', error);
        toast.error(
          errorMessages[error.code ?? ''] ||
            (error.status === 429
              ? 'অনেকবার চেষ্টা করা হয়েছে, একটু পরে আবার চেষ্টা করুন'
              : 'অ্যাকাউন্ট তৈরি করা যায়নি। আবার চেষ্টা করুন।'),
        );
        return;
      }

      toast.success('অ্যাকাউন্ট তৈরি হয়েছে');
      formEl.reset();
      setTimeout(() => {
        router.push('/sign-in');
        router.refresh();
      }, 1200); // short delay so the success toast is visible
    } catch {
      toast.error('নেটওয়ার্কে সমস্যা হয়েছে। ইন্টারনেট সংযোগ দেখুন।');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto my-10 w-full max-w-md rounded-3xl border border-base-300 bg-base-100 p-6 shadow-xl sm:p-8">
      <form onSubmit={onSubmit} noValidate className="relative space-y-5">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            পুরো নাম
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="আপনার নাম"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            ইমেইল
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1.5 block text-sm font-medium"
          >
            পাসওয়ার্ড
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={show ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="কমপক্ষে ৬ অক্ষর"
              className={`${inputClass} pr-20`}
            />
            <button
              type="button"
              onClick={() => setShow(s => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-xs font-semibold text-red-600"
            >
              {show ? 'লুকান' : 'দেখান'}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-600 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/25 transition hover:bg-red-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          )}
          {loading ? 'অ্যাকাউন্ট তৈরি হচ্ছে...' : 'অ্যাকাউন্ট তৈরি করুন'}
        </button>

        <p className="text-center text-sm text-base-content/70">
          আগেই অ্যাকাউন্ট আছে?{' '}
          <Link
            href="/login"
            className="font-semibold text-red-600 hover:underline"
          >
            লগইন করুন
          </Link>
        </p>

        {/* Toast inside the form, pinned to its top edge */}
        <Toaster
          position="top-center"
          containerStyle={{ position: 'absolute', top: 8, margin: 0 }}
        />
      </form>
    </div>
  );
};

export default SignupForm;
