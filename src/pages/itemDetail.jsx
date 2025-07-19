import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Link } from 'react-router-dom';
import Breadcrumb from "../components/breadcrumb";

export default function ItemDetail() {
    const { categorySlug, productSlug } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            const { data, error } = await supabase
                .from('view_all_produk')
                .select(`
                    id,
                    slug,
                    judul,
                    deskripsi,
                    harga,
                    stok,
                    merek,
                    dikirim_dari,
                    product_created_at,
                    category_name,
                    category_slug,
                    primary_image
                `)
                .eq('slug', productSlug)
                .single();


            if (error) {
                console.error('Gagal mengambil data produk:', error.message);
                setProduct(null);
            } else {
                setProduct(data);
            }

            setLoading(false);
        };

        fetchProduct();
    }, [productSlug]);

    if (loading) return <div className="p-4">Memuat...</div>;
    if (!product) return <div className="p-4 text-red-500">Produk tidak ditemukan.</div>;

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-8">
            <Breadcrumb
                items={[
                    { name: 'kategori', href: '/kategori' },
                    { name: product.category_name, href: `/kategori/${product.category_slug}` },
                    { name: product.judul }
                ]}
            />


            <div className="mt-8">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
                    <div className="space-y-4">
                        <div className="relative aspect-square overflow-hidden rounded-xl border shadow-lg">
                            <img
                                src={product.primary_image || "https://via.placeholder.com/500x300/cccccc/666666?text=No+Image"}
                                alt={product.judul}
                                className="h-full w-full object-cover transition-transform hover:scale-105"
                            />
                            <div className="absolute top-4 left-4">
                                {product.stok > 0 ? (
                                    <span className="bg-green-600 text-white text-xs px-3 py-1 rounded-full font-medium">
                                        Tersedia
                                    </span>
                                ) : (
                                    <span className="bg-red-600 text-white text-xs px-3 py-1 rounded-full font-medium">
                                        Stok Habis
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-4 gap-3">
                            {product.gallery?.map((img, index) => (
                                <button
                                    key={index}
                                    className="aspect-square overflow-hidden rounded-lg border-2 border-transparent hover:border-[#ff0000] transition-colors"
                                >
                                    <img
                                        src={img}
                                        alt={`Gallery ${index + 1}`}
                                        className="h-full w-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-10">
                        <div className="space-y-4">
                            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                                {product.judul}
                            </h1>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                {product.deskripsi}
                            </p>
                        </div>

                        <div className="bg-gray-50 p-6 rounded-xl">
                            <div className="flex items-baseline gap-4 mb-2">
                                <span className="text-3xl font-bold text-[#ff0000]">
                                    Rp{Number(product.harga).toLocaleString('id-ID')}
                                </span>
                                <span className="text-lg text-gray-600">per unit</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600">

                                <span>Dikirim dari: {product.dikirim_dari || "-"}</span>
                            </div>
                            <div className="flex mt-4">
                                <a
                                    href="https://wa.me/6281252462983?text=Halo, saya ingin bertanya tentang produk ini"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 bg-[#ff0000] hover:bg-red-700 text-white text-center py-3 px-6 rounded-lg transition-colors duration-300 font-medium"
                                >
                                    Minta Penawaran
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mb-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Spesifikasi Produk</h2>
                    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-50">
                                    <th className="text-left py-4 px-6 font-semibold text-gray-900 border-b border-gray-200">Spesifikasi</th>
                                    <th className="text-left py-4 px-6 font-semibold text-gray-900 border-b border-gray-200">Detail</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="hover:bg-gray-50 transition-colors">
                                    <td className="py-4 px-6 border-b border-gray-100 font-medium text-gray-900">Kategori</td>
                                    <td className="py-4 px-6 border-b border-gray-100 text-[#ff0000] font-bold">{product.category_name}</td>
                                </tr>
                                <tr className="hover:bg-gray-50 transition-colors">
                                    <td className="py-4 px-6 border-b border-gray-100 font-medium text-gray-900">Merek</td>
                                    <td className="py-4 px-6 border-b border-gray-100 text-[#ff0000] font-bold">{product.merek || "-"}</td>
                                </tr>
                                <tr className="hover:bg-gray-50 transition-colors">
                                    <td className="py-4 px-6 border-b border-gray-100 font-medium text-gray-900">Stok</td>
                                    <td className="py-4 px-6 border-b border-gray-100 text-[#ff0000] font-bold">{product.stok}</td>
                                </tr>
                                <tr className="hover:bg-gray-50 transition-colors">
                                    <td className="py-4 px-6 border-b border-gray-100 font-medium text-gray-900">Dikirim dari</td>
                                    <td className="py-4 px-6 border-b border-gray-100 text-[#ff0000] font-bold">{product.dikirim_dari || "-"}</td>
                                </tr>
                                <tr className="hover:bg-gray-50 transition-colors">
                                    <td className="py-4 px-6 border-b border-gray-100 font-medium text-gray-900">Tanggal Ditambahkan</td>
                                    <td className="py-4 px-6 border-b border-gray-100 text-[#ff0000] font-bold">
                                        {new Date(product.product_created_at).toLocaleDateString('id-ID')}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
