import { useParams } from 'react-router-dom';
import Breadcrumb from "../components/breadcrumb";

export default function CategoryDetail() {
    const { categorySlug } = useParams();
    
    const categoryName = categorySlug 
        ? categorySlug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
        : 'Kategori';

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-8">
            <Breadcrumb
                items={[
                    { name: "Kategori", href: "/kategori" },
                    { name: categoryName }
                ]}
            />
            <div className="mt-8">
                <h1 className="text-3xl font-bold text-gray-800">{categoryName}</h1>
                <p className="text-gray-600 mt-2">Menampilkan produk dalam kategori {categoryName}</p>
                
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <div className="bg-gray-100 p-6 rounded-lg text-center">
                        <p className="text-gray-500">Daftar produk {categoryName} akan ditampilkan di sini</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
