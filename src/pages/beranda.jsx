import { useState } from "react";
import Carousel from "../components/carousel";
import CatalogueItem from "../components/catalogueItem";
import SuggestCard from "../components/suggestCard";
import MostBuyCard from "../components/mostBuyCard";
import NewestProduct from "../components/newestProduct";
import pipe from "../assets/pipe.png";

export default function Beranda() {
    const [showAllCategories, setShowAllCategories] = useState(false);
    const [showAllProducts, setShowAllProducts] = useState(false);
    const [showAllBestsellers, setShowAllBestsellers] = useState(false);

    const categories = [
        { title: "Besi", iconSrc: pipe, categorySlug: "besi" },
        { title: "Semen", iconSrc: pipe, categorySlug: "semen" },
        { title: "Keramik", iconSrc: pipe, categorySlug: "keramik" },
        { title: "Hebel", iconSrc: pipe, categorySlug: "hebel" },
        { title: "Bata", iconSrc: pipe, categorySlug: "bata" },
        { title: "Pasir", iconSrc: pipe, categorySlug: "pasir" },
        { title: "Cat", iconSrc: pipe, categorySlug: "cat" },
    ];

    const featuredProducts = [
        {
            title: "Pipa PVC",
            description: "Pipa Berkualitas",
            imageSrc: "https://www.turenindahbangunan.com/wp-content/uploads/2024/10/Premium-Photo-_-Pvc-pipes.jpeg"
        },
        {
            title: "Semen Portland",
            description: "Semen Berkualitas",
            imageSrc: "https://www.turenindahbangunan.com/wp-content/uploads/2024/10/Merdeka.jpg"
        },
        {
            title: "Besi Beton",
            description: "Besi Beton berkualitas",
            imageSrc: "https://www.turenindahbangunan.com/wp-content/uploads/2025/01/BB.jpeg"
        },
        {
            title: "Keramik Lantai",
            description: "Keramik Lantai berkualitas",
            imageSrc: "https://www.turenindahbangunan.com/wp-content/uploads/2024/10/Beton-Pflastersteine-auf-der-Terrasse-verlegen.jpeg"
        },
    ];

    const bestsellerProducts = [
        {
            title: "Pipa PVC",
            description: "Pipa Berkualitas",
            imageSrc: "https://www.turenindahbangunan.com/wp-content/uploads/2024/10/Premium-Photo-_-Pvc-pipes.jpeg",
            price: "Rp 100.000"
        },
        {
            title: "Semen Portland",
            description: "Semen Berkualitas",
            imageSrc: "https://www.turenindahbangunan.com/wp-content/uploads/2024/10/Merdeka.jpg",
            price: "Rp 150.000"
        },
        {
            title: "Besi Beton",
            description: "Besi Beton berkualitas",
            imageSrc: "https://www.turenindahbangunan.com/wp-content/uploads/2025/01/BB.jpeg",
            price: "Rp 200.000"
        },
    ];

    // Show limited items on mobile and tablet, all items on desktop
    const categoriesToShow = showAllCategories ? categories : categories;
    const productsToShow = showAllProducts ? featuredProducts : featuredProducts;
    const bestsellersToShow = showAllBestsellers ? bestsellerProducts : bestsellerProducts;
    return (
        <main className="w-[95%] flex flex-col items-center justify-center mx-auto my-4">
            <Carousel />
            
            {/* Kategori Produk */}
            <div className="w-full max-w-7xl mx-auto my-8">
                <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">Kategori Produk</h2>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-2 md:gap-4">
                    {categories.map(({ title, iconSrc, categorySlug }, index) => (
                        <div 
                            key={index}
                            className={`${index >= 6 && !showAllCategories ? 'hidden lg:block' : ''}`}
                        >
                            <CatalogueItem 
                                title={title} 
                                iconSrc={iconSrc}
                                categorySlug={categorySlug}
                            />
                        </div>
                    ))}
                </div>
                {/* Show more button for categories on mobile and tablet */}
                {!showAllCategories && categories.length > 6 && (
                    <div className="lg:hidden text-center mt-4">
                        <button
                            onClick={() => setShowAllCategories(true)}
                            className="bg-[#ff0000] hover:bg-red-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
                        >
                            Lihat Semua Kategori
                        </button>
                    </div>
                )}
            </div>

            {/* Produk Unggulan */}
            <div className="w-full max-w-7xl mx-auto my-8">
                <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">Produk Unggulan</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                    {featuredProducts.map(({ title, description, imageSrc }, index) => (
                        <div 
                            key={index}
                            className={`${index >= 3 && !showAllProducts ? 'hidden lg:block' : ''}`}
                        >
                            <SuggestCard
                                title={title}
                                description={description}
                                imageSrc={imageSrc}
                            />
                        </div>
                    ))}
                </div>
                {/* Show more button for products on mobile and tablet */}
                {!showAllProducts && featuredProducts.length > 3 && (
                    <div className="lg:hidden text-center mt-4">
                        <button
                            onClick={() => setShowAllProducts(true)}
                            className="bg-[#ff0000] hover:bg-red-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
                        >
                            Lihat {featuredProducts.length - 3} Produk Lainnya
                        </button>
                    </div>
                )}
            </div>

            {/* Produk Terlaris */}
            <div className="w-full max-w-7xl mx-auto my-8">
                <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">Produk Terlaris</h2>
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {bestsellerProducts.map(({ title, description, imageSrc, price }, index) => (
                        <div 
                            key={index}
                            className={`${index >= 2 && !showAllBestsellers ? 'hidden lg:block' : ''}`}
                        >
                            <MostBuyCard
                                title={title}
                                description={description}
                                imageSrc={imageSrc}
                                price={price}
                            />
                        </div>
                    ))}
                </div>
                {/* Show more button for bestsellers on mobile and tablet */}
                {!showAllBestsellers && bestsellerProducts.length > 2 && (
                    <div className="lg:hidden text-center mt-4">
                        <button
                            onClick={() => setShowAllBestsellers(true)}
                            className="bg-[#ff0000] hover:bg-red-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
                        >
                            Lihat {bestsellerProducts.length - 2} Produk Lainnya
                        </button>
                    </div>
                )}
            </div>
            <NewestProduct />
        </main>
    );
}