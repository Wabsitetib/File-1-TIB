import { useState, useEffect } from "react";
import Breadcrumb from "../components/breadcrumb";
import CatalogueItem from "../components/catalogueItem";
import { supabase } from '../lib/supabaseClient';

export default function Category() {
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
                    {kategori.length > 0 ? (
                        kategori.map(({ nama, gambar, slug }, index) => (
                            <div key={slug || index}>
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
                            <p className="text-gray-500 text-base font-medium">Memuat kategori...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
