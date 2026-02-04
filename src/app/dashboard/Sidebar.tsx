'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
    user: { role: string } | null;
    isCollapsed: boolean;
    toggleSidebar: () => void;
}

export default function Sidebar({ user, isCollapsed, toggleSidebar }: SidebarProps) {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <aside className={`${isCollapsed ? 'w-20' : 'w-64'} border-r border-neutral-800 bg-neutral-900/50 backdrop-blur-xl hidden md:flex flex-col fixed inset-y-0 z-50 transition-all duration-300`}>
            <div className={`h-16 flex items-center border-b border-neutral-800/50 ${isCollapsed ? 'justify-center p-0' : 'px-6 justify-between'}`}>
                <Link href="/dashboard" className="flex items-center gap-3 group">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center font-bold text-white shadow-lg shadow-violet-500/20 transition-transform group-hover:scale-110">
                        A
                    </div>
                    {!isCollapsed && (
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-200 to-fuchsia-200 whitespace-nowrap overflow-hidden">
                            AppFluxo
                        </span>
                    )}
                </Link>
            </div>

            <nav className="flex-1 p-3 space-y-2 overflow-y-auto">
                <Link
                    href="/dashboard"
                    title={isCollapsed ? "Overview" : ""}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${isActive('/dashboard')
                        ? 'bg-violet-500/10 text-violet-200 border border-violet-500/20'
                        : 'text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800/50'
                        } ${isCollapsed ? 'justify-center' : ''}`}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" /></svg>
                    {!isCollapsed && <span className="font-medium">Overview</span>}
                </Link>

                {user?.role === 'admin' && (
                    <Link
                        href="/dashboard/users"
                        title={isCollapsed ? "Users" : ""}
                        className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${isActive('/dashboard/users')
                            ? 'bg-violet-500/10 text-violet-200 border border-violet-500/20'
                            : 'text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800/50'
                            } ${isCollapsed ? 'justify-center' : ''}`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                        {!isCollapsed && <span className="font-medium">Users</span>}
                    </Link>
                )}

                {/* Global Integrations Link Removed */}

                <Link
                    href="/dashboard/products"
                    title={isCollapsed ? "Products" : ""}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${isActive('/dashboard/products')
                        ? 'bg-violet-500/10 text-violet-200 border border-violet-500/20'
                        : 'text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800/50'
                        } ${isCollapsed ? 'justify-center' : ''}`}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4.27 9 5.15" /><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22v-10" /></svg>
                    {!isCollapsed && <span className="font-medium">Products</span>}
                </Link>

                <Link
                    href="#"
                    title={isCollapsed ? "Settings" : ""}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800/50 transition-all ${isCollapsed ? 'justify-center' : ''}`}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>
                    {!isCollapsed && <span className="font-medium">Settings</span>}
                </Link>
            </nav>

            {/* Collapse Toggle */}
            <div className={`p-3 border-t border-neutral-800/50 flex ${isCollapsed ? 'justify-center' : 'justify-end'}`}>
                <button
                    onClick={toggleSidebar}
                    title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
                    className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors w-full flex items-center justify-center"
                >
                    {isCollapsed ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m13 17 5-5-5-5" /><path d="m6 17 5-5-5-5" /></svg>
                    ) : (
                        <div className="flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m11 17-5-5 5-5" /><path d="m18 17-5-5 5-5" /></svg>
                            <span className="text-sm font-medium">Collapse</span>
                        </div>
                    )}
                </button>
            </div>

            <div className={`p-4 border-t border-neutral-800/50 ${isCollapsed ? 'hidden' : 'block'}`}>
                <div className="p-4 rounded-2xl bg-gradient-to-br from-violet-900/20 to-fuchsia-900/20 border border-violet-500/10">
                    <p className="text-xs font-semibold text-violet-300 mb-1">
                        {user?.role === 'admin' ? 'Admin Access' : 'Pro Plan'}
                    </p>
                    <p className="text-[10px] text-neutral-400 mb-3">
                        {user?.role === 'admin' ? 'You have full control.' : 'Your team has unlimited access.'}
                    </p>
                    <div className="h-1 w-full bg-neutral-800 rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-gradient-to-r from-violet-500 to-fuchsia-500" />
                    </div>
                </div>
            </div>
        </aside>
    );
}
