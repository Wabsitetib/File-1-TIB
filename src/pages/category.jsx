import { useState } from "react";
import Breadcrumb from "../components/breadcrumb";
import CatalogueItem from "../components/catalogueItem";
import pipe from "../assets/pipe.png";

export default function Category() {
    const [showAllCategories, setShowAllCategories] = useState(false);
    const categories = [
        { title: "Besi", iconSrc: pipe, categorySlug: "besi" },
        { title: "Semen", iconSrc: pipe, categorySlug: "semen" },
        { title: "Keramik", iconSrc: pipe, categorySlug: "keramik" },
        { title: "Hebel", iconSrc: pipe, categorySlug: "hebel" },
        { title: "Bata", iconSrc: pipe, categorySlug: "bata" },
        { title: "Pasir", iconSrc: pipe, categorySlug: "pasir" },
        { title: "Cat", iconSrc: pipe, categorySlug: "cat" },
    ];

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-8 mb-8">
            <Breadcrumb
                items={[
                    { name: "Kategori" }
                ]}
            />
            <div className="mt-8">
                <h1 className="text-4xl font-bold text-gray-800 mb-8">Semua Kategori Produk</h1>                
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-8">
                    {categories.map(({ title, iconSrc, categorySlug }, index) => (
                        <div key={index}>
                            <CatalogueItem
                                title={title}
                                iconSrc={iconSrc}
                                categorySlug={categorySlug}
                                className="p-8 md:p-10 min-h-[140px] md:min-h-[160px]"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
