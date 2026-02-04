'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface Product {
    _id: string;
    name: string;
    description: string;
    type: string;
}

export default function ProductSettingsForm({ product }: { product: Product }) {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: product.name,
        description: product.description || '',
    });
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        setSuccess('');

        try {
            const res = await fetch(`/api/products/${product._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message);

            setSuccess('Product settings updated successfully.');
            router.refresh();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this product? This action cannot be undone.')) return;

        setDeleting(true);
        try {
            const res = await fetch(`/api/products/${product._id}`, {
                method: 'DELETE',
            });

            if (!res.ok) throw new Error('Failed to delete product');

            router.push('/dashboard/products');
            router.refresh();
        } catch (err: any) {
            alert(err.message);
            setDeleting(false);
        }
    };

    return (
        <div className="max-w-2xl">
            <h2 className="text-xl font-bold text-white mb-6">General Settings</h2>

            {error && <div className="bg-rose-500/10 text-rose-400 p-4 rounded-xl mb-6">{error}</div>}
            {success && <div className="bg-emerald-500/10 text-emerald-400 p-4 rounded-xl mb-6">{success}</div>}

            <form onSubmit={handleSave} className="space-y-6 mb-12">
                <div>
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block mb-2">Product Name</label>
                    <input
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:border-violet-500 outline-none transition-colors"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                </div>

                <div>
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block mb-2">Description</label>
                    <textarea
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:border-violet-500 outline-none transition-colors min-h-[120px]"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={saving}
                        className="bg-violet-600 hover:bg-violet-500 text-white px-6 py-2.5 rounded-xl font-bold transition-colors shadow-lg shadow-violet-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>
            </form>

            <div className="border-t border-neutral-800 pt-8">
                <h2 className="text-xl font-bold text-rose-500 mb-2">Danger Zone</h2>
                <p className="text-neutral-400 mb-6 text-sm">Irreversible actions for this product.</p>

                <div className="bg-rose-500/5 border border-rose-500/20 rounded-xl p-6 flex items-center justify-between">
                    <div>
                        <h3 className="font-bold text-white mb-1">Delete Product</h3>
                        <p className="text-sm text-neutral-400">Permanently remove this product and all associated data.</p>
                    </div>
                    <button
                        onClick={handleDelete}
                        disabled={deleting}
                        className="bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white px-4 py-2 rounded-lg font-bold text-sm transition-all border border-rose-500/20 hover:border-rose-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {deleting ? 'Deleting...' : 'Delete Product'}
                    </button>
                </div>
            </div>
        </div>
    );
}
