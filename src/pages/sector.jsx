import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../components/breadcrumb";
import SectorItem from "../components/sectorItem";
import { supabase } from '../lib/supabaseClient';

export default function Sector() {
    const [sektorKategori, setSektorKategori] = useState([]);
    const [showAllCategories, setShowAllCategories] = useState(false);
    const navigate = useNavigate();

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

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-8 mb-8">
            <Breadcrumb
                items={[
                    { name: "Sektor" }
                ]}
            />
            <div className="mt-8">
                <h1 className="text-4xl font-bold text-gray-800 mb-8">Semua Kategori Sektor</h1>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-8">
                    {sektorKategori.length > 0 ? (
                        sektorKategori.map(({ nama, gambar, slug }, index) => (
                            <div key={slug || index}>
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
                {!showAllCategories && sektorKategori.length > 12 && (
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
        </div>
    );
}