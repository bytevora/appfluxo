import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import { verifyToken } from '@/lib/auth';
import { cookies } from 'next/headers';

async function getUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return null;
    const decoded = verifyToken(token);
    if (!decoded) return null;
    return decoded;
}

interface Context {
    params: Promise<{ id: string }>
}

export async function PUT(req: Request, { params }: Context) {
    try {
        const user = await getUser();
        if (!user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const { id } = await params;
        await dbConnect();

        // Ensure product belongs to user
        const product = await Product.findOne({ _id: id, userId: user.userId });
        if (!product) {
            return NextResponse.json({ message: 'Product not found' }, { status: 404 });
        }

        const body = await req.json();
        const { name, description, type, status } = body;

        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            { name, description, type, status },
            { new: true, runValidators: true }
        );

        return NextResponse.json(updatedProduct);
    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: Context) {
    try {
        const user = await getUser();
        if (!user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const { id } = await params;
        await dbConnect();

        const deletedProduct = await Product.findOneAndDelete({ _id: id, userId: user.userId });

        if (!deletedProduct) {
            return NextResponse.json({ message: 'Product not found or unauthorized' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Product deleted successfully' });
    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
