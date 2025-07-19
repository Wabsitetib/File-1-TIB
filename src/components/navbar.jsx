import { useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Link } from 'react-router-dom';

export default function Navbar() {
    const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
    const [isLocationOpen, setIsLocationOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobileCategoriesOpen, setIsMobileCategoriesOpen] = useState(false);
    const [isMobileLocationOpen, setIsMobileLocationOpen] = useState(false);

    const categoriesRef = useRef(null);
    const locationRef = useRef(null);
    const mobileMenuRef = useRef(null);
    const mobileToggleRef = useRef(null);
    const categoriesTimer = useRef(null);
    const locationTimer = useRef(null);

    const [linkWa, setLinkWa] = useState('');
    const [isLoadingWa, setIsLoadingWa] = useState(true);
    const [phoneNumber, setPhoneNumber] = useState('');

    useEffect(() => {
        const fetchKontak = async () => {
            try {
                const { data, error } = await supabase.from('kontak').select('link_wa, nomor_telepon').limit(1).single();
                if (error) {
                    console.error('Gagal mengambil kontak:', error);
                } else {
                    setLinkWa(data?.link_wa || '');
                    setPhoneNumber(data?.nomor_telepon || '');
                }
            } catch (err) {
                console.error('Exception fetching kontak:', err);
            } finally {
                setIsLoadingWa(false);
            }
        };

        fetchKontak();
    }, []);

    const [lokasiList, setLokasiList] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchLokasi = async () => {
            const { data, error } = await supabase
                .from('lokasi')
                .select('*')
                .order('nama', { ascending: true })

            if (error) {
                console.error('Gagal mengambil data lokasi:', error)
            } else {
                setLokasiList(data)
            }

            setLoading(false)
        }

        fetchLokasi()
    }, [])

    const tibList = lokasiList.filter(l => l.jenis === 'TIB');
    const jayaRayaList = lokasiList.filter(l => l.jenis === 'Jaya Raya');

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (mobileToggleRef.current && mobileToggleRef.current.contains(event.target)) {
                return;
            }
            if (categoriesRef.current && !categoriesRef.current.contains(event.target)) {
                setIsCategoriesOpen(false);
                if (categoriesTimer.current) {
                    clearTimeout(categoriesTimer.current);
                }
            }
            if (locationRef.current && !locationRef.current.contains(event.target)) {
                setIsLocationOpen(false);
                if (locationTimer.current) {
                    clearTimeout(locationTimer.current);
                }
            }
            if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
                setIsMobileMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            if (categoriesTimer.current) {
                clearTimeout(categoriesTimer.current);
            }
            if (locationTimer.current) {
                clearTimeout(locationTimer.current);
            }
        };
    }, []);

    const handleCategoriesMouseEnter = () => {
        if (categoriesTimer.current) {
            clearTimeout(categoriesTimer.current);
        }
        setIsCategoriesOpen(true);
    };

    const handleCategoriesMouseLeave = () => {
        categoriesTimer.current = setTimeout(() => {
            setIsCategoriesOpen(false);
        }, 200);
    };

    const handleLocationMouseEnter = () => {
        if (locationTimer.current) {
            clearTimeout(locationTimer.current);
        }
        setIsLocationOpen(true);
    };

    const handleLocationMouseLeave = () => {
        locationTimer.current = setTimeout(() => {
            setIsLocationOpen(false);
        }, 200);
    };

    const handleCategoriesClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsCategoriesOpen(!isCategoriesOpen);
        setIsLocationOpen(false);
    };

    const handleLocationClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsLocationOpen(!isLocationOpen);
        setIsCategoriesOpen(false);
    };

    useEffect(() => {
        const handleEscapeKey = (event) => {
            if (event.key === 'Escape') {
                setIsCategoriesOpen(false);
                setIsLocationOpen(false);
                setIsMobileMenuOpen(false);
                setIsMobileCategoriesOpen(false);
                setIsMobileLocationOpen(false);
                if (categoriesTimer.current) {
                    clearTimeout(categoriesTimer.current);
                }
                if (locationTimer.current) {
                    clearTimeout(locationTimer.current);
                }
            }
        };

        document.addEventListener('keydown', handleEscapeKey);
        return () => {
            document.removeEventListener('keydown', handleEscapeKey);
        };
    }, []);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        const searchInput = e.target.querySelector('input[name="s"]');
        const searchTerm = searchInput ? searchInput.value.trim() : '';

        if (searchTerm) {
            const siteUrl = window.location.origin;
            const searchUrl = `${siteUrl}/?s=${encodeURIComponent(searchTerm)}&post_type=product`;
            window.location.href = searchUrl;
        }
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <header className="bg-white shadow-lg sticky top-0 z-50">
            <nav className="bg-white border-b border-gray-100 shadow-sm ">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 lg:h-20">
                        <div className="flex items-center space-x-6">
                            <Link
                                to="/"
                                aria-label="Turen Indah Bangunan Homepage"
                                className="flex-shrink-0 group"
                            >
                                <img
                                    src="https://www.turenindahbangunan.com/wp-content/uploads/2025/07/LOGO-15-J-scaled.png"
                                    alt="Turen Indah Bangunan Logo"
                                    loading="lazy"
                                    className="h-10 w-auto lg:h-14 transition-transform duration-300 group-hover:scale-105"
                                />
                            </Link>

                            <div
                                className="relative hidden lg:block"
                                ref={categoriesRef}
                                onMouseEnter={handleCategoriesMouseEnter}
                                onMouseLeave={handleCategoriesMouseLeave}
                            >
                                <button
                                    className="flex items-center space-x-3 bg-[#ff0000] text-white px-5 py-3 rounded-xl hover:bg-[#ff0000] transition-all duration-300 shadow-lg hover:shadow-xl border-2 border-[#ff0000] hover:border-[#ff0000] transform hover:-translate-y-0.5"
                                    aria-label="Browse Categories"
                                    onClick={handleCategoriesClick}
                                >
                                    <div className="w-5 h-5">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20">
                                            <rect width="7" height="7" x="1" y="1.5" stroke="currentColor" strokeWidth="1.5" rx="2.5"></rect>
                                            <rect width="7" height="7" x="1" y="11.5" stroke="currentColor" strokeWidth="1.5" rx="2.5"></rect>
                                            <rect width="7" height="7" x="11" y="1.5" stroke="currentColor" strokeWidth="1.5" rx="2.5"></rect>
                                            <rect width="7" height="7" x="11" y="11.5" stroke="currentColor" strokeWidth="1.5" rx="2.5"></rect>
                                        </svg>
                                    </div>
                                    <span className="font-semibold text-sm">Kategori Produk</span>
                                </button>

                                <div
                                    className={`absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-xl border border-gray-200 z-50 transition-all duration-300 transform origin-top ${isCategoriesOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
                                        }`}
                                    onMouseEnter={handleCategoriesMouseEnter}
                                    onMouseLeave={handleCategoriesMouseLeave}
                                >
                                    <div className="py-2">
                                        <Link to="/kategori" className="block px-4 py-3 text-gray-700 hover:bg-[#ff0000]/10 hover:text-[#ff0000] transition-colors duration-200 first:rounded-t-lg font-medium border-b border-gray-100">Lihat Semua Kategori</Link>
                                        <Link to="/kategori/keramik" className="block px-4 py-3 text-gray-700 hover:bg-[#ff0000]/10 hover:text-[#ff0000] transition-colors duration-200">Keramik</Link>
                                        <Link to="/kategori/besi" className="block px-4 py-3 text-gray-700 hover:bg-[#ff0000]/10 hover:text-[#ff0000] transition-colors duration-200">Besi</Link>
                                        <Link to="/kategori/semen" className="block px-4 py-3 text-gray-700 hover:bg-[#ff0000]/10 hover:text-[#ff0000] transition-colors duration-200">Semen</Link>
                                        <Link to="/kategori/hebel" className="block px-4 py-3 text-gray-700 hover:bg-[#ff0000]/10 hover:text-[#ff0000] transition-colors duration-200">Hebel</Link>
                                        <Link to="/kategori/bata" className="block px-4 py-3 text-gray-700 hover:bg-[#ff0000]/10 hover:text-[#ff0000] transition-colors duration-200">Bata</Link>
                                        <Link to="/kategori/pasir" className="block px-4 py-3 text-gray-700 hover:bg-[#ff0000]/10 hover:text-[#ff0000] transition-colors duration-200 last:rounded-b-lg">Pasir</Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="hidden md:flex flex-1 max-w-3xl mx-6 lg:mx-10">
                            <div className="relative w-full">
                                <form onSubmit={handleSearchSubmit} className="relative group">
                                    <input
                                        type="text"
                                        name="s"
                                        className="w-full pl-6 pr-16 py-3 border-2 border-gray-300 bg-white rounded-2xl focus:ring-2 focus:ring-[#ff0000] focus:border-[#ff0000] text-gray-900 placeholder-gray-500 text-sm lg:text-base shadow-lg transition-all duration-300 hover:border-gray-400"
                                        placeholder="Cari produk bangunan..."
                                        required
                                    />
                                    <input type="hidden" name="post_type" value="product" />
                                    <button
                                        type="submit"
                                        className="absolute  right-2 top-1/2 transform -translate-y-1/2 text-[#ff0000] hover:bg-[#ff0000]/10 p-2 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                                        aria-label="Search products"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M21 21L16.514 16.506M19 10.5C19 15.194 15.194 19 10.5 19S2 15.194 2 10.5 5.806 2 10.5 2 19 5.806 19 10.5Z"
                                                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                                                strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                </form>
                            </div>
                        </div>

                        <div className="flex items-center space-x-3 lg:space-x-4">
                            {linkWa && (
                                <a
                                    href={linkWa}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Hubungi kami melalui WhatsApp"
                                    className="group flex items-center lg:space-x-3 md:space-x-3 bg-white text-[#ff0000] px-4 py-2 lg:px-5 rounded-xl hover:bg-green-50 transition-all duration-300 shadow-lg hover:shadow-xl border border-white/20 hover:border-green-200 transform hover:-translate-y-0.5"
                                >
                                    <div className="relative">
                                        <svg className="w-6 h-6 lg:w-7 lg:h-7 text-green-500 group-hover:scale-110 transition-transform duration-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                            <path fillRule="evenodd"
                                                d="M12 4a8 8 0 0 0-6.895 12.06l.569.718-.697 2.359 2.32-.648.379.243A8 8 0 1 0 12 4ZM2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10a9.96 9.96 0 0 1-5.016-1.347l-4.948 1.382 1.426-4.829-.006-.007-.033-.055A9.958 9.958 0 0 1 2 12Z"
                                                clipRule="evenodd" />
                                            <path
                                                d="M16.735 13.492c-.038-.018-1.497-.736-1.756-.83a1.008 1.008 0 0 0-.34-.075c-.196 0-.362.098-.49.291-.146.217-.587.732-.723.886-.018.02-.042.045-.057.045-.013 0-.239-.093-.307-.123-1.564-.68-2.751-2.313-2.914-2.589-.023-.04-.024-.057-.024-.057.005-.021.058-.074.085-.101.08-.079.166-.182.249-.283l.117-.14c.121-.14.175-.25.237-.375l.033-.066a.68.68 0 0 0-.02-.64c-.034-.069-.65-1.555-.715-1.711-.158-.377-.366-.552-.655-.552-.027 0 0 0-.112.005-.137.005-.883.104-1.213.311-.35.22-.94.924-.94 2.16 0 1.112.705 2.162 1.008 2.561l.041.06c1.161 1.695 2.608 2.951 4.074 3.537 1.412.564 2.081.63 2.461.63.16 0 .288-.013.4-.024l.072-.007c.488-.043 1.56-.599 1.804-1.276.192-.534.243-1.117.115-1.329-.088-.144-.239-.216-.43-.308Z" />
                                        </svg>
                                        <div className="absolute -top-1 -right-1 w-3 h-3 lg:bg-green-400 md:bg-green-400 rounded-full animate-pulse"></div>
                                    </div>
                                    {phoneNumber && (
                                        <div className="hidden sm:block">
                                            <div className="text-xs text-gray-500 leading-none">Hubungi Kami</div>
                                            <div className="font-bold text-sm lg:text-base text-gray-900">{phoneNumber}</div>
                                        </div>
                                    )}
                                </a>
                            )}

                            <button
                                ref={mobileToggleRef}
                                className="md:hidden bg-gray-100 text-gray-700 p-3 rounded-xl hover:bg-gray-200 transition-all duration-300 border border-gray-200 shadow-sm"
                                onClick={toggleMobileMenu}
                                aria-label="Toggle mobile menu"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    {isMobileMenuOpen ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div className="md:hidden px-4 pb-6">
                        <form onSubmit={handleSearchSubmit} className="relative">
                            <input
                                type="text"
                                name="s"
                                className="w-full pl-6 pr-16 py-4 border-2 border-gray-300 bg-white rounded-2xl focus:ring-2 focus:ring-[#ff0000] focus:border-[#ff0000] text-gray-900 placeholder-gray-500 text-base shadow-lg transition-all duration-300 hover:border-gray-400"
                                placeholder="Cari produk bangunan..."
                                required
                            />
                            <input type="hidden" name="post_type" value="product" />
                            <button
                                type="submit"
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white text-[#ff0000] hover:bg-[#ff0000]/10 p-3 rounded-xl transition-all duration-300 shadow-lg"
                                aria-label="Search products"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M21 21L16.514 16.506M19 10.5C19 15.194 15.194 19 10.5 19S2 15.194 2 10.5 5.806 2 10.5 2 19 5.806 19 10.5Z"
                                        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                                        strokeLinejoin="round" />
                                </svg>
                            </button>
                        </form>
                    </div>
                </div>
            </nav>

            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-b border-gray-200 shadow-lg" ref={mobileMenuRef}>
                    <div className="px-4 py-4 space-y-3">
                        <div>
                            <button
                                className="flex items-center justify-between w-full p-3 text-left text-gray-700 hover:bg-[#ff0000]/10 hover:text-[#ff0000] rounded-lg transition-colors duration-200"
                                onClick={() => setIsMobileCategoriesOpen(!isMobileCategoriesOpen)}
                            >
                                <span className="font-medium">Kategori</span>
                                <svg className={`w-4 h-4 transition-transform duration-200 ${isMobileCategoriesOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                            </button>
                            {isMobileCategoriesOpen && (
                                <div className="mt-2 pl-4 space-y-2">
                                    <Link to="/kategori" className="block py-2 text-gray-600 hover:text-[#ff0000] transition-colors duration-200 font-medium">Lihat Semua Kategori</Link>
                                    <Link to="/kategori/keramik" className="block py-2 text-gray-600 hover:text-[#ff0000] transition-colors duration-200">Keramik</Link>
                                    <Link to="/kategori/besi" className="block py-2 text-gray-600 hover:text-[#ff0000] transition-colors duration-200">Besi</Link>
                                    <Link to="/kategori/semen" className="block py-2 text-gray-600 hover:text-[#ff0000] transition-colors duration-200">Semen</Link>
                                    <Link to="/kategori/hebel" className="block py-2 text-gray-600 hover:text-[#ff0000] transition-colors duration-200">Hebel</Link>
                                    <Link to="/kategori/bata" className="block py-2 text-gray-600 hover:text-[#ff0000] transition-colors duration-200">Bata</Link>
                                    <Link to="/kategori/pasir" className="block py-2 text-gray-600 hover:text-[#ff0000] transition-colors duration-200">Pasir</Link>
                                </div>
                            )}
                        </div>

                        <Link to="/" className="block p-3 text-gray-700 hover:bg-[#ff0000]/10 hover:text-[#ff0000] rounded-lg transition-colors duration-200 font-medium">
                            Beranda
                        </Link>
                        <a href="https://www.turenindahbangunan.com/jual-material-beton-di-malang/" className="block p-3 text-gray-700 hover:bg-[#ff0000]/10 hover:text-[#ff0000] rounded-lg transition-colors duration-200 font-medium">
                            Promo
                        </a>
                        <a href="https://www.turenindahbangunan.com/toko-bangunan-malang/" className="block p-3 text-gray-700 hover:bg-[#ff0000]/10 hover:text-[#ff0000] rounded-lg transition-colors duration-200 font-medium">
                            Blog
                        </a>

                        <div>
                            <button
                                className="flex items-center justify-between w-full p-3 text-left text-gray-700 hover:bg-[#ff0000]/10 hover:text-[#ff0000] rounded-lg transition-colors duration-200"
                                onClick={() => setIsMobileLocationOpen(!isMobileLocationOpen)}
                            >
                                <span className="font-medium">Daftar Lokasi</span>
                                <svg className={`w-4 h-4 transition-transform duration-200 ${isMobileLocationOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                            </button>

                            {isMobileLocationOpen && (
                                <div className="mt-3 pl-0 max-h-96 overflow-y-auto bg-gray-50 rounded-lg p-4">
                                    <div className="mb-6">
                                        <div className="flex items-center mb-3">
                                            <div className="w-6 h-6 bg-[#ff0000] rounded-full flex items-center justify-center mr-3">
                                                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="text-[#ff0000] font-bold text-sm">Turen Indah Bangunan</div>
                                                <div className="text-gray-500 text-xs">{tibList.length} lokasi</div>
                                            </div>
                                        </div>
                                        <div className="space-y-2 grid grid-cols-2 gap-2">
                                            {tibList.map((location) => (
                                                <a key={location.id} href={tibList.link_gmaps} target="_blank" rel="noopener noreferrer" className="block p-3 bg-white hover:bg-[#ff0000]/10 rounded-lg transition-all duration-200 border border-gray-100 hover:border-[#ff0000]/30">
                                                    <div className="flex items-start space-x-2">
                                                        <div className="w-4 h-4 bg-[#ff0000]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                                            <svg className="w-2 h-2 text-[#ff0000]" fill="currentColor" viewBox="0 0 20 20">
                                                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                            </svg>
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <div className="font-medium text-xs text-gray-900 mb-1">{location.nama}</div>
                                                            <div className="text-gray-500 text-xs leading-relaxed">{location.alamat}</div>
                                                        </div>
                                                    </div>
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="mb-6">
                                        <div className="flex items-center mb-3">
                                            <div className="w-6 h-6 bg-[#1e40af] rounded-full flex items-center justify-center mr-3">
                                                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="text-[#1e40af] font-bold text-sm">Turen Indah Bangunan</div>
                                                <div className="text-gray-500 text-xs">{jayaRayaList.length} lokasi</div>
                                            </div>
                                        </div>
                                        <div className="space-y-2 grid grid-cols-2 gap-2">
                                            {jayaRayaList.map((location) => (
                                                <a key={location.id} href={jayaRayaList.link_gmaps} target="_blank" rel="noopener noreferrer" className="block p-3 bg-white hover:bg-[#ff0000]/10 rounded-lg transition-all duration-200 border border-gray-100 hover:border-[#ff0000]/30">
                                                    <div className="flex items-start space-x-2">
                                                        <div className="w-4 h-4 bg-[#1e40af]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                                            <svg className="w-2 h-2 text-[#1e40af]" fill="currentColor" viewBox="0 0 20 20">
                                                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                            </svg>
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <div className="font-medium text-xs text-gray-900 mb-1">{location.nama}</div>
                                                            <div className="text-gray-500 text-xs leading-relaxed">{location.alamat}</div>
                                                        </div>
                                                    </div>
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <nav className="hidden md:block bg-gradient-to-r from-[#ff0000] to-[#ff0000] border-b border-[#ff0000]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-center h-14 lg:h-16">
                        <div className="flex items-center space-x-10">
                            <ul className="flex items-center space-x-8">
                                <li>
                                    <Link to="/" className="group relative text-white hover:text-[#f6dc64] transition-all duration-300 font-medium py-2">
                                        <span>Beranda</span>
                                        <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#f6dc64] group-hover:w-full transition-all duration-300"></div>
                                    </Link>
                                </li>
                                <li>
                                    <a href="https://www.turenindahbangunan.com/jual-material-beton-di-malang/" className="group relative text-white hover:text-[#f6dc64] transition-all duration-300 font-medium py-2">
                                        <span>Promo</span>
                                        <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#f6dc64] group-hover:w-full transition-all duration-300"></div>
                                    </a>
                                </li>
                                <li>
                                    <a href="https://www.turenindahbangunan.com/toko-bangunan-malang/" className="group relative text-white hover:text-[#f6dc64] transition-all duration-300 font-medium py-2">
                                        <span>Blog</span>
                                        <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#f6dc64] group-hover:w-full transition-all duration-300"></div>
                                    </a>
                                </li>
                                <li
                                    className="relative"
                                    ref={locationRef}
                                    onMouseEnter={handleLocationMouseEnter}
                                    onMouseLeave={handleLocationMouseLeave}
                                >
                                    <button
                                        className="group flex items-center space-x-2 text-white transition-all duration-300 font-medium py-2 rounded-xl border-transparent hover:text-[#f6dc64] "
                                        onClick={handleLocationClick}
                                    >
                                        <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                        </svg>
                                        <span>Daftar Lokasi</span>
                                        <svg className={`w-4 h-4 transition-transform duration-300 ${isLocationOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                        </svg>
                                        <div className="absolute bottom-0 left-0 w-0 h-0.75 bg-[#f6dc64] group-hover:w-full transition-all duration-300"></div>

                                    </button>

                                    <div className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-[90vw] max-w-[900px] bg-white rounded-xl shadow-2xl border border-gray-100 z-50 transition-all duration-300 origin-top ${isLocationOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
                                        }`}
                                        onMouseEnter={handleLocationMouseEnter}
                                        onMouseLeave={handleLocationMouseLeave}
                                    >
                                        <div className="p-8 max-h-[600px] overflow-y-auto">
                                            <div className="text-center mb-8">
                                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Lokasi Toko Kami</h3>
                                                <p className="text-gray-600">Pilih lokasi terdekat dengan Anda</p>
                                            </div>

                                            <div className="mb-10">
                                                <div className="flex items-center mb-6">
                                                    <div className="w-8 h-8 bg-[#ff0000] rounded-full flex items-center justify-center mr-4">
                                                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                        </svg>
                                                    </div>
                                                    <div>
                                                        <h4 className="text-[#ff0000] font-bold text-xl">Turen Indah Bangunan</h4>
                                                        <p className="text-gray-500 text-sm">{tibList.length} lokasi tersedia</p>
                                                    </div>
                                                </div>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    {tibList.map((location) => (
                                                        <a
                                                            key={location.id}
                                                            href={location.link_gmaps}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="group block p-4 bg-gray-50 hover:bg-[#ff0000]/10 rounded-xl transition-all duration-300 border border-gray-100 hover:border-[#ff0000]/30 hover:shadow-md"
                                                        >
                                                            <div className="flex items-start space-x-3">
                                                                <div className="w-6 h-6 bg-[#ff0000]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-[#ff0000]/40 transition-colors duration-200">
                                                                    <svg className="w-3 h-3 text-[#ff0000]" fill="currentColor" viewBox="0 0 20 20">
                                                                        <path
                                                                            fillRule="evenodd"
                                                                            d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                                                            clipRule="evenodd"
                                                                        />
                                                                    </svg>
                                                                </div>
                                                                <div className="flex-1 min-w-0">
                                                                    <div className="font-semibold text-gray-900 text-sm mb-1 group-hover:text-[#ff0000] transition-colors duration-200">
                                                                        {location.nama}
                                                                    </div>
                                                                    <div className="text-gray-600 text-xs leading-relaxed">{location.alamat}</div>
                                                                </div>
                                                            </div>
                                                        </a>
                                                    ))}
                                                </div>
                                                <div>
                                                    <div className="flex items-center mb-6 mt-6">
                                                        <div className="w-8 h-8 bg-[#1e40af] rounded-full flex items-center justify-center mr-4">
                                                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                            </svg>
                                                        </div>
                                                        <div>
                                                            <h4 className="text-[#1e40af] font-bold text-xl">Jaya Raya</h4>
                                                            <p className="text-gray-500 text-sm">{jayaRayaList.length} lokasi tersedia</p>
                                                        </div>
                                                    </div>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                        {jayaRayaList.map((location) => (
                                                            <a
                                                                key={location.id}
                                                                href={location.link_gmaps}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="group block p-4 bg-gray-50 hover:bg-[#1e40af]/10 rounded-xl transition-all duration-300 border border-gray-100 hover:border-[#1e40af]/30 hover:shadow-md"
                                                            >
                                                                <div className="flex items-start space-x-3">
                                                                    <div className="w-6 h-6 bg-[#1e40af]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-[#1e40af]/40 transition-colors duration-200">
                                                                        <svg className="w-3 h-3 text-[#1e40af]" fill="currentColor" viewBox="0 0 20 20">
                                                                            <path
                                                                                fillRule="evenodd"
                                                                                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                                                                clipRule="evenodd"
                                                                            />
                                                                        </svg>
                                                                    </div>
                                                                    <div className="flex-1 min-w-0">
                                                                        <div className="font-semibold text-gray-900 text-sm mb-1 group-hover:text-[#1e40af] transition-colors duration-200">
                                                                            {location.nama}
                                                                        </div>
                                                                        <div className="text-gray-600 text-xs leading-relaxed">{location.alamat}</div>
                                                                    </div>
                                                                </div>
                                                            </a>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}