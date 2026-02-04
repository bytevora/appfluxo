import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { redirect } from 'next/navigation';
import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import ProductSettingsForm from '../ProductSettingsForm';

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

export default async function GeneralSettingsPage({ params }: PageProps) {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) redirect('/login');

    const decoded = verifyToken(token);
    if (!decoded) redirect('/login');

    const { productId } = await params;
    const product = await getProduct(productId, decoded.userId);

    if (!product) redirect('/dashboard/products');

    return <ProductSettingsForm product={product} />;
}
