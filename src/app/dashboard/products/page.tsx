import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { redirect } from 'next/navigation';
import ProductsList from './ProductsList';

export default async function ProductsPage() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) redirect('/login');

    const decoded = verifyToken(token);
    if (!decoded) redirect('/login');

    return (
        <div>
            <ProductsList />
        </div>
    );
}
