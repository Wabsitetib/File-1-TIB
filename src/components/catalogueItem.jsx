import { Link } from 'react-router-dom';

export default function CatalogueItem({ title, iconSrc, onClick, className = "", categorySlug }) {
    const slug = categorySlug || (title ? title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : '');
    
    if (onClick) {
        return (
            <div 
                className={`flex flex-col items-center justify-center p-4 bg-white hover:bg-gray-50 rounded-lg border border-gray-200 hover:border-[#ff0000]/30 hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer group aspect-square ${className}`}
                onClick={onClick}
            >
                <div className="w-16 h-16 mb-3 flex items-center justify-center bg-gray-100 rounded-full group-hover:bg-[#ff0000]/10 transition-colors duration-300">
                    <img 
                        alt={title || "Category Icon"} 
                        loading="lazy" 
                        width="10" 
                        height="10" 
                        decoding="async" 
                        className="w-10 h-10 object-contain group-hover:scale-110 transition-transform duration-300"
                        src={iconSrc || "https://via.placeholder.com/40x40/cccccc/666666?text=Icon"}
                    />
                </div>
                <h3 className="text-sm font-medium text-gray-700 text-center group-hover:text-[#ff0000] transition-colors duration-300">
                    {title || "Category Name"}
                </h3>
            </div>
        );
    }

    return (
        <Link 
            to={`/kategori/${slug}`}
            className={`flex flex-col items-center justify-center p-2 bg-white hover:bg-gray-50 rounded-lg border border-gray-200 hover:border-[#ff0000]/30 hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer group aspect-square ${className}`}
        >
            <div className="w-16 h-16 mb-3 flex items-center justify-center bg-gray-100 rounded-full group-hover:bg-[#ff0000]/10 transition-colors duration-300">
                <img 
                    alt={title || "Category Icon"} 
                    loading="lazy" 
                    width="10" 
                    height="10" 
                    decoding="async" 
                    className="w-10 h-10 object-contain group-hover:scale-110 transition-transform duration-300"
                    src={iconSrc || "https://via.placeholder.com/40x40/cccccc/666666?text=Icon"}
                />
            </div>
            <h3 className="text-sm font-medium text-gray-700 text-center group-hover:text-[#ff0000] transition-colors duration-300">
                {title || "Category Name"}
            </h3>
        </Link>
    );
}