'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

interface RedditIntegrationProps {
    productId: string;
    integration: any;
}

export default function RedditIntegration({ productId, integration }: RedditIntegrationProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    // State
    const [config, setConfig] = useState({
        clientId: integration?.credentials?.clientId || '',
        clientSecret: integration?.credentials?.clientSecret || '',
    });
    const [saving, setSaving] = useState(false);
    const [connecting, setConnecting] = useState(false);
    const [isGuideOpen, setIsGuideOpen] = useState(!integration?.credentials?.clientId); // Open guide by default if no config

    const isConfigured = !!integration?.credentials?.clientId;
    const isConnected = !!integration?.accessToken;

    useEffect(() => {
        const success = searchParams.get('success');
        const error = searchParams.get('error');

        if (success) router.replace(`/dashboard/p/${productId}/settings/integrations`);
        if (error) alert(`Integration Error: ${error}`);
    }, [searchParams, productId, router]);

    const handleSaveConfig = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const res = await fetch('/api/integrations/reddit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...config, productId }),
            });
            if (!res.ok) throw new Error('Failed to save config');
            router.refresh();
        } catch (err: any) {
            alert(err.message);
        } finally {
            setSaving(false);
        }
    };

    const handleConnect = async () => {
        setConnecting(true);
        try {
            const res = await fetch(`/api/integrations/reddit?productId=${productId}`);
            const data = await res.json();
            if (data.url) {
                window.location.href = data.url;
            } else {
                throw new Error(data.message || 'Failed to get auth URL');
            }
        } catch (err: any) {
            alert(err.message);
            setConnecting(false);
        }
    };

    const handleDisconnect = async () => {
        if (!confirm('Disconnect Reddit? This will remove access tokens.')) return;
        try {
            await fetch(`/api/integrations/reddit?productId=${productId}`, { method: 'DELETE' });
            router.refresh();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-neutral-800 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#FF4500] rounded-xl flex items-center justify-center text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" /></svg>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white">Reddit Integration</h3>
                        <p className="text-sm text-neutral-400">Connect to Reddit to automate posts and manage community.</p>
                    </div>
                </div>
                <div>
                    {isConnected ? (
                        <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3 py-1.5 rounded-lg border border-emerald-500/20">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-sm font-bold">Connected</span>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2 bg-neutral-800 text-neutral-400 px-3 py-1.5 rounded-lg border border-neutral-700">
                            <span className="w-2 h-2 rounded-full bg-neutral-600" />
                            <span className="text-sm font-bold">Not Connected</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Setup Guide Accordion */}
            <div className="border-b border-neutral-800">
                <button
                    onClick={() => setIsGuideOpen(!isGuideOpen)}
                    className="w-full flex items-center justify-between p-4 bg-neutral-900/30 hover:bg-neutral-800/50 transition-colors"
                >
                    <span className="text-sm font-bold text-violet-400 flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>
                        How to get credentials?
                    </span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`transition-transform duration-200 ${isGuideOpen ? 'rotate-180' : ''}`}
                    >
                        <path d="m6 9 6 6 6-6" />
                    </svg>
                </button>
                {isGuideOpen && (
                    <div className="p-6 bg-neutral-900/20 text-sm text-neutral-400 space-y-3">
                        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3 text-yellow-500 text-xs mb-3">
                            <p className="font-bold mb-1">Important Policy Update (2025)</p>
                            <p>Reddit now requires approval for many API use cases. You may see a "Responsible Builder Policy" notice. If you cannot create an app immediately, you may need to submit a request for access.</p>
                        </div>
                        <ol className="list-decimal list-inside space-y-2">
                            <li>Go to <a href="https://www.reddit.com/prefs/apps" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:underline">Reddit Apps Preferences</a>.</li>
                            <li>
                                Click <strong>"are you a developer? create an app..."</strong> (or "Request API Access").
                                <ul className="list-disc list-inside ml-4 mt-1 space-y-1 text-neutral-500">
                                    <li>If prompted, you may need to agree to the <strong>Responsible Builder Policy</strong>.</li>
                                </ul>
                            </li>
                            <li>Fill in:
                                <ul className="list-disc list-inside ml-4 mt-1 space-y-1 text-neutral-500">
                                    <li><strong>Name:</strong> Your App Name</li>
                                    <li><strong>App type:</strong> Select <strong>web app</strong></li>
                                    <li><strong>Redirect URI:</strong> <code className="bg-neutral-800 px-1 py-0.5 rounded text-fuchsia-300">http://localhost:3000/api/integrations/reddit/callback</code></li>
                                </ul>
                            </li>
                            <li>Click <strong>"create app"</strong>.</li>
                            <li>Copy the ID (under the name) as <strong>Client ID</strong>.</li>
                            <li>Copy the <strong>secret</strong> as <strong>Client Secret</strong>.</li>
                        </ol>
                    </div>
                )}
            </div>

            <div className="p-6 space-y-6">
                {/* Configuration Form */}
                <form onSubmit={handleSaveConfig} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block mb-2">Client ID</label>
                            <input
                                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:border-violet-500 outline-none transition-colors font-mono text-sm"
                                value={config.clientId}
                                onChange={(e) => setConfig({ ...config, clientId: e.target.value })}
                                placeholder="Example: 8S5_w2..."
                                required
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block mb-2">Client Secret</label>
                            <input
                                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:border-violet-500 outline-none transition-colors font-mono text-sm"
                                value={config.clientSecret}
                                onChange={(e) => setConfig({ ...config, clientSecret: e.target.value })}
                                type="password"
                                placeholder="Example: 3s2f34..."
                                required
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="text-xs text-neutral-500">
                            {isConfigured ? 'Configuration saved.' : 'Please configure before connecting.'}
                        </div>
                        <button
                            type="submit"
                            disabled={saving}
                            className="text-sm font-bold text-violet-400 hover:text-white transition-colors disabled:opacity-50"
                        >
                            {saving ? 'Saving...' : 'Save Configuration'}
                        </button>
                    </div>
                </form>

                {/* Connection Action */}
                <div className="border-t border-neutral-800 pt-6">
                    {isConnected ? (
                        <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                {integration.profile?.avatar && (
                                    <img src={integration.profile.avatar} alt="Avatar" className="w-10 h-10 rounded-full border border-neutral-800" />
                                )}
                                <div>
                                    <p className="text-white font-bold">Connected as {integration.profile?.username}</p>
                                    <p className="text-xs text-neutral-500">Token Active</p>
                                </div>
                            </div>
                            <button
                                onClick={handleDisconnect}
                                className="text-sm font-bold text-rose-500 hover:text-white px-4 py-2 rounded-lg hover:bg-rose-500 transition-colors"
                            >
                                Disconnect
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={handleConnect}
                            disabled={!isConfigured || connecting}
                            className="w-full bg-gradient-to-r from-[#FF4500] to-orange-600 text-white font-bold py-3 rounded-xl disabled:opacity-50 disabled:grayscale transition-all hover:scale-[1.02]"
                        >
                            {connecting ? 'Redirecting...' : 'Connect to Reddit'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
