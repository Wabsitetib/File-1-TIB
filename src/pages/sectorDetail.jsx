import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Breadcrumb from "../components/breadcrumb";
import CatalogueItem from "../components/catalogueItem";
import { supabase } from '../lib/supabaseClient';

export default function SectorDetail() {
    const { sectorSlug } = useParams();
    const [kategori, setKategori] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sectorName, setSectorName] = useState('');

    useEffect(() => {
        const fetchKategori = async () => {
            setLoading(true);
            const { data, error } = await supabase
                .from('v_kategori_with_sektor')
                .select('*')
                .eq('sektor_slug', sectorSlug);
            if (!error && data) {
                setKategori(data);
                if (data.length > 0) {
                    setSectorName(data[0].sektor_nama);
                } else {
                    setSectorName(sectorSlug ? sectorSlug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : 'Sektor');
                }
            } else {
                setKategori([]);
                setSectorName('Sektor');
            }
            setLoading(false);
        };
        if (sectorSlug) fetchKategori();
    }, [sectorSlug]);

    // Breadcrumb
    const breadcrumbItems = [
        { name: 'Sektor', href: '/sektor' },
        { name: sectorName }
    ];

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-8 mb-8">
            <Breadcrumb items={breadcrumbItems} />
            <div className="mt-8">
                <h1 className="text-4xl font-bold text-gray-800 mb-8">Kategori di {sectorName}</h1>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-8">
                    {loading ? (
                        <div className="col-span-full flex flex-col items-center justify-center py-8">
                            <span className="inline-block w-10 h-10 mb-3 border-4 border-[#ff0000]/30 border-t-[#ff0000] rounded-full animate-spin"></span>
                            <p className="text-gray-500 text-base font-medium">memuat...</p>
                        </div>
                    ) : kategori.length > 0 ? (
                        kategori.map(({ id, nama, gambar, slug }) => (
                            <div key={slug || id}>
                                <CatalogueItem
                                    title={nama}
                                    iconSrc={gambar}
                                    categorySlug={slug}
                                />
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full flex flex-col items-center justify-center py-8">
                            <div className="text-gray-400 text-6xl mb-4">📦</div>
                            <h3 className="text-xl font-medium text-gray-600 mb-2">Belum Ada Kategori</h3>
                            <p className="text-gray-500">Kategori untuk sektor {sectorName} akan segera tersedia</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}