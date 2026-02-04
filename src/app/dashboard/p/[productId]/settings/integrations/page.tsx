import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { redirect } from 'next/navigation';
import dbConnect from '@/lib/db';
import Integration from '@/models/Integration';
import RedditIntegration from './RedditIntegration';

async function getIntegration(userId: string, productId: string) {
    try {
        await dbConnect();
        const integration = await Integration.findOne({ userId, productId, provider: 'reddit' });
        return JSON.parse(JSON.stringify(integration || {}));
    } catch {
        return {};
    }
}

interface PageProps {
    params: Promise<{ productId: string }>
}

export default async function IntegrationsSettingsPage({ params }: PageProps) {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) redirect('/login');
    const decoded = verifyToken(token);
    if (!decoded) redirect('/login');

    const { productId } = await params;
    const integration = await getIntegration(decoded.userId, productId);

    return (
        <div className="max-w-3xl space-y-8">
            <div>
                <h2 className="text-xl font-bold text-white mb-2">Integrations</h2>
                <p className="text-neutral-400">Connect third-party services to this product.</p>
            </div>

            <RedditIntegration productId={productId} integration={integration} />
        </div>
    );
}
