import { useParams } from 'react-router-dom';
import Breadcrumb from "../components/breadcrumb"

export default function ItemDetail() {
    const { categorySlug, productSlug } = useParams();
    
    const productName = productSlug 
        ? productSlug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
        : 'Detail Produk';
    
    const categoryName = categorySlug
        ? categorySlug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
        : 'Kategori';

    // Sample product data based on categorySlug and productSlug
    const getProductData = () => {
        const defaultProduct = {
            title: productName,
            description: `High-performance ${productName.toLowerCase()} engineered for superior strength and durability. Perfect for construction applications in residential and commercial projects.`,
            price: "Hubungi untuk harga",
            imageSrc: "https://www.turenindahbangunan.com/wp-content/uploads/2025/01/BB.jpeg",
            category: categoryName,
            isNew: false,
            inStock: true,
            rating: 5,
            reviews: 47,
            specifications: [
                { label: "Material", value: "High Grade Steel", icon: "🏗️" },
                { label: "Strength", value: "Grade 40", icon: "💪" },
                { label: "Length", value: "12 meter", icon: "📏" },
                { label: "Diameter", value: "10mm", icon: "⚪" },
                { label: "Weight", value: "6.16 kg/m", icon: "⚖️" },
                { label: "Standard", value: "SNI 2052", icon: "✅" }
            ],
            features: [
                {
                    title: "Kualitas Superior",
                    description: "Direkayasa untuk menahan kondisi cuaca ekstrem dan beban berat",
                    icon: "🛡️"
                },
                {
                    title: "Tahan Lama",
                    description: "Terbuat dari bahan berkualitas tinggi dengan ketahanan korosi yang baik",
                    icon: "🔧"
                },
                {
                    title: "Mudah Dipasang",
                    description: "Ukuran presisi untuk instalasi yang lebih cepat dan mudah",
                    icon: "⚡"
                }
            ]
        };

        // Customize based on category
        if (categorySlug === 'semen') {
            return {
                ...defaultProduct,
                imageSrc: "https://www.turenindahbangunan.com/wp-content/uploads/2024/10/Merdeka.jpg",
                specifications: [
                    { label: "Kategori", value: "Semen", icon: "📃" },
                    { label: "Stok", value: "20", icon: "📦" },
                    { label: "Merek", value: "Padang", icon: "©️" },
                    { label: "Dikirim dari", value: "Malang", icon: "🚚" }
                ]
            };
        } else if (categorySlug === 'keramik') {
            return {
                ...defaultProduct,
                imageSrc: "https://www.turenindahbangunan.com/wp-content/uploads/2024/10/Beton-Pflastersteine-auf-der-Terrasse-verlegen.jpeg",
                specifications: [
                    { label: "Ukuran", value: "40x40 cm", icon: "📏" },
                    { label: "Ketebalan", value: "8 mm", icon: "📐" },
                    { label: "Finishing", value: "Glossy", icon: "✨" },
                    { label: "Kualitas", value: "Grade A", icon: "🏆" },
                    { label: "Water Absorption", value: "< 3%", icon: "💧" },
                    { label: "Standard", value: "SNI 03-4428", icon: "✅" }
                ]
            };
        }

        return defaultProduct;
    };

    const product = getProductData();

    return(
        <div className="w-full max-w-7xl mx-auto px-4 py-8">
            {/* Breadcrumb - Pertahankan dari komponen atas */}
            <Breadcrumb items={[
                { name: "Kategori", href: "/kategori" },
                { name: categoryName, href: `/kategori/${categorySlug}` },
                { name: productName }
            ]} />
            
            {/* Product Detail Content - Gunakan style dari komponen bawah */}
            <div className="mt-8">
                {/* Header Section */}
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
                    {/* Product Image */}
                    <div className="space-y-4">
                        <div className="relative aspect-square overflow-hidden rounded-xl border shadow-lg">
                            <img
                                src={product.imageSrc}
                                alt={product.title}
                                className="h-full w-full object-cover transition-transform hover:scale-105"
                            />
                            <div className="absolute top-4 left-4">
                                {product.inStock ? (
                                    <span className="bg-green-600 text-white text-xs px-3 py-1 rounded-full font-medium">
                                        Tersedia
                                    </span>
                                ) : (
                                    <span className="bg-red-600 text-white text-xs px-3 py-1 rounded-full font-medium">
                                        Stok Habis
                                    </span>
                                )}
                            </div>
                            {product.isNew && (
                                <div className="absolute top-4 right-4">
                                    <span className="bg-[#ff0000] text-white text-xs px-3 py-1 rounded-full font-medium">
                                        Baru
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Thumbnail Gallery */}
                        <div className="grid grid-cols-4 gap-3">
                            {["Tampak Depan", "Tampak Samping", "Instalasi", "Aplikasi"].map((view, index) => (
                                <button
                                    key={index}
                                    className="aspect-square overflow-hidden rounded-lg border-2 border-transparent hover:border-[#ff0000] transition-colors"
                                >
                                    <img
                                        src={product.imageSrc}
                                        alt={view}
                                        className="h-full w-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Information */}
                    <div className="space-y-10">
                        {/* Product Header */}
                        <div className="space-y-4">
                            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                                {product.title}
                            </h1>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                {product.description}
                            </p>
                        </div>

                        {/* Pricing */}
                        <div className="bg-gray-50 p-6 rounded-xl">
                            <div className="flex items-baseline gap-4 mb-2">
                                <span className="text-3xl font-bold text-[#ff0000]">{product.price}</span>
                                <span className="text-lg text-gray-600">per unit</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span>Harga grosir tersedia</span>
                                <span>•</span>
                                <span>Min. pemesanan: 100 unit</span>
                            </div>
                        <div className="flex mt-4">
                            <a
                                href="https://wa.me/+6281252462983?text=Halo, saya ingin bertanya tentang produk ini"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 bg-[#ff0000] hover:bg-red-700 text-white text-center py-3 px-6 rounded-lg transition-colors duration-300 font-medium"
                            >
                                Minta Penawaran
                            </a>
                        </div>
                        </div>

                        {/* Quick Actions */}
                    </div>
                </div>

                {/* Specifications Section */}
                <div className="mb-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Spesifikasi Produk</h2>
                    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-50">
                                    <th className="text-left py-4 px-6 font-semibold text-gray-900 border-b border-gray-200">Spesifikasi</th>
                                    <th className="text-left py-4 px-6 font-semibold text-gray-900 border-b border-gray-200">Detail</th>
                                </tr>
                            </thead>
                            <tbody>
                                {product.specifications.map((spec, index) => (
                                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                                        <td className="py-4 px-6 border-b border-gray-100">
                                            <div className="flex items-center gap-3">
                                                <div className="text-xl">{spec.icon}</div>
                                                <span className="font-medium text-gray-900">{spec.label}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 border-b border-gray-100">
                                            <span className="font-bold text-[#ff0000] text-lg">{spec.value}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    )
}

