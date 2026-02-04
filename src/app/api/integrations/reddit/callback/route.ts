import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Integration from '@/models/Integration';
import { verifyToken } from '@/lib/auth';
import { cookies } from 'next/headers';

const REDDIT_REDIRECT_URI = 'http://localhost:3000/api/integrations/reddit/callback';

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const code = searchParams.get('code');
        const error = searchParams.get('error');
        const stateParam = searchParams.get('state');

        // Parse State to retrieve Product Context
        let state: { userId: string, productId: string } | null = null;
        if (stateParam) {
            try {
                state = JSON.parse(Buffer.from(stateParam, 'base64').toString('ascii'));
            } catch (e) {
                console.error('Failed to parse state', e);
            }
        }

        const productId = state?.productId;
        const redirectBase = productId
            ? `/dashboard/p/${productId}/settings/integrations`
            : '/dashboard/integrations'; // Fallback if something goes wrong

        if (error) {
            return NextResponse.redirect(new URL(`${redirectBase}?error=${error}`, req.url));
        }

        if (!code) {
            return NextResponse.redirect(new URL(`${redirectBase}?error=no_code`, req.url));
        }

        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        if (!token) return NextResponse.redirect(new URL('/login', req.url));

        const decoded = verifyToken(token);
        if (!decoded || !productId) return NextResponse.redirect(new URL('/login', req.url));

        await dbConnect();
        const integration = await Integration.findOne({
            userId: decoded.userId,
            provider: 'reddit',
            productId: productId
        });

        if (!integration || !integration.credentials?.clientId || !integration.credentials?.clientSecret) {
            return NextResponse.redirect(new URL(`${redirectBase}?error=no_config`, req.url));
        }

        const { clientId, clientSecret } = integration.credentials;

        // Exchange code for token
        const tokenRes = await fetch('https://www.reddit.com/api/v1/access_token', {
            method: 'POST',
            headers: {
                'Authorization': `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
                grant_type: 'authorization_code',
                code,
                redirect_uri: REDDIT_REDIRECT_URI,
            }),
        });

        const tokenData = await tokenRes.json();
        if (tokenData.error) {
            console.error('Reddit Token Error:', tokenData);
            return NextResponse.redirect(new URL(`${redirectBase}?error=token_failed`, req.url));
        }

        // Get User Profile
        const profileRes = await fetch('https://oauth.reddit.com/api/v1/me', {
            headers: {
                'Authorization': `bearer ${tokenData.access_token}`,
                'User-Agent': 'AppFluxo/1.0.0',
            }
        });

        const profileData = await profileRes.json();

        // Save Integration
        integration.accessToken = tokenData.access_token;
        integration.refreshToken = tokenData.refresh_token || integration.refreshToken;
        integration.expiresAt = new Date(Date.now() + tokenData.expires_in * 1000);
        integration.profile = {
            username: profileData.name,
            avatar: profileData.icon_img?.split('?')[0],
            id: profileData.id
        };
        await integration.save();

        return NextResponse.redirect(new URL(`${redirectBase}?success=true`, req.url));
    } catch (error: any) {
        console.error('Callback Error:', error);
        return NextResponse.redirect(new URL(`/dashboard?error=server_error`, req.url));
    }
}
