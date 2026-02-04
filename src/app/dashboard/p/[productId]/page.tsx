import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { redirect } from 'next/navigation';
import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import Link from 'next/link';

async function getProduct(id: string, userId: string) {
    try {
        await dbConnect();
        const product = await Product.findOne({ _id: id, userId });
        if (!product) return null;
        return JSON.parse(JSON.stringify(product));
    } catch {
        return null;
    }
}

interface PageProps {
    params: Promise<{ productId: string }>
}

export default async function ProductDashboardPage({ params }: PageProps) {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) redirect('/login');

    const decoded = verifyToken(token);
    if (!decoded) redirect('/login');

    const { productId } = await params;
    const product = await getProduct(productId, decoded.userId);

    if (!product) {
        return (
            <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
                <h1 className="text-2xl font-bold text-white">Product Not Found</h1>
                <p className="text-neutral-400">The product you are looking for does not exist or you do not have permission to view it.</p>
                <Link href="/dashboard/products" className="px-4 py-2 bg-violet-600 rounded-xl text-white font-bold hover:bg-violet-500 transition-colors">
                    Back to Products
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div>
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${product.type === 'mobile'
                                ? 'bg-cyan-500/10 text-cyan-400'
                                : 'bg-fuchsia-500/10 text-fuchsia-400'
                            }`}>
                            {product.type === 'mobile' ? (
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" /><path d="M7 7h.01" /></svg>
                            )}
                        </div>
                        <h1 className="text-3xl font-bold text-white">{product.name}</h1>
                    </div>

                    <Link
                        href={`/dashboard/p/${product._id}/settings`}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors text-sm font-medium"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>
                        Settings
                    </Link>
                </div>
                <p className="text-neutral-400">{product.description || 'No description provided.'}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Stats Card */}
                <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-6">
                    <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-4">Total Revenue</h3>
                    <div className="flex items-end gap-2">
                        <span className="text-3xl font-bold text-white">${product.revenue?.toLocaleString() || 0}</span>
                        <span className="text-emerald-400 text-sm font-medium mb-1">+12%</span>
                    </div>
                </div>

                <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-6">
                    <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-4">Active Users</h3>
                    <div className="flex items-end gap-2">
                        <span className="text-3xl font-bold text-white">1,234</span>
                        <span className="text-emerald-400 text-sm font-medium mb-1">+5%</span>
                    </div>
                </div>

                <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-6">
                    <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-4">Platform</h3>
                    <div className="flex items-end gap-2">
                        <span className="text-3xl font-bold text-white capitalize">{product.type}</span>
                    </div>
                </div>
            </div>

            <div className="bg-neutral-900/30 border border-neutral-800 rounded-2xl p-10 text-center">
                <p className="text-neutral-500">More charts and analytics coming soon...</p>
            </div>
        </div>
    );
}
