import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { redirect } from 'next/navigation';
import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import Link from 'next/link';
import SettingsSidebar from './SettingsSidebar';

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

interface LayoutProps {
    children: React.ReactNode;
    params: Promise<{ productId: string }>;
}

export default async function SettingsLayout({ children, params }: LayoutProps) {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) redirect('/login');

    const decoded = verifyToken(token);
    if (!decoded) redirect('/login');

    const { productId } = await params;
    const product = await getProduct(productId, decoded.userId);

    if (!product) redirect('/dashboard/products');

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4 border-b border-neutral-800 pb-6">
                <Link
                    href={`/dashboard/p/${productId}`}
                    className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold text-white">Settings</h1>
                    <p className="text-neutral-400">Manage settings for <span className="text-white font-medium">{product.name}</span></p>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                <SettingsSidebar productId={productId} />
                <div className="flex-1">
                    {children}
                </div>
            </div>
        </div>
    );
}
