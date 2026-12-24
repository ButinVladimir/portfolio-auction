'use client';

import { useRouter } from 'next/navigation';
import authClient from '@/app/_lib/auth-client';

export default function Page() {
  const router = useRouter();
  const session = authClient.useSession();

  if (!session?.data?.user) {
    return <span className="text-md">You&apos;re not signed in...</span>;
  }

  const handleSignOut = async () => {
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            router.push('/auth/sign-in');
          },
        },
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <h4 className="text-xl text-gray-950 mb-2">Welcome, {session.data.user.name}!</h4>

      <button
        type="submit"
        className="flex justify-center items-center rounded-sm bg-blue-500 text-white py-2 px-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-md"
        onClick={handleSignOut}
      >
        Sign out
      </button>
    </>
  );
}
