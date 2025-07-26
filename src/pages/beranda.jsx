import { useState, useEffect } from "react";
import Carousel from "../components/carousel";
import CatalogueItem from "../components/catalogueItem";
import SectorItem from "../components/sectorItem";
import FeaturedSection from "../components/featuredSection";
import MostBuyProducts from "../components/mostBuySection";
import NewestProduct from "../components/newestProduct";
import LastVisitedSection from "../components/lastVisitedSection";
import ReviewSection from "../components/reviewSection";
import Partner from "../components/partner";
import ConsultationSection from "../components/consultationSection";
import StickyWAButton from "../components/stickyWAButton";

import { supabase } from '../lib/supabaseClient';
export default function Beranda() {
    const [kategori, setKategori] = useState([]);
    const [sektorKategori, setSektorKategori] = useState([]);
    const [showAllCategories, setShowAllCategories] = useState(false);
    const [unggulan, setUnggulan] = useState([]);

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

    useEffect(() => {
        const fetchSektorKategori = async () => {
            try {
                const { data, error } = await supabase.from('kategori_sektor_list').select('*');
                if (error) {
                    console.error('Error fetching kategori_sektor_list:', error);
                } else {
                    setSektorKategori(data || []);
                }
            } catch (err) {
                console.error('Exception fetching kategori_sektor_list:', err);
                setSektorKategori([]);
            }
        };
        fetchSektorKategori();
    }, []);

    const [showAllProducts, setShowAllProducts] = useState(false);
    const [showAllBestsellers, setShowAllBestsellers] = useState(false);

    useEffect(() => {
        const fetchUnggulan = async () => {
            const { data, error } = await supabase
                .from("view_produk_detail")
                .select("judul, deskripsi, stok, gambar, harga, slug, category_name, category_slug")
                .order("stok", { ascending: false })
                .limit(5);

            if (error) {
                console.error("Gagal memuat produk unggulan:", error);
            } else {
                setUnggulan(data);
            }
        };

        fetchUnggulan();
    }, []);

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
                                className={
                                    !showAllCategories
                                        ? (
                                            index >= 6 && index < 14
                                                ? 'hidden lg:block'
                                                : index >= 14
                                                    ? 'hidden'
                                                    : ''
                                        )
                                        : ''
                                }
                            >
                                <CatalogueItem
                                    title={nama}
                                    iconSrc={gambar}
                                    categorySlug={slug}
                                />
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full flex flex-col items-center justify-center py-8">
                            <span className="inline-block w-10 h-10 mb-3 border-4 border-[#ff0000]/30 border-t-[#ff0000] rounded-full animate-spin"></span>
                            <p className="text-gray-500 text-base font-medium">memuat...</p>
                        </div>
                    )}
                </div>
                {/* Mobile: tampilkan tombol jika >6, Desktop: jika >14 */}
                {!showAllCategories && (
                    <>
                        {kategori.length > 6 && kategori.length <= 14 && (
                            <div className="lg:hidden text-center mt-4">
                                <button
                                    onClick={() => setShowAllCategories(true)}
                                    className="bg-[#ff0000] hover:bg-red-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
                                >
                                    Lihat Semua Kategori
                                </button>
                            </div>
                        )}
                        {kategori.length > 14 && (
                            <div className="hidden lg:block text-center mt-4">
                                <button
                                    onClick={() => setShowAllCategories(true)}
                                    className="bg-[#ff0000] hover:bg-red-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
                                >
                                    Lihat Semua Kategori
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>

            <FeaturedSection />
            <MostBuyProducts />
            <NewestProduct />

            <div className="w-full max-w-7xl mx-auto my-8">
                <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">Kategori Sektor</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-2 md:gap-4">
                    {sektorKategori.length > 0 ? (
                        sektorKategori.map(({ nama, gambar, slug }, index) => (
                            <div
                                key={slug || index}
                                className={`${index >= 6 && !showAllCategories ? 'hidden lg:block' : ''}`}
                            >
                                <SectorItem
                                    title={nama}
                                    iconSrc={gambar}
                                    sectorSlug={slug}
                                />
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full flex flex-col items-center justify-center py-8">
                            <span className="inline-block w-10 h-10 mb-3 border-4 border-[#ff0000]/30 border-t-[#ff0000] rounded-full animate-spin"></span>
                            <p className="text-gray-500 text-base font-medium">memuat...</p>
                        </div>
                    )}
                </div>
                {!showAllCategories && sektorKategori.length > 6 && (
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
            <ReviewSection />
            <Partner />
            <ConsultationSection />
            <LastVisitedSection />
            <StickyWAButton />
        </main>
    );
}
// ...existing code...