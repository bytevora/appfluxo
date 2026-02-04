import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Integration from '@/models/Integration';
import Product from '@/models/Product';
import { verifyToken } from '@/lib/auth';
import { cookies } from 'next/headers';

const REDDIT_REDIRECT_URI = 'http://localhost:3000/api/integrations/reddit/callback';

async function getUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return null;
    const decoded = verifyToken(token);
    if (!decoded) return null;
    return decoded;
}

// Generate Auth URL
export async function GET(req: Request) {
    try {
        const user = await getUser();
        if (!user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const { searchParams } = new URL(req.url);
        const productId = searchParams.get('productId');

        if (!productId) {
            return NextResponse.json({ message: 'ProductId is required' }, { status: 400 });
        }

        await dbConnect();

        // Find configuration for this specific product
        const integration = await Integration.findOne({
            userId: user.userId,
            provider: 'reddit',
            productId: productId
        });

        if (!integration || !integration.credentials?.clientId) {
            return NextResponse.json({ message: 'Reddit credentials not configured for this product' }, { status: 404 });
        }

        const state = Buffer.from(JSON.stringify({
            userId: user.userId,
            productId: productId
        })).toString('base64');

        const scope = 'identity read mysubreddits';
        const url = `https://www.reddit.com/api/v1/authorize?client_id=${integration.credentials.clientId}&response_type=code&state=${state}&redirect_uri=${REDDIT_REDIRECT_URI}&duration=permanent&scope=${scope}`;

        return NextResponse.json({ url });
    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}

// Save Configuration
export async function POST(req: Request) {
    try {
        const user = await getUser();
        if (!user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const body = await req.json();
        const { clientId, clientSecret, productId } = body;

        if (!productId || !clientId || !clientSecret) {
            return NextResponse.json({ message: 'All fields are required' }, { status: 400 });
        }

        await dbConnect();

        // Verify Product ownership
        const product = await Product.findOne({ _id: productId, userId: user.userId });
        if (!product) {
            return NextResponse.json({ message: 'Product not found' }, { status: 404 });
        }

        const integration = await Integration.findOneAndUpdate(
            { userId: user.userId, provider: 'reddit', productId },
            {
                userId: user.userId,
                provider: 'reddit',
                productId,
                credentials: { clientId, clientSecret }
            },
            { upsert: true, new: true }
        );

        return NextResponse.json({ message: 'Configuration saved', integration });
    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}

// Delete Integration (Disconnect)
export async function DELETE(req: Request) {
    try {
        const user = await getUser();
        if (!user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const { searchParams } = new URL(req.url);
        const productId = searchParams.get('productId');

        if (!productId) return NextResponse.json({ message: 'ProductId is required' }, { status: 400 });

        await dbConnect();
        await Integration.findOneAndDelete({ userId: user.userId, provider: 'reddit', productId });

        return NextResponse.json({ message: 'Disconnected successfully' });
    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
