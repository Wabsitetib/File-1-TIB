import React from 'react';

export default function MostBuyCard({ title, description, imageSrc, href, price, className = "" }) {
    return (
        <a 
            href={href || "#"} 
            className={`flex flex-col items-center bg-white border border-gray-200 rounded-lg shadow-lg md:flex-row md:max-w-xl hover:bg-gray-50 hover:border-[#ff0000]/30 hover:scale-105 hover:-translate-y-1 transition-all duration-300 group ${className}`}
        >
            <img 
                className="object-cover w-full rounded-t-lg h-48 md:h-32 md:w-48 md:rounded-none md:rounded-l-lg flex-shrink-0" 
                src={imageSrc || "https://via.placeholder.com/192x192/f5f5f5/666666?text=Product"} 
                alt={title || "Product image"}
            />
            <div className="flex flex-col justify-between p-4 leading-normal flex-1">
                <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900 group-hover:text-[#ff0000] transition-colors duration-200">
                    {title || "Nama Produk"}
                </h5>
                <p className="mb-3 font-normal text-gray-700 text-sm line-clamp-2">
                    {description || "Deskripsi produk yang singkat dan informatif untuk memberikan gambaran tentang produk."}
                </p>
                <span className="text-xs text-gray-500">Harga Mulai</span>
                {price && (
                    <div className="flex items-center justify-between gap-2">
                        <span className="text-md font-bold text-[#ff0000]">{price}</span>
                        <span className="text-xs text-gray-500 bg-[#ff0000]/10 px-2 py-1 rounded-full ">Terlaris</span>
                    </div>
                )}
            </div>
        </a>
    );
}
