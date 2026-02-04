import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import DashboardLayoutClient from './DashboardLayoutClient';
import dbConnect from '@/lib/db';
import Product from '@/models/Product';

async function getUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) return null;

    const decoded = verifyToken(token);
    if (!decoded) return null;
    return decoded; // Returns { userId, email, role }
}

async function getProducts(userId: string) {
    try {
        await dbConnect();
        const products = await Product.find({ userId }).select('name type _id').sort({ name: 1 });
        return JSON.parse(JSON.stringify(products));
    } catch {
        return [];
    }
}

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const user = await getUser();
    const products = user ? await getProducts(user.userId) : [];

    return (
        <DashboardLayoutClient user={user} products={products}>
            {children}
        </DashboardLayoutClient>
    );
}
