import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function LastVisitedSection() {
    const [products, setProducts] = useState([]);

    // Refresh on mount and when window regains focus
    const refreshProducts = () => {
        try {
            const data = JSON.parse(localStorage.getItem('lastVisitedProducts') || '[]');
            setProducts(Array.isArray(data) ? data : []);
        } catch {
            setProducts([]);
        }
    };

    useEffect(() => {
        refreshProducts();
        window.addEventListener('focus', refreshProducts);
        return () => window.removeEventListener('focus', refreshProducts);
    }, []);

    if (!products.length) return null;

    return (
        <section className="w-full max-w-7xl mx-auto my-8">
                <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">Terakhir Dilihat</h2>            
                {products.length > 5 ? (
                    <div className="flex gap-4 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent py-2">
                        {products.map((item) => (
                            <Link
                                key={item.slug}
                                to={`/kategori/${item.category_slug || ''}/${item.slug}`}
                                className="bg-white rounded-lg shadow hover:shadow-lg border border-gray-100 overflow-hidden flex flex-col h-64 min-h-64 max-h-64 min-w-[200px] max-w-[220px] w-[220px]"
                            >
                                <div className="w-full h-32 min-h-32 max-h-32 flex items-center justify-center bg-gray-100 overflow-hidden">
                                    <img
                                        src={item.image || 'https://via.placeholder.com/300x200/cccccc/666666?text=No+Image'}
                                        alt={item.judul}
                                        className="object-cover w-full h-full"
                                        style={{ minHeight: '8rem', maxHeight: '8rem' }}
                                    />
                                </div>
                                <div className="flex-1 flex flex-col justify-end px-3 pb-3 min-h-32 max-h-32">
                                    <div className="text-sm font-bold text-gray-900 truncate mb-1">{item.judul}</div>
                                    <div className="text-xs text-gray-500 mb-1">{item.category_name}</div>
                                    <div className="text-[#ff0000] font-bold text-sm">Rp{Number(item.harga || 0).toLocaleString('id-ID')}</div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-4">
                        {products.map((item) => (
                            <Link
                                key={item.slug}
                                to={`/kategori/${item.category_slug || ''}/${item.slug}`}
                                className="bg-white rounded-lg shadow hover:shadow-lg border border-gray-100 overflow-hidden flex flex-col h-64 min-h-64 max-h-64"
                            >
                                <div className="w-full h-32 min-h-32 max-h-32 flex items-center justify-center bg-gray-100 overflow-hidden">
                                    <img
                                        src={item.image || 'https://via.placeholder.com/300x200/cccccc/666666?text=No+Image'}
                                        alt={item.judul}
                                        className="object-cover w-full h-full"
                                        style={{ minHeight: '8rem', maxHeight: '8rem' }}
                                    />
                                </div>
                                <div className="flex-1 flex flex-col justify-end px-3 pb-3 min-h-32 max-h-32">
                                    <div className="text-sm font-bold text-gray-900 truncate mb-1">{item.judul}</div>
                                    <div className="text-xs text-gray-500 mb-1">{item.category_name}</div>
                                    <div className="text-[#ff0000] font-bold text-sm">Rp{Number(item.harga || 0).toLocaleString('id-ID')}</div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
        </section>
    );
}
