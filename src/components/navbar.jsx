import { useState, useEffect, useRef } from 'react';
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
    const mobileToggleRef = useRef(null);  // Ref for hamburger toggle button

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            // Ignore clicks on hamburger toggle button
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

    // Handle dropdown hover behavior
    let categoriesTimer = useRef(null);
    let locationTimer = useRef(null);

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

    // Handle click toggle for dropdowns
    const handleCategoriesClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsCategoriesOpen(!isCategoriesOpen);
        setIsLocationOpen(false); // Close location dropdown when categories is clicked
    };

    const handleLocationClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsLocationOpen(!isLocationOpen);
        setIsCategoriesOpen(false); // Close categories dropdown when location is clicked
    };

    // Close dropdowns on escape key
    useEffect(() => {
        const handleEscapeKey = (event) => {
            if (event.key === 'Escape') {
                setIsCategoriesOpen(false);
                setIsLocationOpen(false);
                setIsMobileMenuOpen(false);
                setIsMobileCategoriesOpen(false);
                setIsMobileLocationOpen(false);
                // Clear timers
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
            {/* Top Navigation Bar */}
            <nav className="bg-white border-b border-gray-100 shadow-sm ">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Main Header Content */}
                    <div className="flex items-center justify-between h-16 lg:h-20">
                        {/* Logo & Brand Section */}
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

                            {/* Categories Dropdown - Desktop Only */}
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
                                        className={`absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-xl border border-gray-200 z-50 transition-all duration-300 transform origin-top ${
                                            isCategoriesOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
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

                            {/* Search Section - Desktop & Tablet */}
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

                            {/* Contact & Menu Section */}
                            <div className="flex items-center space-x-3 lg:space-x-4">
                                {/* WhatsApp Contact Button */}
                                <a 
                                    href="https://wa.me/+6281252462983?text=Halo%20Turen%20Indah%20Bangunan%2C%20saya%20ingin%20bertanya%20tentang%20produk%20Anda"
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    aria-label="Hubungi kami melalui WhatsApp"
                                    className="group flex items-center space-x-3 bg-white text-[#ff0000] px-4 py-2 lg:px-5 rounded-xl hover:bg-green-50 transition-all duration-300 shadow-lg hover:shadow-xl border border-white/20 hover:border-green-200 transform hover:-translate-y-0.5"
                                >
                                    <div className="relative">
                                        <svg className="w-6 h-6 lg:w-7 lg:h-7 text-green-500 group-hover:scale-110 transition-transform duration-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                            <path fillRule="evenodd"
                                                d="M12 4a8 8 0 0 0-6.895 12.06l.569.718-.697 2.359 2.32-.648.379.243A8 8 0 1 0 12 4ZM2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10a9.96 9.96 0 0 1-5.016-1.347l-4.948 1.382 1.426-4.829-.006-.007-.033-.055A9.958 9.958 0 0 1 2 12Z"
                                                clipRule="evenodd" />
                                            <path
                                                d="M16.735 13.492c-.038-.018-1.497-.736-1.756-.83a1.008 1.008 0 0 0-.34-.075c-.196 0-.362.098-.49.291-.146.217-.587.732-.723.886-.018.02-.042.045-.057.045-.013 0-.239-.093-.307-.123-1.564-.68-2.751-2.313-2.914-2.589-.023-.04-.024-.057-.024-.057.005-.021.058-.074.085-.101.08-.079.166-.182.249-.283l.117-.14c.121-.14.175-.25.237-.375l.033-.066a.68.68 0 0 0-.02-.64c-.034-.069-.65-1.555-.715-1.711-.158-.377-.366-.552-.655-.552-.027 0 0 0-.112.005-.137.005-.883.104-1.213.311-.35.22-.94.924-.94 2.16 0 1.112.705 2.162 1.008 2.561l.041.06c1.161 1.695 2.608 2.951 4.074 3.537 1.412.564 2.081.63 2.461.63.16 0 .288-.013.4-.024l.072-.007c.488-.043 1.56-.599 1.804-1.276.192-.534.243-1.117.115-1.329-.088-.144-.239-.216-.43-.308Z" />
                                        </svg>
                                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                                    </div>
                                    <div className="hidden sm:block">
                                        <div className="text-xs text-gray-500 leading-none">Hubungi Kami</div>
                                        <div className="font-bold text-sm lg:text-base text-gray-900">081252462983</div>
                                    </div>
                                </a>

                                {/* Mobile Menu Button */}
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

                    {/* Mobile Search Bar */}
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

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-b border-gray-200 shadow-lg" ref={mobileMenuRef}>
                    <div className="px-4 py-4 space-y-3">
                            {/* Mobile Categories */}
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
                            
                            {/* Mobile Location Dropdown */}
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
                                        {/* TIB Section */}
                                        <div className="mb-6">
                                            <div className="flex items-center mb-3">
                                                <div className="w-6 h-6 bg-[#ff0000] rounded-full flex items-center justify-center mr-3">
                                                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                    </svg>
                                                </div>
                                                <div>
                                                    <div className="text-[#ff0000] font-bold text-sm">Turen Indah Bangunan</div>
                                                    <div className="text-gray-500 text-xs">20 lokasi</div>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                {[
                                                    { name: "TIB Talangsuko Turen", address: "Jl. Raya Talang Suko No.15 b, Padi, Talangsuko", link: "https://maps.app.goo.gl/x5g6AqqoNT7hLBYn7" },
                                                    { name: "TIB Bululawang", address: "Bululawang, Kec. Bululawang, Kabupaten Malang", link: "https://maps.app.goo.gl/CdR4ipMwF6wP2hHf9" },
                                                    { name: "TIB Sawojajar", address: "Jl. Danau Kerinci Raya No.67, Lesanpuro", link: "https://maps.app.goo.gl/x4qMADwSzYHFeKBE8" },
                                                    { name: "TIB Buring", address: "Jl. Mayjen Sungkono RT 3 RW 4 Buring", link: "https://maps.app.goo.gl/52ngEa15ZDvDH3qW7" },
                                                    { name: "TIB Gondanglegi 1", address: "Jl. Melati Putat Lor Gdlegi, Krajan", link: "https://maps.app.goo.gl/wtjmgZRBnVhAnyBi6" },
                                                    { name: "TIB Gondanglegi 2", address: "Jl. Raya Gondang Legi No.919, Krajan Satu", link: "https://maps.app.goo.gl/Me6wTG8kB8fngFv47" },
                                                    { name: "TIB Kepanjen", address: "Jl. KH. Ahmad Dahlan, Kepanjen", link: "https://maps.app.goo.gl/7ATNUpU6jBMtJAPw9" },
                                                    { name: "TIB Kromengan", address: "Jalan, Krajan, Ngadirejo, Kec. Kromengan", link: "https://maps.app.goo.gl/tDgL28mxYFjRC1NFA" },
                                                    { name: "TIB Tajinan", address: "Jl. Raya Tajinan, Baran, Gunungsari", link: "https://maps.app.goo.gl/fiLhjALRD686JVfC6" },
                                                    { name: "TIB Wajak", address: "Jl Raya Codo, Desa Codo Kecamatan Wajak", link: "https://share.google/e6ti7xUVEElDrBt59" },
                                                    { name: "TIB Batu", address: "Mojorejo, Kec. Junrejo, Kota Batu", link: "https://maps.app.goo.gl/BaGgpuA85QV8Vzwn8" },
                                                    { name: "TIB Tlogowaru", address: "Jl. Raya Sumbersuko No.4, Sumbersuko", link: "https://maps.app.goo.gl/djP47wNmCPBqYStr7" },
                                                    { name: "TIB Ampelgading", address: "Jl. Raya Dampit-Lumajang, Wonokerto", link: "https://maps.app.goo.gl/SsQPVoe8t7Va65tU8" },
                                                    { name: "TIB Tirtoyudo", address: "Jl. Raya Tlogosari, Tlogosari", link: "https://maps.app.goo.gl/AkNa51KE3uSs5v9Y8" },
                                                    { name: "TIB Sendangbiru", address: "Jl Raya Lintas Selatan, Kalitimbang", link: "https://maps.app.goo.gl/tftFioRRJqiuwYAz5" },
                                                    { name: "TIB Wonokerto", address: "Jl. Raya, Krajan, Wonokerto", link: "https://maps.app.goo.gl/Ga7ikkJZt8iUuN9y5" },
                                                    { name: "TIB Lawang", address: "Jl. Anjasmoro No.48, Turi, Turirejo", link: "https://maps.app.goo.gl/grg1MWA8JQcu9PAB7" },
                                                    { name: "TIB Tumpang", address: "Jl. Raya Tumpang, Ledoksari, Tumpang", link: "https://g.co/kgs/fsAMj84" },
                                                    { name: "TIB Karangploso", address: "Jl. Raya Ngijo Karangploso, Krajan", link: "https://maps.app.goo.gl/CM6SWaWWS6WTP4nT6" },
                                                    { name: "TIB Turen", address: "Jl. A. Yani No.10, Turen", link: "https://share.google/fbJTvCZqZXphabauP" },
                                                ].map((location, index) => (
                                                    <a key={index} href={location.link} target="_blank" rel="noopener noreferrer" className="block p-3 bg-white hover:bg-[#ff0000]/10 rounded-lg transition-all duration-200 border border-gray-100 hover:border-[#ff0000]/30">
                                                        <div className="flex items-start space-x-2">
                                                            <div className="w-4 h-4 bg-[#ff0000]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                                                <svg className="w-2 h-2 text-[#ff0000]" fill="currentColor" viewBox="0 0 20 20">
                                                                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                                </svg>
                                                            </div>
                                                            <div className="flex-1 min-w-0">
                                                                <div className="font-medium text-xs text-gray-900 mb-1">{location.name}</div>
                                                                <div className="text-gray-500 text-xs leading-relaxed">{location.address}</div>
                                                            </div>
                                                        </div>
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                        
                                        {/* Jaya Raya Section */}
                                        <div>
                                            <div className="flex items-center mb-3">
                                                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                                                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                    </svg>
                                                </div>
                                                <div>
                                                    <div className="text-blue-600 font-bold text-sm">Jaya Raya</div>
                                                    <div className="text-gray-500 text-xs">5 lokasi</div>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                {[
                                                    { name: "JAYA RAYA 1", address: "Jl. Raya Majang Tengah, Dampit", link: "https://maps.app.goo.gl/R2Eqb1JFhFsMnxDb9" },
                                                    { name: "JAYA RAYA 2", address: "Jl. Jembawan No.10/17, Pakis", link: "https://maps.app.goo.gl/Yw8KuvJ7Rq4bWBub6" },
                                                    { name: "JAYA RAYA 3", address: "Jl. Sutomo, Poncokusumo", link: "https://maps.app.goo.gl/WzSchs9fCrKjgPKJ9" },
                                                    { name: "JAYA RAYA 5", address: "Jalan Jend. Ahmad Yani No.53, Turen", link: "https://maps.app.goo.gl/ToWMyQnfjSwYViD96" },
                                                    { name: "JAYA RAYA 6", address: "Perumahan Tea Garden, Ketindan, Lawang", link: "https://g.co/kgs/dF4atrS" },
                                                ].map((location, index) => (
                                                    <a key={index} href={location.link} target="_blank" rel="noopener noreferrer" className="block p-3 bg-white hover:bg-blue-50 rounded-lg transition-all duration-200 border border-gray-100 hover:border-blue-200">
                                                        <div className="flex items-start space-x-2">
                                                            <div className="w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                                                <svg className="w-2 h-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                                                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                                </svg>
                                                            </div>
                                                            <div className="flex-1 min-w-0">
                                                                <div className="font-medium text-xs text-gray-900 mb-1">{location.name}</div>
                                                                <div className="text-gray-500 text-xs leading-relaxed">{location.address}</div>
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

                {/* Desktop Secondary Navigation */}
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
                                        <Link to="/kategori" className="group relative text-white hover:text-[#f6dc64] transition-all duration-300 font-medium py-2">
                                            <span>Kategori</span>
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
                                        
                                        <div className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-[90vw] max-w-[900px] bg-white rounded-xl shadow-2xl border border-gray-100 z-50 transition-all duration-300 origin-top ${
                                            isLocationOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
                                        }`}
                                        onMouseEnter={handleLocationMouseEnter}
                                        onMouseLeave={handleLocationMouseLeave}
                                        >
                                            <div className="p-8 max-h-[600px] overflow-y-auto">
                                                {/* Header */}
                                                <div className="text-center mb-8">
                                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Lokasi Toko Kami</h3>
                                                    <p className="text-gray-600">Pilih lokasi terdekat dengan Anda</p>
                                                </div>

                                                {/* Turen Indah Bangunan Section */}
                                                <div className="mb-10">
                                                    <div className="flex items-center mb-6">
                                                        <div className="w-8 h-8 bg-[#ff0000] rounded-full flex items-center justify-center mr-4">
                                                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                            </svg>
                                                        </div>
                                                        <div>
                                                            <h4 className="text-[#ff0000] font-bold text-xl">Turen Indah Bangunan</h4>
                                                            <p className="text-gray-500 text-sm">20 lokasi tersedia</p>
                                                        </div>
                                                    </div>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                        {[
                                                            { name: "TIB Talangsuko Turen", address: "Jl. Raya Talang Suko No.15 b, Padi, Talangsuko, Kec. Turen, Kabupaten Malang, Jawa Timur 65175", link: "https://maps.app.goo.gl/x5g6AqqoNT7hLBYn7" },
                                                            { name: "TIB Bululawang", address: "Bululawang, Kec. Bululawang, Kabupaten Malang, Jawa Timur", link: "https://maps.app.goo.gl/CdR4ipMwF6wP2hHf9" },
                                                            { name: "TIB Sawojajar", address: "Jl. Danau Kerinci Raya No.67, Lesanpuro, Kec. Kedungkandang, Kota Malang, Jawa Timur 65139", link: "https://maps.app.goo.gl/x4qMADwSzYHFeKBE8" },
                                                            { name: "TIB Buring", address: "Jl. Mayjen Sungkono RT 3 RW 4 Buring Kedungkandang, Buring, Kec. Kedungkandang, Kota Malang, Jawa Timur 65137", link: "https://maps.app.goo.gl/52ngEa15ZDvDH3qW7" },
                                                            { name: "TIB Gondanglegi 1", address: "Jl. Melati Putat Lor Gdlegi, Krajan, Gondanglegi Wetan, Kec. Gondanglegi, Kabupaten Malang, Jawa Timur 65174", link: "https://maps.app.goo.gl/wtjmgZRBnVhAnyBi6" },
                                                            { name: "TIB Gondanglegi 2", address: "Jl. Raya Gondang Legi No.919, Krajan Satu, Gondanglegi Kulon, Kec. Gondanglegi, Kabupaten Malang, Jawa Timur 65174", link: "https://maps.app.goo.gl/Me6wTG8kB8fngFv47" },
                                                            { name: "TIB Kepanjen", address: "Jl. KH. Ahmad Dahlan, Kepanjen, Kec. Kepanjen, Kabupaten Malang, Jawa Timur 65163", link: "https://maps.app.goo.gl/7ATNUpU6jBMtJAPw9" },
                                                            { name: "TIB Kromengan", address: "Jalan, Krajan, Ngadirejo, Kec. Kromengan, Kabupaten Malang, Jawa Timur 65165", link: "https://maps.app.goo.gl/tDgL28mxYFjRC1NFA" },
                                                            { name: "TIB Tajinan", address: "Jl. Raya Tajinan, Baran, Gunungsari, Kec. Tajinan, Kabupaten Malang, Jawa Timur 65172", link: "https://maps.app.goo.gl/fiLhjALRD686JVfC6" },
                                                            { name: "TIB Wajak", address: "Jl Raya Codo, Desa Codo Kecamatan Wajak", link: "https://share.google/e6ti7xUVEElDrBt59" },
                                                            { name: "TIB Batu", address: "Mojorejo, Kec. Junrejo, Kota Batu, Jawa Timur", link: "https://maps.app.goo.gl/BaGgpuA85QV8Vzwn8" },
                                                            { name: "TIB Tlogowaru", address: "Jl. Raya Sumbersuko No.4, Sumbersuko, Tlogowaru, Kec. Kedungkandang, Kabupaten Malang, Jawa Timur 65133", link: "https://maps.app.goo.gl/djP47wNmCPBqYStr7" },
                                                            { name: "TIB Ampelgading", address: "Jl. Raya Dampit-Lumajang, Wonokerto, Sidorenggo, Kec. Ampelgading, Kabupaten Malang, Jawa Timur", link: "https://maps.app.goo.gl/SsQPVoe8t7Va65tU8" },
                                                            { name: "TIB Tirtoyudo", address: "Jl. Raya Tlogosari, Tlogosari, Kec. Tirtoyudo, Kabupaten Malang, Jawa Timur", link: "https://maps.app.goo.gl/AkNa51KE3uSs5v9Y8" },
                                                            { name: "TIB Sendangbiru", address: "Jl Raya Lintas Selatan, Kalitimbang Sendangbiru", link: "https://maps.app.goo.gl/tftFioRRJqiuwYAz5" },
                                                            { name: "TIB Wonokerto", address: "Jl. Raya, Krajan, Wonokerto, Kec. Bantur, Kabupaten Batang, Jawa Tengah 65174", link: "https://maps.app.goo.gl/Ga7ikkJZt8iUuN9y5" },
                                                            { name: "TIB Lawang", address: "Jl. Anjasmoro No.48, Turi, Turirejo, Kec. Lawang, Kabupaten Malang, Jawa Timur 65213", link: "https://maps.app.goo.gl/grg1MWA8JQcu9PAB7" },
                                                            { name: "TIB Tumpang", address: "Jl. Raya Tumpang, Ledoksari, Tumpang, Kec. Tumpang, Kabupaten Malang, Jawa Timur 65156", link: "https://g.co/kgs/fsAMj84" },
                                                            { name: "TIB Karangploso", address: "Jl. Raya Ngijo Karangploso, Krajan, Kepuharjo, Kec. Karang Ploso, Kabupaten Malang, Jawa Timur 65152", link: "https://maps.app.goo.gl/CM6SWaWWS6WTP4nT6" },
                                                            { name: "TIB Turen", address: "Jl. A. Yani No.10, Turen, Kec. Turen, Kabupaten Malang, Jawa Timur 65175", link: "https://share.google/fbJTvCZqZXphabauP" },
                                                        ].map((location, index) => (
                                                            <a key={index} href={location.link} target="_blank" rel="noopener noreferrer" className="group block p-4 bg-gray-50 hover:bg-[#ff0000]/10 rounded-xl transition-all duration-300 border border-gray-100 hover:border-[#ff0000]/30 hover:shadow-md">
                                                                <div className="flex items-start space-x-3">
                                                                    <div className="w-6 h-6 bg-[#ff0000]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-[#ff0000]/40 transition-colors duration-200">
                                                                        <svg className="w-3 h-3 text-[#ff0000]" fill="currentColor" viewBox="0 0 20 20">
                                                                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                                        </svg>
                                                                    </div>
                                                                    <div className="flex-1 min-w-0">
                                                                        <div className="font-semibold text-gray-900 text-sm mb-1 group-hover:text-[#ff0000] transition-colors duration-200">{location.name}</div>
                                                                        <div className="text-gray-600 text-xs leading-relaxed">{location.address}</div>
                                                                    </div>
                                                                </div>
                                                            </a>
                                                        ))}
                                                    </div>
                                                </div>
                                                
                                                {/* Jaya Raya Section */}
                                                <div>
                                                    <div className="flex items-center mb-6">
                                                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                                                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                            </svg>
                                                        </div>
                                                        <div>
                                                            <h4 className="text-blue-600 font-bold text-xl">Jaya Raya</h4>
                                                            <p className="text-gray-500 text-sm">5 lokasi tersedia</p>
                                                        </div>
                                                    </div>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                        {[
                                                            { name: "JAYA RAYA 1", address: "Jl. Raya Majang Tengah, RT.1/RW.1, Kedawung, Majangtengah, Kec. Dampit, Kabupaten Malang, Jawa Timur 65181", link: "https://maps.app.goo.gl/R2Eqb1JFhFsMnxDb9" },
                                                            { name: "JAYA RAYA 2", address: "Jl. Jembawan No.10/17, Keduyo, Mangliawan, Kec. Pakis, Kabupaten Malang, Jawa Timur 65154", link: "https://maps.app.goo.gl/Yw8KuvJ7Rq4bWBub6" },
                                                            { name: "JAYA RAYA 3", address: "Jl. Sutomo, Robyong, Wonomulyo, Kec. Poncokusumo, Kabupaten Malang, Jawa Timur 65157", link: "https://maps.app.goo.gl/WzSchs9fCrKjgPKJ9" },
                                                            { name: "JAYA RAYA 5", address: "Jalan Jend. Ahmad Yani No.53, RT.001/RW.001, Turen, Kec. Turen, Kabupaten Malang, Jawa Timur 65175", link: "https://maps.app.goo.gl/ToWMyQnfjSwYViD96" },
                                                            { name: "JAYA RAYA 6", address: "Perumahan Tea Garden, Ketindan, Kec. Lawang, Kabupaten Malang, Jawa Timur 65214", link: "https://g.co/kgs/dF4atrS" },
                                                        ].map((location, index) => (
                                                            <a key={index} href={location.link} target="_blank" rel="noopener noreferrer" className="group block p-4 bg-gray-50 hover:bg-blue-50 rounded-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 hover:shadow-md">
                                                                <div className="flex items-start space-x-3">
                                                                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-blue-200 transition-colors duration-200">
                                                                        <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                                                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                                        </svg>
                                                                    </div>
                                                                    <div className="flex-1 min-w-0">
                                                                        <div className="font-semibold text-gray-900 text-sm mb-1 group-hover:text-blue-600 transition-colors duration-200">{location.name}</div>
                                                                        <div className="text-gray-600 text-xs leading-relaxed">{location.address}</div>
                                                                    </div>
                                                                </div>
                                                            </a>
                                                        ))}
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