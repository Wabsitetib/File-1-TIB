import { Link } from 'react-router-dom';

export default function CatalogueVariant({ variant, categorySlug }) {
    const detailUrl = `/kategori/${categorySlug}/${variant.product_slug}`;

    return (
        <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow duration-300 group flex flex-col h-full">
            <div className="relative overflow-hidden rounded-md mb-4">
                <img 
                    src={variant.primary_image || "https://via.placeholder.com/300x200/cccccc/666666?text=Product"} 
                    alt={variant.product_name || "Product Image"} 
                    className="w-full h-66 object-cover group-hover:scale-105 transition-transform duration-300" 
                />
                {variant.product_created_at && isBaru(variant.product_created_at) && (
                    <span className="absolute top-2 left-2 bg-[#ff0000] text-white text-xs px-2 py-1 rounded-full">
                        Baru
                    </span>
                )}
            </div>
            <h2 className="text-xl font-semibold text-gray-800 group-hover:text-[#ff0000] transition-colors duration-300 mb-2">
                {variant.product_name || "Nama Produk"}
            </h2>
            <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                {variant.product_description || "Deskripsi produk akan ditampilkan di sini"}
            </p>
            {/* Bagian bawah card selalu di bawah */}
            <div className="mt-auto flex flex-col gap-2">
                {variant.product_price && (
                    <p className="text-lg font-bold text-[#ff0000]">
                        Rp{Number(variant.product_price).toLocaleString("id-ID")}
                    </p>
                )}
                <span className="text-sm text-gray-500">
                    {variant.category_name || "Kategori"}
                </span>
                <Link 
                    to={detailUrl}
                    className="w-full bg-[#ff0000] hover:bg-red-700 text-white text-center py-2 px-4 rounded-lg transition-colors duration-300 font-medium inline-block "
                >
                    Lihat Detail
                </Link>
            </div>
        </div>
    );
}

// Helper untuk menandai "baru"
function isBaru(createdAt) {
    const created = new Date(createdAt);
    const now = new Date();
    const selisihHari = (now - created) / (1000 * 60 * 60 * 24);
    return selisihHari <= 7;
}
