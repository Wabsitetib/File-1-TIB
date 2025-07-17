import { useParams } from 'react-router-dom';
import Breadcrumb from "../components/breadcrumb";
import CatalogueVariant from '../components/catalogueVariant';

export default function CategoryDetail() {
    const { categorySlug } = useParams();
    
    const categoryName = categorySlug 
        ? categorySlug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
        : 'Kategori';

    // Sample products data based on category
    const getCategoryProducts = (slug) => {
        const commonProducts = {
            besi: [
                {
                    id: 1,
                    title: "Besi Beton Ulir 10mm",
                    description: "Besi beton ulir berkualitas tinggi untuk konstruksi bangunan",
                    price: "Rp 85.000/batang",
                    imageSrc: "https://www.turenindahbangunan.com/wp-content/uploads/2025/01/BB.jpeg",
                    category: "Besi & Baja",
                    isNew: true
                },
                {
                    id: 2,
                    title: "Besi Beton Polos 8mm",
                    description: "Besi beton polos untuk kebutuhan konstruksi ringan",
                    price: "Rp 65.000/batang",
                    imageSrc: "https://www.turenindahbangunan.com/wp-content/uploads/2025/01/BB.jpeg",
                    category: "Besi & Baja"
                },
                {
                    id: 3,
                    title: "Besi Hollow 4x4",
                    description: "Besi hollow persegi untuk rangka dan konstruksi",
                    price: "Rp 125.000/batang",
                    imageSrc: "https://www.turenindahbangunan.com/wp-content/uploads/2025/01/BB.jpeg",
                    category: "Besi & Baja"
                }
            ],
            semen: [
                {
                    id: 4,
                    title: "Semen Portland Tiga Roda",
                    description: "Semen portland berkualitas untuk berbagai kebutuhan konstruksi",
                    price: "Rp 65.000/sak",
                    imageSrc: "https://www.turenindahbangunan.com/wp-content/uploads/2024/10/Merdeka.jpg",
                    category: "Semen",
                    isNew: true
                },
                {
                    id: 5,
                    title: "Semen Padang",
                    description: "Semen berkualitas tinggi dengan daya rekat kuat",
                    price: "Rp 68.000/sak",
                    imageSrc: "https://www.turenindahbangunan.com/wp-content/uploads/2024/10/Merdeka.jpg",
                    category: "Semen"
                }
            ],
            keramik: [
                {
                    id: 6,
                    title: "Keramik Lantai 40x40",
                    description: "Keramik lantai motif granit untuk ruang tamu dan kamar",
                    price: "Rp 45.000/m²",
                    imageSrc: "https://www.turenindahbangunan.com/wp-content/uploads/2024/10/Beton-Pflastersteine-auf-der-Terrasse-verlegen.jpeg",
                    category: "Keramik"
                }
            ]
        };

        return commonProducts[slug] || [
            {
                id: 999,
                title: `Produk ${categoryName}`,
                description: `Berbagai produk berkualitas dalam kategori ${categoryName}`,
                price: "Hubungi untuk harga",
                imageSrc: "https://via.placeholder.com/300x200/cccccc/666666?text=Product",
                category: categoryName
            }
        ];
    };

    const categoryProducts = getCategoryProducts(categorySlug);

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-8">
            <Breadcrumb
                items={[
                    { name: "Kategori", href: "/kategori" },
                    { name: categoryName }
                ]}
            />
            <div className="mt-8">
                <h1 className="text-4xl font-bold text-gray-800">{categoryName}</h1>
                <p className="text-gray-600 mt-2">Menampilkan {categoryProducts.length} produk dalam kategori {categoryName}</p>
                
                {categoryProducts.length > 0 ? (
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {categoryProducts.map(product => (
                            <CatalogueVariant 
                                key={product.id} 
                                variant={product} 
                                categorySlug={categorySlug}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="mt-8 text-center py-12">
                        <div className="text-gray-400 text-6xl mb-4">📦</div>
                        <h3 className="text-xl font-medium text-gray-600 mb-2">Belum Ada Produk</h3>
                        <p className="text-gray-500">Produk untuk kategori {categoryName} akan segera tersedia</p>
                    </div>
                )}
            </div>
        </div>
    );
}
