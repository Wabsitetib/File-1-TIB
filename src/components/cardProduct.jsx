import React from 'react';

export default function CardProduct({
    title,
    imageSrc,
    price,
    location = 'Semua Cabang',
    href = '#',
    label = 'Diskon'
}) {
    return (
        <div className="w-full max-w-3xs bg-white border border-gray-200 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 m-4 ">
            {label && (
                <span className="bg-[#ff0000] text-white text-xs font-bold uppercase m-4 px-2 rounded-full">
                    {label}
                </span>
            )}
            <a href={href} className="block p-2">
                <img
                    className="rounded-lg object-contain mt-1"
                    src={imageSrc}
                    alt={title}
                />
            </a>
            <div className="px-5 pb-5">
                <a href={href} className="block">
                    <h5 className="text-lg font-semibold tracking-tight text-gray-900 hover:text-[#ff0000] transition-colors duration-200">
                        {title}
                    </h5>
                        <span className="text-sm text-gray-500">{location}</span>
                    <div className="flex gap-2">
                        <span className="text-xl font-bold text-gray-600 line-through decoration-red-500 decoration-2">
                            Rp {price.toLocaleString('id-ID')*150/100} 
                        </span>
                        <span className="text-xl font-bold text-gray-900">
                            Rp {price.toLocaleString('id-ID')} 
                        </span>
                    </div>
                </a>
            </div>
        </div>
    );
}
