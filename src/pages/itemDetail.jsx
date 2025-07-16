import Breadcrumb from "../components/breadcrumb"

export default function ItemDetail() {
    return(
        <div className="w-full max-w-7xl mx-auto px-4 py-8">
            <Breadcrumb items={[
                { name: "Kategori", href: "/kategori" },
                { name: "Besi & Baja", href: "/kategori/besi-baja" },
                { name: "Detail Produk" }
            ]} />
            
            <div className="mt-8">
                <h1 className="text-3xl font-bold text-gray-800">Detail Produk</h1>
                <p className="text-gray-600 mt-2">Halaman detail produk sedang dalam pengembangan...</p>
            </div>
        </div>
    )
}