'use client';

import Link from 'next/link';

export default function LoginForm() {
  return (
    <form>
      <div className="flex flex-col gap-2 w-full rounded-md border border-gray-500 p-4 outline-1 outline-gray-100">
        <h4 className="text-2xl text-gray-950 mb-2">Login</h4>
        <div className="flex flex-col gap-0.5">
          <label className="text-sm text-gray-700" htmlFor="email-input">
            Email
          </label>
          <input
            className="block w-full rounded-md border bg-white border-gray-500 py-2 px-4 text-sm outline-1 outline-gray-100 placeholder:text-gray-500"
            id="email-input"
            type="email"
            min={1}
            required
          />
          <p className="text-sm text-red-600">Error message</p>
        </div>

        <div>
          <label className="text-sm text-gray-700" htmlFor="password-input">
            Password
          </label>
          <input
            className="block w-full rounded-md border border-gray-500 py-2 px-4 text-sm outline-1 outline-gray-100 placeholder:text-gray-500"
            id="password-input"
            type="password"
            min={1}
            required
          />
          <p className="text-sm text-red-600">Error message</p>
        </div>

        <div className="flex flex-row gap-4 justify-end items-center">
          <Link href="/login/sign-up" className="text-blue-500 underline cursor-pointer">
            Sign up
          </Link>
          <Link href="/login/reset-password" className="text-blue-500 underline cursor-pointer">
            Reset password
          </Link>
          <button
            type="submit"
            className="block rounded-sm bg-blue-500 text-white py-2 px-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Login
          </button>
        </div>
      </div>
    </form>
  );
}
