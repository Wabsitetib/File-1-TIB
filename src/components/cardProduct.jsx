import React from 'react';

export default function CardProduct() {
    return (
        <div className="w-full max-w-sm bg-white border border-gray-200 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 m-4">
            <span className="bg-[#ff0000] text-white text-xs font-bold uppercase m-4 px-2 rounded-full">Diskon</span>
            <a href="#" className="block">
                <img className="p-8 rounded-t-lg w-full h-48 object-contain" src="https://www.turenindahbangunan.com/wp-content/uploads/1970/01/bata-merah.jpeg" alt="product image" />
            </a>
            <div className="px-5 pb-5">
                <a href="#" className="block">
                    <h5 className="text-lg font-semibold tracking-tight text-gray-900 hover:text-[#ff0000] transition-colors duration-200">Material Bangunan Berkualitas Tinggi</h5>
                    <div className='flex flex-col gap-2 mt-2'>
                        <span className="text-sm text-gray-500">Semua Cabang</span>
                    <span className="text-xl font-bold text-gray-900">Rp 150.000</span>
                    </div>
                </a>
            </div>
        </div>
    );
}