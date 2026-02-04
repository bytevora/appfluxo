'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SettingsSidebar({ productId }: { productId: string }) {
    const pathname = usePathname();

    const isActive = (path: string) => pathname.includes(path);

    const links = [
        { name: 'General', href: `/dashboard/p/${productId}/settings/general`, id: 'general' },
        { name: 'Integrations', href: `/dashboard/p/${productId}/settings/integrations`, id: 'integrations' },
    ];

    return (
        <aside className="w-full md:w-64 flex flex-col gap-2">
            {links.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${isActive(link.href)
                            ? 'bg-violet-500/10 text-violet-200 border border-violet-500/20'
                            : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                        }`}
                >
                    {link.name}
                </Link>
            ))}
        </aside>
    );
}
