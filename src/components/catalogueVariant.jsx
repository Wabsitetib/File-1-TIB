import { Link } from 'react-router-dom';

export default function CatalogueVariant({ variant, categorySlug }) {
    // Generate product slug from title
    const productSlug = variant?.title 
        ? variant.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
        : 'produk';

    // Construct the detail page URL
    const detailUrl = `/kategori/${categorySlug}/${productSlug}`;

    return (
        <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow duration-300 group">
            <div className="relative overflow-hidden rounded-md mb-4">
                <img 
                    src={variant?.imageSrc || "https://via.placeholder.com/300x200/cccccc/666666?text=Product"} 
                    alt={variant?.title || "Product Image"} 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" 
                />
                {variant?.isNew && (
                    <span className="absolute top-2 left-2 bg-[#ff0000] text-white text-xs px-2 py-1 rounded-full">
                        Baru
                    </span>
                )}
            </div>
            
            <h2 className="text-xl font-semibold text-gray-800 group-hover:text-[#ff0000] transition-colors duration-300 mb-2">
                {variant?.title || "Nama Produk"}
            </h2>
            
            <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                {variant?.description || "Deskripsi produk akan ditampilkan di sini"}
            </p>
            
            {variant?.price && (
                <p className="text-lg font-bold text-[#ff0000] mb-3">
                    {variant.price}
                </p>
            )}
            
            <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-500">
                    {variant?.category || "Kategori"}
                </span>
            </div>
            
            {/* Link button to ItemDetail */}
            <Link 
                to={detailUrl}
                className="w-full bg-[#ff0000] hover:bg-red-700 text-white text-center py-2 px-4 rounded-lg transition-colors duration-300 font-medium inline-block"
            >
                Lihat Detail
            </Link>
        </div>
    );
}