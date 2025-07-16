import React from 'react';

export default function SuggestCard({ title, description, imageSrc, href, className = "" }) {
    return (
        <div className={`max-w-sm bg-white border border-gray-200 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 ${className}`}>
            <a href={href || "#"} className="block">
                <img 
                    className="rounded-t-lg w-full h-48 object-cover flex-shrink-0" 
                    src={imageSrc || "https://via.placeholder.com/400x200/f5f5f5/666666?text=Image"} 
                    alt={title || "Article image"} 
                />
            </a>
            <div className="p-5">
                <a href={href || "#"} className="block">
                    <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900 hover:text-[#ff0000] transition-colors duration-200">
                        {title || "Judul Artikel"}
                    </h5>
                </a>
                <p className="mb-3 font-normal text-gray-700 line-clamp-3">
                    {description || "Deskripsi singkat tentang artikel atau konten yang akan ditampilkan di dalam card ini."}
                </p>
            </div>
        </div>
    );
}
