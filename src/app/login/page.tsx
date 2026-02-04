'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
    const router = useRouter();
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || 'Something went wrong');
            }

            router.refresh();
            router.push('/dashboard');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-neutral-950 p-4 selection:bg-fuchsia-500/30 overflow-hidden relative">
            <div className="absolute bottom-0 right-0 w-full h-[50vh] bg-fuchsia-600/10 blur-[100px] pointer-events-none"></div>

            <div className="w-full max-w-md relative">
                <div className="mb-10 text-center">
                    <Link href="/" className="inline-block p-4 rounded-2xl bg-neutral-900/50 border border-neutral-800 mb-8 group hover:border-violet-500/50 hover:bg-neutral-900 transition-all duration-300">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center font-bold text-white shadow-lg shadow-violet-500/20">
                            A
                        </div>
                    </Link>
                    <h2 className="text-4xl font-bold text-white tracking-tight">Welcome Back</h2>
                    <p className="text-neutral-400 mt-3 text-lg">Sign in to your account</p>
                </div>

                <div className="bg-neutral-900/40 backdrop-blur-xl p-8 rounded-3xl border border-neutral-800 shadow-2xl relative">
                    <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent rounded-3xl pointer-events-none"></div>

                    {error && (
                        <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 px-4 py-3 rounded-xl mb-6 text-sm flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider ml-1">Email</label>
                            <input
                                type="email"
                                required
                                className="w-full px-5 py-4 bg-neutral-950/50 border border-neutral-800 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all placeholder:text-neutral-700 font-medium"
                                placeholder="name@example.com"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Password</label>
                                <a href="#" className="text-xs font-medium text-fuchsia-400 hover:text-fuchsia-300 transition-colors">Forgot password?</a>
                            </div>
                            <input
                                type="password"
                                required
                                className="w-full px-5 py-4 bg-neutral-950/50 border border-neutral-800 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all placeholder:text-neutral-700 font-medium"
                                placeholder="••••••••••••"
                                value={form.password}
                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold py-4 rounded-2xl transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed mt-4 shadow-lg shadow-violet-500/25"
                        >
                            {loading ? 'Sign In' : 'Sign In'}
                        </button>
                    </form>
                </div>

                <p className="mt-8 text-center text-neutral-500 text-sm">
                    Don't have an account?{' '}
                    <Link href="/register" className="text-fuchsia-400 hover:text-fuchsia-300 font-bold hover:underline transition-colors">
                        Create account
                    </Link>
                </p>
            </div>
        </div>
    );
}
