import Breadcrumb from "../components/breadcrumb";
export default function CategoryDetail({ items }) {
    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-8">
            <Breadcrumb
                items={[
                    { name: "Kategori", href: "/kategori" },
                ]}
            />
            <div className="mt-8">
                <h1 className="text-3xl font-bold text-gray-800">Kategori</h1>
            </div>
        </div>
    );
}
