'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface ProductType {
    _id: string;
    name: string;
    description: string;
    type: 'mobile' | 'saas';
    status: string;
    createdAt: string;
}

export default function ProductsList() {
    const router = useRouter();
    const [products, setProducts] = useState<ProductType[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<ProductType | null>(null);
    const [formData, setFormData] = useState({ name: '', description: '', type: 'mobile' });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await fetch('/api/products');
            if (res.ok) {
                const data = await res.json();
                setProducts(data);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({ name: '', description: '', type: 'mobile' });
        setEditingProduct(null);
        setError('');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            const url = editingProduct ? `/api/products/${editingProduct._id}` : '/api/products';
            const method = editingProduct ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message);

            await fetchProducts();
            setIsModalOpen(false);
            resetForm();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;
        try {
            const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
            if (res.ok) {
                await fetchProducts();
            }
        } catch (err) {
            alert('Failed to delete product');
        }
    };

    const openEdit = (product: ProductType) => {
        setEditingProduct(product);
        setFormData({
            name: product.name,
            description: product.description || '',
            type: product.type
        });
        setIsModalOpen(true);
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">My Products</h1>
                    <p className="text-neutral-400">Manage your mobile apps and SaaS platforms.</p>
                </div>
                <button
                    onClick={() => { resetForm(); setIsModalOpen(true); }}
                    className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-xl text-sm font-bold transition-colors shadow-lg shadow-violet-500/25 flex items-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                    New Product
                </button>
            </div>

            {loading ? (
                <div className="text-neutral-500 text-sm">Loading products...</div>
            ) : products.length === 0 ? (
                <div className="text-center py-20 bg-neutral-900/30 rounded-3xl border border-neutral-800 border-dashed">
                    <div className="mx-auto w-16 h-16 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-500 mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4.27 9 5.15" /><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22v-10" /></svg>
                    </div>
                    <h3 className="text-white font-bold text-lg mb-1">No products yet</h3>
                    <p className="text-neutral-400 text-sm max-w-xs mx-auto">Get started by adding your first mobile app or SaaS product.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product) => (
                        <div key={product._id} className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-6 hover:border-violet-500/20 transition-all group relative">
                            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => openEdit(product)} className="p-2 bg-neutral-800 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-700">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>
                                </button>
                                <button onClick={() => handleDelete(product._id)} className="p-2 bg-neutral-800 rounded-lg text-neutral-400 hover:text-rose-500 hover:bg-rose-500/10">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                                </button>
                            </div>

                            <div
                                onClick={() => router.push(`/dashboard/p/${product._id}`)}
                                className="cursor-pointer"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${product.type === 'mobile'
                                        ? 'bg-cyan-500/10 text-cyan-400'
                                        : 'bg-fuchsia-500/10 text-fuchsia-400'
                                        }`}>
                                        {product.type === 'mobile' ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></svg>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" /><path d="M7 7h.01" /></svg>
                                        )}
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
                                <p className="text-neutral-400 text-sm mb-4 line-clamp-2 min-h-[40px]">
                                    {product.description || 'No description provided.'}
                                </p>

                                <div className="flex items-center gap-2">
                                    <span className={`px-2 py-1 rounded-md text-xs font-medium border ${product.type === 'mobile'
                                        ? 'border-cyan-500/20 text-cyan-400 bg-cyan-500/5'
                                        : 'border-fuchsia-500/20 text-fuchsia-400 bg-fuchsia-500/5'
                                        }`}>
                                        {product.type === 'mobile' ? 'Mobile App' : 'SaaS'}
                                    </span>
                                    <span className="px-2 py-1 rounded-md text-xs font-medium border border-neutral-800 text-neutral-400 bg-neutral-900">
                                        {product.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-neutral-900 border border-neutral-800 rounded-3xl w-full max-w-md p-6 shadow-2xl relative">
                        <h2 className="text-2xl font-bold text-white mb-6">
                            {editingProduct ? 'Edit Product' : 'New Product'}
                        </h2>
                        {error && <p className="text-rose-400 text-sm mb-4 bg-rose-500/10 p-3 rounded-xl">{error}</p>}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block mb-1">Product Type</label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, type: 'mobile' })}
                                        className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all ${formData.type === 'mobile'
                                            ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400'
                                            : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                                            }`}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></svg>
                                        <span className="font-bold text-xs">Mobile App</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, type: 'saas' })}
                                        className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all ${formData.type === 'saas'
                                            ? 'bg-fuchsia-500/10 border-fuchsia-500 text-fuchsia-400'
                                            : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                                            }`}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" /><path d="M7 7h.01" /></svg>
                                        <span className="font-bold text-xs">SaaS Platform</span>
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block mb-1">Product Name</label>
                                <input
                                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:border-violet-500 outline-none"
                                    required
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="e.g. My Awesome App"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block mb-1">Description</label>
                                <textarea
                                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:border-violet-500 outline-none min-h-[100px]"
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Briefly describe your product..."
                                />
                            </div>

                            <div className="flex justify-end gap-3 mt-6">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-xl text-neutral-400 hover:text-white transition-colors font-medium">Cancel</button>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="px-6 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold transition-colors shadow-lg shadow-violet-500/20"
                                >
                                    {submitting ? 'Saving...' : 'Save Product'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
