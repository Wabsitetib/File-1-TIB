export default function SuggestCard({ title, description, imageSrc, href, className = "" }) {
    return (
        <div className={`h-full flex flex-col justify-between max-w-sm bg-white border border-gray-200 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 ${className}`}>
            <a href={href || "#"} className="block">
                <img 
                    className="rounded-t-lg w-full h-60 object-cover" 
                    src={imageSrc} 
                    alt={title} 
                />
            </a>
            <div className="p-5 flex flex-col flex-grow justify-items-between">
                <a href={href || "#"} className="block">
                    <h5 className="mb-2 text-lg md:text-xl font-bold tracking-tight text-gray-900 hover:text-[#ff0000] transition-colors duration-200">
                        {title}
                    </h5>
                </a>
                <p className="text-gray-700 text-sm line-clamp-3 mb-4 flex-grow">
                    {description}
                </p>
            </div>
        </div>
    );
}
