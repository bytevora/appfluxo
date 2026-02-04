'use client';

import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface User {
    role: string;
    userId: string;
    email: string;
}

interface Product {
    _id: string;
    name: string;
    type: string;
}

interface DashboardLayoutClientProps {
    user: User | null;
    products: Product[];
    children: React.ReactNode;
}

export default function DashboardLayoutClient({ user, products, children }: DashboardLayoutClientProps) {
    // Initialize state from localStorage if available, default to false (expanded)
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('sidebarCollapsed');
        if (saved) {
            setIsSidebarCollapsed(JSON.parse(saved));
        }
    }, []);

    const toggleSidebar = () => {
        const newState = !isSidebarCollapsed;
        setIsSidebarCollapsed(newState);
        localStorage.setItem('sidebarCollapsed', JSON.stringify(newState));
    };

    return (
        <div className="flex min-h-screen bg-neutral-950 text-neutral-100 selection:bg-fuchsia-500/30">
            <Sidebar
                user={user}
                isCollapsed={isSidebarCollapsed}
                toggleSidebar={toggleSidebar}
            />

            {/* Main Content Area */}
            <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${isSidebarCollapsed ? 'md:ml-20' : 'md:ml-64'}`}>
                <Header products={products} />

                {/* Content */}
                <main className="flex-1 p-6 md:p-8 overflow-y-auto">
                    {children}
                </main>

                {/* Footer */}
                <footer className="h-14 border-t border-neutral-800 flex items-center justify-center text-xs text-neutral-600">
                    &copy; {new Date().getFullYear()} AppFluxo. All rights reserved.
                </footer>
            </div>
        </div>
    );
}
