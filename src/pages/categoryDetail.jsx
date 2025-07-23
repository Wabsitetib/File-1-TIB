import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient'; // Pastikan sudah punya inisialisasi Supabase
import Breadcrumb from "../components/breadcrumb";
import CatalogueVariant from '../components/catalogueVariant';

export default function CategoryDetail() {
    const { categorySlug } = useParams();
    const [categoryProducts, setCategoryProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sectorSlug, setSectorSlug] = useState(null);
    const [sectorName, setSectorName] = useState('Sektor');

    const categoryName = categorySlug
        ? categorySlug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
        : 'Kategori';

    useEffect(() => {
        const fetchCategoryProducts = async () => {
            setLoading(true);
            const { data, error } = await supabase
                .from('view_products_by_category_slug')
                .select('*')
                .eq('category_slug', categorySlug);

            if (error) {
                console.error("Error fetching products:", error);
            } else {
                setCategoryProducts(data);
                if (data && data.length > 0) {
                    // Ambil sector_slug dari produk pertama dan format judul
                    setSectorSlug(data[0].sector_slug || null);
                    setSectorName(
                        data[0].sector_slug
                            ? data[0].sector_slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
                            : 'Sektor'
                    );
                } else {
                    setSectorSlug(null);
                    setSectorName('Sektor');
                }
            }
            setLoading(false);
        };

        if (categorySlug) {
            fetchCategoryProducts();
        }
    }, [categorySlug]);

    // Build breadcrumb items
    const breadcrumbItems = [];
    if (sectorSlug) {
        breadcrumbItems.push({ name: 'Sektor', href: '/sektor' });
        breadcrumbItems.push({ name: sectorName, href: `/sektor/${sectorSlug}` });
    }
    breadcrumbItems.push({ name: 'Kategori', href: '/kategori' });
    breadcrumbItems.push({ name: categoryName, href: `/kategori/${categorySlug}` });

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-8">
            <Breadcrumb
                items={breadcrumbItems}
            />

            <div className="mt-8">
                <h1 className="text-4xl font-bold text-gray-800">{categoryName}</h1>
                {loading ? (
                    <div className="col-span-full flex flex-col items-center justify-center py-8">
                        <span className="inline-block w-10 h-10 mb-3 border-4 border-[#ff0000]/30 border-t-[#ff0000] rounded-full animate-spin"></span>
                        <p className="text-gray-500 text-base font-medium">memuat...</p>
                    </div>
                ) : (
                    <>
                        <p className="text-gray-600 mt-2">Menampilkan {categoryProducts.length} produk dalam kategori {categoryName}</p>

                        {categoryProducts.length > 0 ? (
                            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {categoryProducts.map(product => (
                                    <CatalogueVariant
                                        key={product.product_id}
                                        variant={{
                                            product_id: product.product_id,
                                            product_slug: product.slug,
                                            product_name: product.title,
                                            product_description: product.description,
                                            product_price: product.price,
                                            primary_image: product.primary_image,
                                            product_created_at: product.product_created_at,
                                            category_name: product.category_name,
                                        }}
                                        categorySlug={categorySlug}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="mt-8 text-center py-12">
                                <div className="text-gray-400 text-6xl mb-4">📦</div>
                                <h3 className="text-xl font-medium text-gray-600 mb-2">Belum Ada Produk</h3>
                                <p className="text-gray-500">Produk untuk kategori {categoryName} akan segera tersedia</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
