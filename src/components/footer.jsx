import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Footer() {
    const [showAllCategories, setShowAllCategories] = useState(false);
    const [expandedCategories, setExpandedCategories] = useState({});
    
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
                    .select('nomor_telepon, email, link_wa')
                    .limit(1)
                    .single();
                
                if (error) {
                    console.error('Gagal mengambil data kontak:', error);
                } else {
                    setKontakData({
                        nomor_telepon: data?.nomor_telepon || '',
                        email: data?.email || '',
                        link_wa: data?.link_wa || ''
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

    const categories = [
        {
            title: 'BESI, BAJA DAN ALUMUNIUM',
            items: [
                'BESI 6 SNI HK/BHS/SIS', 'BESI 8 SNI HK/BHS/SIS', 'BESI 10 SNI HK/BHS/SIS', 'BESI 12 SNI HK/BHS/SIS',
                'KANAL C 0,75 X 80 KENCANA', 'KANAL C 0,75 SNI', 'KANAL C 75 X 75 KENCANA', 'HOLLOW 2 X 4 0,30 KENCANA',
                'HOLLOW 2 X 4 X 0.3 (SNI)', 'HOLLOW 4 X 4 ( SNI )', 'HOLLOW 4 X 4 0,25 KENCANA', 'RENG GALVALUM 0,45 SNI',
                'RENG GALVALUM 0.45 KENCANA'
            ],
        },
        {
            title: 'ATAP',
            items: [
                'SPANDEK 0,3 X 4M KENCANA', 'SPANDEK 0.3 X 5M KENCANA', 'SPANDEK 0.3 X 6M KENCANA', 'SPANDEK SNI 6M X 0,3',
                'SPANDEK SNI 6M X 0.25', 'Alderon single RS putih dof 5M', 'Alderon single RS putih doff 4M', 'ASBES KERANG',
                'ASBES RATA 100 X 200 ADIMAS', 'ASGEL 210 X 80 ADIMAS', 'ASGEL 240 X 80 ADIMAS', 'ASGEL 300 X 80 ADIMAS',
                'GENTENG FLAT GARIS K2', 'GENTENG MULTIROOF PASIR MAROON', 'LIS PLAVON PVC ELEGANT 22', 'NOK WUWUNG PASIR MAROON',
                'PLANK MOTIF 20 X 4M APLUS', 'PLANK POLOS 20 X 4M APLUS', 'PLAS GEL 300 X 0.8', 'SELICA BOARD 120 X 240 / INDOSTAR BOARD',
                'SPANDEK PASIR MAROON 0.30 X 6 M', 'TALANG GALVALUM 60 X 0,2'
            ],
        },
        {
            title: 'SEMEN & LEM PEREKAT',
            items: [
                'SEMEN GRESIK 40', 'SEMEN MERDEKA 40', 'SEMEN PADANG', 'SEMEN PUTIH PANDA', 'SEMEN PUTIH TIGA RODA', 'SEMEN SINGA MERAH',
                'SEMEN TIGA RODA', 'LEM BATA RINGAN BRICON', 'LEM BATA RINGAN APLUS', 'LEM BATA RINGAN DRYMIX', 'LEM LILIN B',
                'LEM PVC TRUEGLUE 400GR', 'LEM PVC TRUEGLUE 60GR', 'LEM PVC TRUGLUE 400GR', 'LEM PVC TRUGLUE 50GR', 'LEM PVC TRUGLUE 60GR',
                'LEM RAJAWALI PLAMIR 1 KG', 'PLAMIR TB BOYO 5KG'
            ],
        },
        {
            title: 'BETON',
            items: [
                'BATAKO 38 X 18 X 8', 'BATAKO 40X20X10 K2', 'BB 100/50', 'BB 20/100', 'BB 70/50', 'BB 80/50', 'KUSEN 30X150 ENGSEL',
                'KUSEN 40X150 ENGSEL', 'KUSEN 40X70 ENGSEL', 'KUSEN 50X150 ENGSEL', 'KUSEN 70X200 ENGSEL', 'KUSEN 80X200', 'KUSEN 80X200 ENGSEL',
                'Paving Block 6 cm (K225)', 'Paving Block 6 cm (K300)', 'Paving Block 6 cm (K350)', 'Paving Block 6 cm (K450)',
                'PLESER 25 SERUT', 'ROSTER 15 X 30 PUTIHAN', 'ROSTER 15 X 40 PUTIHAN', 'ROSTER VENTALIS 3D', 'TUTUP 100', 'TUTUP 80', 'WUWUNG KOTAK / SEGITIGA'
            ],
        },
        {
            title: 'SANITARY',
            items: [
                'PINTU ALUMINIUM EDEN BAMBOO 3/4 PUTIH KIRI', 'PINTU KAMAR MANDI GALVALUM KIRI', 'PINTU PLATINUM COKLAT 3/4 MOTIF KIRI', 'PINTU PLATINUM PUTIH 1/2 MOTIF KIRI',
                'PINTU PLATINUM PUTIH 3/4 MOTIF KIRI', 'PINTU PVC BIRU (PLATINUM)', 'PINTU PVC CREAM (PLATINUM)', 'PINTU PVC HIJAU (PLATINUM)', 'PINTU PVC PINK (PLATINUM)',
                'PINTU PVC PUTIH (PLATINUM)', 'AFUR PVC ALINCO', 'BAK MANDI OVAL SUDUT + COVER', 'FILTER KINCIR AIR KRAN DAN BATU', 'KLOSET DUDUK AMERICAN STANDART',
                'KLOSET DUDUK VOLK PUTIH C 509', 'KLOSET INA BIRU', 'KLOSET INA CREAM', 'KLOSET INA PUTIH', 'KLOSET MONOBLOCK VOLK SCILLA 680',
                'KLOSET MONOBLOK VOLK 056A PUTIH', 'OTOMATIS TANDON PINGUIN', 'SHOWER BIDET DIVA', 'TANDON ADIVA 550L', 'WATER HEATER APOLLO APL56-6LED (KACA DIGITAL)'
            ],
        },
        {
            title: 'BATA',
            items: ['BATA MERAH', 'BATA RINGAN BRICON', 'BATA RINGAN TOPCON', 'BATA RINGAN UTOMO / BLESCON'],
        },
        {
            title: 'TRIPLEK',
            items: ['TRIPLEK 15MM', 'TRIPLEK 4/8 12', 'TRIPLEK 4/8 18', 'TRIPLEK 4/8 6 MM', 'TRIPLEK 4/8 8', 'TRIPLEK 4/8 9'],
        },
    ];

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
                                            key={item}
                                            className={`${index >= 3 && !isExpanded ? 'hidden md:block' : ''}`}
                                        >
                                            <a href="#" className="text-gray-500 hover:text-[#ff0000] transition-colors">
                                                {item}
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
                                <div className="space-y-2">
                                    <div className="text-sm text-gray-400">Memuat kontak...</div>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    {kontakData.nomor_telepon && (
                                        <div className="flex items-center space-x-2 text-sm">
                                            <span className="w-4 h-4 bg-[#ff0000] rounded-full flex items-center justify-center text-white text-xs">📱</span>
                                            <span>{kontakData.nomor_telepon}</span>
                                        </div>
                                    )}
                                    {kontakData.email && (
                                        <div className="flex items-center space-x-2 text-sm">
                                            <span className="w-4 h-4 bg-[#ff0000] rounded-full flex items-center justify-center text-white text-xs">✉️</span>
                                            <span>{kontakData.email}</span>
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
                    &copy; 2025 Turen Indah Bangunan. Semua hak cipta dilindungi. | Toko Bangunan Terpercaya di Turen, Malang
                </div>
            </div>
        </footer>
    );
}