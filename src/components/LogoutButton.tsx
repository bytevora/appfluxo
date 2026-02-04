'use client';

import { useRouter } from 'next/navigation';

export default function LogoutButton() {
    const router = useRouter();

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.refresh();
        router.push('/');
    };

    return (
        <button
            onClick={handleLogout}
            className="bg-neutral-900/50 hover:bg-rose-500/10 text-neutral-400 hover:text-rose-400 px-4 py-2 rounded-lg transition-all duration-200 font-medium text-sm border border-neutral-800 hover:border-rose-500/30"
        >
            Sign Out
        </button>
    );
}
