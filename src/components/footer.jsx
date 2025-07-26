import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Footer() {
    const [showAllCategories, setShowAllCategories] = useState(false);
    const [expandedCategories, setExpandedCategories] = useState({});
    const [categories, setCategories] = useState([]);
    // State untuk data kontak dari database
    const [kontakData, setKontakData] = useState({
        nomor_telepon: '',
        email: '',
        link_wa: ''
    });
    const [isLoadingKontak, setIsLoadingKontak] = useState(true);

    // Fetch data kontak dari database
    useEffect(() => {
        const fetchKontak = async () => {
            try {
                const { data, error } = await supabase
                    .from('kontak')
                    .select('nomor_telepon, email, link_wa, instagram')
                    .limit(1)
                    .single();
                if (error) {
                    console.error('Gagal mengambil data kontak:', error);
                } else {
                    setKontakData({
                        nomor_telepon: data?.nomor_telepon || '',
                        email: data?.email || '',
                        link_wa: data?.link_wa || '',
                        instagram: data?.instagram || ''
                    });
                }
            } catch (err) {
                console.error('Exception fetching kontak:', err);
            } finally {
                setIsLoadingKontak(false);
            }
        };
        fetchKontak();
    }, []);

    // Fetch kategori dan produk dari view Supabase
    useEffect(() => {
        const fetchCategories = async () => {
            const { data, error } = await supabase
                .from('view_kategori_produk')
                .select('kategori_id, kategori_nama, kategori_slug, produk_id, produk_judul, produk_slug');
            if (error) {
                console.error('Gagal mengambil kategori:', error);
                return;
            }
            // Kelompokkan produk berdasarkan kategori
            const grouped = {};
            data.forEach(row => {
                if (!grouped[row.kategori_nama]) grouped[row.kategori_nama] = [];
                grouped[row.kategori_nama].push({
                    produk_id: row.produk_id,
                    produk_judul: row.produk_judul,
                    produk_slug: row.produk_slug
                });
            });
            // Format sesuai kebutuhan komponen
            const categoriesFromDb = Object.entries(grouped).map(([title, items]) => ({
                title,
                items,
            }));
            setCategories(categoriesFromDb);
        };
        fetchCategories();
    }, []);

    // Function to toggle category expansion on mobile
    const toggleCategory = (categoryTitle) => {
        setExpandedCategories(prev => ({
            ...prev,
            [categoryTitle]: !prev[categoryTitle]
        }));
    };

    // Determine which categories to show based on screen size and state
    const categoriesToShow = showAllCategories ? categories : categories;

    return (
        <footer className="bg-white text-gray-700 border-t border-gray-200 py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 md:gap-6 lg:gap-8 mb-8">
                    {categories.map(({ title, items }, categoryIndex) => {
                        const isExpanded = expandedCategories[title];
                        return (
                            <div
                                key={title}
                                className={`${categoryIndex >= 4 && !showAllCategories ? 'hidden md:block' : ''}`}
                            >
                                <h4 className="text-sm font-semibold text-[#ff0000] uppercase mb-4 border-b-2 border-[#ff0000] inline-block">
                                    {title}
                                </h4>
                                <ul className="space-y-2 text-sm">
                                    {items.map((item, index) => (
                                        <li
                                            key={item.produk_id}
                                            className={`${index >= 3 && !isExpanded ? 'hidden md:block' : ''}`}
                                        >
                                            <a href={`/kategori/${item.kategori_slug}/${item.produk_slug}`} className="text-gray-500 hover:text-[#ff0000] transition-colors">
                                                {item.produk_judul}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                                {/* Show "Lihat Lebih" button on mobile and tablet if there are more items */}
                                {items.length > 3 && (
                                    <button
                                        onClick={() => toggleCategory(title)}
                                        className="md:hidden mt-2 text-xs text-[#ff0000] hover:text-red-700 font-medium transition-colors"
                                    >
                                        {isExpanded ? 'Lihat Lebih Sedikit' : `Lihat ${items.length - 3} Lainnya`}
                                    </button>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Show more categories button on mobile and tablet */}
                {!showAllCategories && categories.length > 4 && (
                    <div className="md:hidden text-center mb-8">
                        <button
                            onClick={() => setShowAllCategories(true)}
                            className="bg-[#ff0000] hover:bg-red-700 text-white px-6 py-2 rounded-full text-sm font-medium transition-colors"
                        >
                            Lihat Semua Kategori ({categories.length - 4} Lainnya)
                        </button>
                    </div>
                )}

                {/* Footer Bottom Section */}
                <div className="border-t border-gray-200 pt-8 mt-8">
                    <div className="grid grid-cols-2 justify-items-start sm:grid-cols-2 md:grid-cols-3 md:gap-8 lg:justify-items-center md:justify-items-center">
                        {/* Hubungi Kami */}

                        {/* Perusahaan */}
                        <div>
                            <h4 className="text-sm font-semibold text-[#ff0000] mb-4">Perusahaan</h4>
                            <div className="space-y-2">
                                {['Tentang Kami', 'Karir', 'Blog', 'Testimoni'].map((item) => (
                                    <a key={item} href="#" className="block text-sm text-gray-500 hover:text-[#ff0000] transition-colors">
                                        {item}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Bantuan */}
                        <div>
                            <h4 className="text-sm font-semibold text-[#ff0000] mb-4">Bantuan</h4>
                            <div className="space-y-2">
                                {['Kontak Kami', 'FAQ', 'Kebijakan Privasi', 'Syarat & Ketentuan', 'Panduan Pemesanan'].map((item) => (
                                    <a key={item} href="#" className="block text-sm text-gray-500 hover:text-[#ff0000] transition-colors">
                                        {item}
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm font-semibold text-[#ff0000] mb-4">Hubungi Kami</h4>
                            {isLoadingKontak ? (
                                <div className="col-span-full flex flex-col items-center justify-center py-8">
                                    <span className="inline-block w-10 h-10 mb-3 border-4 border-[#ff0000]/30 border-t-[#ff0000] rounded-full animate-spin"></span>
                                    <p className="text-gray-500 text-base font-medium">memuat...</p>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    {kontakData.nomor_telepon && (
                                        <div className="flex items-center space-x-2 text-sm">
                                            <span className="w-4 h-4 bg-[#ff0000] rounded-full flex items-center justify-center text-white text-xs">📞</span>
                                            <span>{kontakData.nomor_telepon}</span>
                                        </div>
                                    )}
                                    {kontakData.email && (
                                        <div className="flex items-center space-x-2 text-sm">
                                            <span className="w-4 h-4 bg-[#ff0000] rounded-full flex items-center justify-center text-white text-xs">✉️</span>
                                            <span>{kontakData.email}</span>
                                        </div>
                                    )}
                                    {kontakData.instagram && (
                                        <div className="flex items-center space-x-2 text-sm">
                                            <span className="w-4 h-4 bg-[#ff0000] rounded-full flex items-center justify-center text-white text-xs">📱</span>
                                            <a
                                                href={kontakData.instagram}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-gray-500 hover:text-[#ff0000] transition-colors"
                                            >
                                                {(() => {
                                                    try {
                                                        const match = kontakData.instagram.match(/(?:instagram.com\/?)([A-Za-z0-9_.]+)/i);
                                                        return match && match[1] ? match[1].replace(/\/$/, '') : kontakData.instagram;
                                                    } catch {
                                                        return kontakData.instagram;
                                                    }
                                                })()}
                                            </a>
                                        </div>
                                    )}
                                </div>
                            )}
                            {kontakData.link_wa && (
                                <a
                                    href={kontakData.link_wa}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-4 inline-flex items-center space-x-2 bg-green-500 hover:bg-green-700 text-white px-4 py-2 rounded-full text-sm transition-colors"
                                >
                                    <span>💬</span>
                                    <span>WhatsApp Kami</span>
                                </a>
                            )}
                        </div>

                    </div>
                </div>

                <div className="text-center text-xs text-gray-500 mt-8 pt-4 border-t border-gray-200">
                    &copy; 2025 Turen Indah Bangunan. Semua hak cipta dilindungi. | Toko Bangunan Terpercaya di Malang
                </div>
            </div>
        </footer>
    );
}