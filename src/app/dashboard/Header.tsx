'use client';

import LogoutButton from '@/components/LogoutButton';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

interface Product {
    _id: string;
    name: string;
    type: string;
}

export default function Header({ products = [] }: { products?: Product[] }) {
    const pathname = usePathname();
    const router = useRouter();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Check if we are in a product context
    const productMatch = pathname.match(/\/dashboard\/p\/([^\/]+)/);
    const currentProductId = productMatch ? productMatch[1] : null;
    const currentProduct = products.find(p => p._id === currentProductId);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const getBreadcrumb = () => {
        if (currentProduct) {
            return (
                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center gap-2 text-white font-medium hover:bg-neutral-800 px-3 py-1.5 rounded-lg transition-colors"
                    >
                        <span className={`w-2 h-2 rounded-full ${currentProduct.type === 'mobile' ? 'bg-cyan-500' : 'bg-fuchsia-500'}`}></span>
                        {currentProduct.name}
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}><path d="m6 9 6 6 6-6" /></svg>
                    </button>

                    {isDropdownOpen && (
                        <div className="absolute top-full left-0 mt-2 w-64 bg-neutral-900 border border-neutral-800 rounded-xl shadow-2xl overflow-hidden z-50">
                            <div className="p-2 border-b border-neutral-800">
                                <p className="text-xs font-semibold text-neutral-500 uppercase px-2 py-1">Switch Product</p>
                            </div>
                            <div className="max-h-64 overflow-y-auto p-1">
                                {products.map(product => (
                                    <button
                                        key={product._id}
                                        onClick={() => {
                                            router.push(`/dashboard/p/${product._id}`);
                                            setIsDropdownOpen(false);
                                        }}
                                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${product._id === currentProductId
                                                ? 'bg-violet-500/10 text-violet-200'
                                                : 'text-neutral-300 hover:bg-neutral-800'
                                            }`}
                                    >
                                        <div className={`w-6 h-6 rounded flex items-center justify-center ${product.type === 'mobile' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-fuchsia-500/20 text-fuchsia-400'}`}>
                                            {product.type === 'mobile'
                                                ? <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></svg>
                                                : <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" /><path d="M7 7h.01" /></svg>
                                            }
                                        </div>
                                        <span className="truncate">{product.name}</span>
                                        {product._id === currentProductId && (
                                            <svg className="ml-auto w-4 h-4 text-violet-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                        )}
                                    </button>
                                ))}
                            </div>
                            <div className="p-2 border-t border-neutral-800 bg-neutral-900/50">
                                <Link href="/dashboard/products" className="flex items-center gap-2 px-3 py-2 text-sm text-neutral-400 hover:text-white transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" /><rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /></svg>
                                    View All Products
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            );
        }

        switch (pathname) {
            case '/dashboard':
                return 'Overview';
            case '/dashboard/users':
                return 'Users';
            case '/dashboard/products':
                return 'Products';
            case '/dashboard/integrations':
                return 'Integrations';
            default:
                const parts = pathname.split('/').filter(Boolean);
                if (parts.length > 1) {
                    return parts[parts.length - 1].charAt(0).toUpperCase() + parts[parts.length - 1].slice(1);
                }
                return 'Overview';
        }
    };

    return (
        <header className="h-16 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-6">
            <div className="flex items-center gap-4">
                {/* Mobile Menu Button Placeholder */}
                <button className="md:hidden text-neutral-400 hover:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
                </button>
                <div className="flex items-center gap-2 text-sm text-neutral-500">
                    <span className="text-neutral-300">Dashboard</span>
                    <span>/</span>
                    <div className={`text-white font-medium capitalize ${!currentProduct ? '' : ''}`}>
                        {getBreadcrumb()}
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="w-8 h-8 rounded-full bg-neutral-900 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>
                </button>
                <div className="h-6 w-px bg-neutral-800" />
                <LogoutButton />
            </div>
        </header>
    );
}
