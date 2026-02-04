import { redirect } from 'next/navigation';

interface PageProps {
    params: Promise<{ productId: string }>
}

export default async function SettingsPage({ params }: PageProps) {
    const { productId } = await params;
    redirect(`/dashboard/p/${productId}/settings/general`);
}
