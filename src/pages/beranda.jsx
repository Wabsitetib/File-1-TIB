import { useState, useEffect } from "react";
import Carousel from "../components/carousel";
import CatalogueItem from "../components/catalogueItem";
import SuggestCard from "../components/suggestCard";
import MostBuyCard from "../components/mostBuyCard";
import NewestProduct from "../components/newestProduct";
import pipe from "../assets/pipe.png";
import { supabase } from '../lib/supabaseClient';

export default function Beranda() {
    const [kategori, setKategori] = useState([]);
    const [showAllCategories, setShowAllCategories] = useState(false);

    useEffect(() => {
        const fetchKategori = async () => {
            try {
                const { data, error } = await supabase.from('kategori').select('*');

                if (error) {
                    console.error('Error fetching kategori:', error);
                } else {
                    setKategori(data || []);
                }
            } catch (err) {
                console.error('Exception fetching kategori:', err);
                setKategori([]);
            }
        };

        fetchKategori();
    }, []);


    const [showAllProducts, setShowAllProducts] = useState(false);
    const [showAllBestsellers, setShowAllBestsellers] = useState(false);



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

    const productsToShow = showAllProducts ? featuredProducts : featuredProducts;
    const bestsellersToShow = showAllBestsellers ? bestsellerProducts : bestsellerProducts;
    return (
        <main className="w-[95%] flex flex-col items-center justify-center mx-auto my-4">
            <Carousel />

            <div className="w-full max-w-7xl mx-auto my-8">
                <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">Kategori Produk</h2>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-2 md:gap-4">
                    {kategori.length > 0 ? (
                        kategori.map(({ nama, gambar, slug }, index) => (
                            <div
                                key={slug || index}
                                className={`${index >= 6 && !showAllCategories ? 'hidden lg:block' : ''}`}
                            >
                                <CatalogueItem
                                    title={nama}
                                    iconSrc={gambar}
                                    categorySlug={slug}
                                />
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-8">
                            <p className="text-gray-500">Memuat kategori...</p>
                        </div>
                    )}
                </div>
                {!showAllCategories && kategori.length > 6 && (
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

            <div className="w-full max-w-7xl mx-auto my-8">
                <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">Produk Unggulan</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
                    {featuredProducts.map(({ title, description, imageSrc }, index) => (
                        <div
                            key={index}
                            className={`${index >= 4 && !showAllProducts ? 'hidden lg:block' : ''}`}
                        >
                            <SuggestCard
                                title={title}
                                description={description}
                                imageSrc={imageSrc}
                            />
                        </div>
                    ))}
                </div>
                {!showAllProducts && featuredProducts.length > 4 && (
                    <div className="lg:hidden text-center mt-4">
                        <button
                            onClick={() => setShowAllProducts(true)}
                            className="bg-[#ff0000] hover:bg-red-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
                        >
                            Lihat {featuredProducts.length - 4} Produk Lainnya
                        </button>
                    </div>
                )}
            </div>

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