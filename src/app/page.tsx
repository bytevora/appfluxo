import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export default async function Home() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (token) {
    const decoded = verifyToken(token);
    if (decoded) {
      redirect('/dashboard');
    }
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-fuchsia-500/30">
      <nav className="border-b border-neutral-800 backdrop-blur-md sticky top-0 z-50 bg-neutral-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center font-bold text-lg text-white shadow-lg shadow-violet-900/20">
              A
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-200 to-fuchsia-200">
              AppFluxo
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-neutral-400 hover:text-neutral-100 transition-colors text-sm font-medium"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="bg-white text-neutral-950 px-4 py-2 rounded-lg text-sm font-bold hover:bg-neutral-200 transition-colors"
            >
              Sign up
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[120px] -z-10 opacity-40 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-fuchsia-600/10 rounded-full blur-[120px] -z-10 opacity-30 pointer-events-none"></div>

        <div className="text-center space-y-8 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900/80 border border-neutral-800 text-fuchsia-300 text-xs font-medium uppercase tracking-wider backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fuchsia-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-fuchsia-500"></span>
            </span>
            Nebula Update v2.0
          </div>

          <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white">
            Build
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-500 via-fuchsia-500 to-rose-500 pb-2">
              Beyond Limits
            </span>
          </h1>

          <p className="text-xl text-neutral-400 leading-relaxed max-w-2xl mx-auto">
            Ignite your development workflow with our next-gen platform.
            Designed for speed, built for scale, styled for impact.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-10">
            <Link
              href="/register"
              className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white rounded-2xl font-bold transition-all shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:-translate-y-0.5"
            >
              Get Started
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto px-10 py-4 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 rounded-2xl font-medium transition-all border border-neutral-800 hover:border-neutral-700 hover:-translate-y-0.5"
            >
              Sign In
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
