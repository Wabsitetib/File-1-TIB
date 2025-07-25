import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Carousel() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [slides, setSlides] = useState([]);

    useEffect(() => {
        const fetchSlides = async () => {
            const { data, error } = await supabase
                .from('carousel')
                .select('id, image_url, mobile_image_url')
                .order('created_at', { ascending: true });

            if (!error && data) {
                const formattedSlides = data.map((item) => ({
                    id: item.id,
                    image: item.image_url,
                    mobileImage: item.mobile_image_url,
                    alt: `Banner Turen Indah Bangunan`
                }));
                setSlides(formattedSlides);
            } else {
                console.error("Error fetching carousel data:", error);
            }
        };

        fetchSlides();
    }, []);

    // State untuk deteksi mobile
    const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' ? window.innerWidth < 640 : false);
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 640);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        if (!isAutoPlaying || slides.length === 0) return;

        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [isAutoPlaying, slides]);

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    const goToPrevious = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const goToNext = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const handleMouseEnter = () => {
        setIsAutoPlaying(false);
    };

    const handleMouseLeave = () => {
        setIsAutoPlaying(true);
    };

    if (slides.length === 0) {
        return <div className="col-span-full flex flex-col items-center justify-center py-8">
            <span className="inline-block w-10 h-10 mb-3 border-4 border-[#ff0000]/30 border-t-[#ff0000] rounded-full animate-spin"></span>
            <p className="text-gray-500 text-base font-medium">memuat...</p>
        </div>;
    }

    return (
        <div
            className="relative w-full mt-2 sm:mt-0"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Carousel wrapper */}
            <div className="relative h-56 sm:h-64 md:h-88 overflow-hidden rounded-xl">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`absolute inset-0 min-h-full transition-opacity duration-700 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                        style={isMobile ? { backgroundColor: '#ff0000' } : {}}
                    >
                        <img
                            src={isMobile && slide.mobileImage ? slide.mobileImage : slide.image}
                            className="block w-full h-full object-contain"
                            alt={slide.alt}
                        />
                    </div>
                ))}
            </div>

            {/* Slider indicators */}
            <div className="absolute z-30 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        type="button"
                        className={`w-3 h-3 rounded-full transition-colors duration-300 ${index === currentSlide
                                ? 'bg-white'
                                : 'bg-white/50 hover:bg-white/75'
                            }`}
                        aria-current={index === currentSlide}
                        aria-label={`Slide ${index + 1}`}
                        onClick={() => goToSlide(index)}
                    />
                ))}
            </div>

            {/* Slider controls hanya tampil di sm ke atas */}
            <button
                type="button"
                className="hidden lg:left-4 sm:absolute sm:top-0 sm:left-0 sm:z-30 sm:flex sm:items-center sm:justify-center sm:h-full sm:px-4 sm:cursor-pointer group focus:outline-none"
                onClick={goToPrevious}
                aria-label="Previous slide"
            >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-white/50 group-focus:ring-4 group-focus:ring-white group-focus:outline-none transition-colors duration-300">
                    <svg
                        className="w-4 h-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 6 10"
                    >
                        <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 1 1 5l4 4"
                        />
                    </svg>
                </span>
            </button>

            <button
                type="button"
                className="hidden lg:right-4 sm:absolute sm:top-0 sm:right-0 sm:z-30 sm:flex sm:items-center sm:justify-center sm:h-full sm:px-4 sm:cursor-pointer group focus:outline-none"
                onClick={goToNext}
                aria-label="Next slide"
            >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-white/50 group-focus:ring-4 group-focus:ring-white group-focus:outline-none transition-colors duration-300">
                    <svg
                        className="w-4 h-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 6 10"
                    >
                        <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="m1 9 4-4-4-4"
                        />
                    </svg>
                </span>
            </button>
        </div>
    );
}
