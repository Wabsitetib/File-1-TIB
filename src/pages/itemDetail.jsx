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

    return(
        <div className="w-full max-w-7xl mx-auto px-4 py-8">
            <Breadcrumb items={[
                { name: "Kategori", href: "/kategori" },
                { name: categoryName, href: `/kategori/${categorySlug}` },
                { name: productName }
            ]} />
            
            <div className="mt-8">
                <h1 className="text-3xl font-bold text-gray-800">{productName}</h1>
                <p className="text-gray-600 mt-2">Detail produk untuk {productName}</p>
                
                <div className="mt-8 bg-gray-50 p-6 rounded-lg">
                    <p className="text-gray-500">Konten detail produk akan ditampilkan di sini untuk: <span className="font-semibold text-gray-700">{productName}</span></p>
                    <p className="text-sm text-gray-400 mt-2">Kategori: {categoryName}</p>
                </div>
            </div>
        </div>
    )
}