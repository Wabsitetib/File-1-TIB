import React from 'react';

export default function MostBuyCard({ title, description, imageSrc, href, price, className = "" }) {
    return (
        <a 
            href={href || "#"} 
            className={`flex flex-col md:flex-row w-full bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden hover:bg-gray-50 hover:border-[#ff0000]/30 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 group ${className} h-full`}
        >
            {/* Gambar Produk */}
            <div className="w-full md:w-48 h-48 md:h-auto flex-shrink-0 bg-gray-100">
                <img 
                    className="w-full h-full object-cover" 
                    src={imageSrc || "https://via.placeholder.com/192x192/f5f5f5/666666?text=Product"} 
                    alt={title || "Product image"}
                />
            </div>

            {/* Konten */}
            <div className="flex flex-col justify-between p-4 flex-grow">
                <div className="flex flex-col gap-2">
                    <h5 className="text-lg font-bold tracking-tight text-gray-900 group-hover:text-[#ff0000] transition-colors duration-200">
                        {title || "Nama Produk"}
                    </h5>
                    <p className="text-sm text-gray-700 line-clamp-2">
                        {description || "Deskripsi singkat tentang produk ini untuk memberikan gambaran umum."}
                    </p>
                </div>

                {/* Harga & Badge */}
                <div className="mt-4">
                    <span className="text-xs text-gray-500">Harga Mulai</span>
                    {price && (
                        <div className="flex items-center justify-between gap-2 mt-1">
                            <span className="text-md font-bold text-[#ff0000]">Rp {price}</span>
                            <span className="text-xs text-gray-500 bg-[#ff0000]/10 px-2 py-1 rounded-full">Terlaris</span>
                        </div>
                    )}
                </div>
            </div>
        </a>
    );
}