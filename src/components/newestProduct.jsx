import CardProduct from "./cardProduct"

export default function NewestProduct() {
    return (
        <div className="w-full max-w-7xl mx-auto py-8">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">Produk Terbaru</h2>
            
            {/* Add custom CSS for hiding scrollbar */}
            <style jsx>{`
                .hide-scrollbar {
                    -ms-overflow-style: none;  /* Internet Explorer 10+ */
                    scrollbar-width: none;  /* Firefox */
                }
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;  /* Safari and Chrome */
                }
            `}</style>
            
            <div 
                className="w-full h-[600px] bg-cover bg-center bg-no-repeat rounded-lg relative overflow-hidden"
                style={{
                    backgroundImage: 'url(https://www.turenindahbangunan.com/wp-content/uploads/2025/05/perbedaan.webp)',
                    backgroundAttachment: 'scroll'
                }}
            >
                {/* Overlay untuk membuat content lebih mudah dibaca */}
                <div className="absolute inset-0 rounded-lg"></div>
                
                {/* Content overlay */}
                <div className="relative z-10 h-full flex flex-col justify-end p-6">
                    {/* Scrollable container */}
                    <div 
                        className="overflow-x-auto hide-scrollbar"
                        style={{
                            WebkitOverflowScrolling: 'touch' // Smooth scrolling on iOS
                        }}
                    >
                        <div className="flex flex-row  min-w-max pb-2">
                            <CardProduct />
                            <CardProduct />
                            <CardProduct />
                            <CardProduct />
                            <CardProduct />
                            <CardProduct />
                            <CardProduct />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}