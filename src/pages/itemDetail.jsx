import { useParams } from 'react-router-dom';
import Breadcrumb from "../components/breadcrumb"

export default function ItemDetail() {
    const { productSlug } = useParams();
    
    // Convert slug back to readable name
    const productName = productSlug 
        ? productSlug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
        : 'Detail Produk';
    
    // Determine category based on product slug (you can expand this logic)
    const getCategoryFromProduct = (slug) => {
        if (!slug) return { name: 'Kategori', slug: 'kategori' };
        
        // Simple mapping - you can make this more sophisticated
        if (slug.includes('besi') || slug.includes('baja')) {
            return { name: 'Besi & Baja', slug: 'besi' };
        } else if (slug.includes('semen')) {
            return { name: 'Semen', slug: 'semen' };
        } else if (slug.includes('keramik')) {
            return { name: 'Keramik', slug: 'keramik' };
        } else if (slug.includes('hebel')) {
            return { name: 'Hebel', slug: 'hebel' };
        } else if (slug.includes('bata')) {
            return { name: 'Bata', slug: 'bata' };
        } else if (slug.includes('pasir')) {
            return { name: 'Pasir', slug: 'pasir' };
        } else if (slug.includes('cat')) {
            return { name: 'Cat', slug: 'cat' };
        }
        return { name: 'Lainnya', slug: 'lainnya' };
    };
    
    const category = getCategoryFromProduct(productSlug);

    return(
        <div className="w-full max-w-7xl mx-auto px-4 py-8">
            <Breadcrumb items={[
                { name: "Kategori", href: "/kategori" },
                { name: category.name, href: `/kategori/${category.slug}` },
                { name: productName }
            ]} />
            
            <div className="mt-8">
                <h1 className="text-3xl font-bold text-gray-800">{productName}</h1>
                <p className="text-gray-600 mt-2">Detail produk untuk {productName}</p>
                
                {/* Placeholder untuk konten detail produk */}
                <div className="mt-8 bg-gray-50 p-6 rounded-lg">
                    <p className="text-gray-500">Konten detail produk akan ditampilkan di sini untuk: <span className="font-semibold text-gray-700">{productName}</span></p>
                    <p className="text-sm text-gray-400 mt-2">Kategori: {category.name}</p>
                </div>
            </div>
        </div>
    )
}