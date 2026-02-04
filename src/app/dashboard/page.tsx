import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { redirect } from 'next/navigation';

async function getUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) return null;

    const decoded = verifyToken(token);
    if (!decoded) return null;

    await dbConnect();
    try {
        const user = await User.findById(decoded.userId).select('name email');
        return user ? { name: user.name, email: user.email } : null;
    } catch (e) {
        return null;
    }
}

export default async function DashboardPage() {
    const user = await getUser();

    if (!user) {
        redirect('/login');
    }

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="relative overflow-hidden rounded-3xl bg-neutral-900 border border-neutral-800 p-8 md:p-12">
                <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/10 blur-[80px] -z-10 rounded-full pointer-events-none"></div>
                <div className="relative z-10">
                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">{user.name}</span>
                    </h1>
                    <p className="text-neutral-400 max-w-xl text-lg">
                        This is your personal dashboard. Monitor your projects, manage users, and configure settings all in one place.
                    </p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Card 1 */}
                <div className="p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 hover:border-violet-500/30 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400 mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
                    </div>
                    <p className="text-neutral-500 text-sm font-medium">Total Activity</p>
                    <h3 className="text-2xl font-bold text-white mt-1">2,450</h3>
                    <p className="text-emerald-500 text-xs mt-2 flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>
                        +12.5% vs last month
                    </p>
                </div>

                {/* Card 2 */}
                <div className="p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 hover:border-fuchsia-500/30 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-fuchsia-500/10 flex items-center justify-center text-fuchsia-400 mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></svg>
                    </div>
                    <p className="text-neutral-500 text-sm font-medium">New Downloads</p>
                    <h3 className="text-2xl font-bold text-white mt-1">856</h3>
                    <p className="text-emerald-500 text-xs mt-2 flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>
                        +5.2% vs last month
                    </p>
                </div>

                {/* Card 3 */}
                <div className="p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 hover:border-rose-500/30 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-400 mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                    </div>
                    <p className="text-neutral-500 text-sm font-medium">Active Users</p>
                    <h3 className="text-2xl font-bold text-white mt-1">12,234</h3>
                    <p className="text-rose-500 text-xs mt-2 flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6" /><polyline points="17 18 23 18 23 12" /></svg>
                        -2.1% vs last month
                    </p>
                </div>
            </div>

            {/* Recent Projects Table - Mockup */}
            <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-neutral-800 flex justify-between items-center">
                    <h3 className="font-bold text-white">Recent Projects</h3>
                    <button className="text-xs font-medium text-violet-400 hover:text-violet-300">View All</button>
                </div>
                <div className="w-full overflow-x-auto">
                    <table className="w-full text-left text-sm text-neutral-400">
                        <thead className="bg-neutral-900/50 text-neutral-500 uppercase font-medium text-xs">
                            <tr>
                                <th className="px-6 py-4">Project</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Last Update</th>
                                <th className="px-6 py-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-800">
                            <tr className="hover:bg-neutral-900/30 transition-colors">
                                <td className="px-6 py-4 font-medium text-white">Nebula Design System</td>
                                <td className="px-6 py-4"><span className="px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs">Active</span></td>
                                <td className="px-6 py-4">2 hours ago</td>
                                <td className="px-6 py-4 text-right"><span className="text-neutral-500 hover:text-white cursor-pointer">Edit</span></td>
                            </tr>
                            <tr className="hover:bg-neutral-900/30 transition-colors">
                                <td className="px-6 py-4 font-medium text-white">AppFluxo API</td>
                                <td className="px-6 py-4"><span className="px-2 py-1 rounded-full bg-violet-500/10 text-violet-500 text-xs">Development</span></td>
                                <td className="px-6 py-4">1 day ago</td>
                                <td className="px-6 py-4 text-right"><span className="text-neutral-500 hover:text-white cursor-pointer">Edit</span></td>
                            </tr>
                            <tr className="hover:bg-neutral-900/30 transition-colors">
                                <td className="px-6 py-4 font-medium text-white">Q3 Financial Report</td>
                                <td className="px-6 py-4"><span className="px-2 py-1 rounded-full bg-neutral-800 text-neutral-400 text-xs">Draft</span></td>
                                <td className="px-6 py-4">3 days ago</td>
                                <td className="px-6 py-4 text-right"><span className="text-neutral-500 hover:text-white cursor-pointer">Edit</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
