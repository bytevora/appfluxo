import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { redirect } from 'next/navigation';
import UsersTable from './UsersTable';

async function getUsers() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) return null;

    const decoded = verifyToken(token);
    if (!decoded || decoded.role !== 'admin') return null;

    await dbConnect();
    const users = await User.find({}, '-password').sort({ createdAt: -1 });

    return JSON.parse(JSON.stringify(users));
}

export default async function UsersPage() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) redirect('/login');

    const decoded = verifyToken(token);
    if (!decoded || decoded.role !== 'admin') {
        redirect('/dashboard');
    }

    const users = await getUsers();

    return (
        <div className="space-y-8">
            <UsersTable initialUsers={users || []} />
        </div>
    );
}
