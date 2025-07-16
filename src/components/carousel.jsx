import React, { useState, useEffect } from 'react';


export default function Carousel() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    const slides = [
        {
            id: 1,
            image: 'https://www.turenindahbangunan.com/wp-content/uploads/2024/07/1-1.png',
            alt: "Banner Turen Indah Bangunan 1"
        },
        {
            id: 2,
            image: 'https://www.turenindahbangunan.com/wp-content/uploads/2025/05/poster1-scaled.png',
            alt: "Banner Turen Indah Bangunan 2"
        },
        {
            id: 3,
            image: 'https://www.turenindahbangunan.com/wp-content/uploads/2025/05/poster3-scaled.png',
            alt: "Banner Turen Indah Bangunan 3"
        },
        {
            id: 4,
            image: 'https://www.turenindahbangunan.com/wp-content/uploads/2025/05/poster2-scaled.png',
            alt: "Banner Turen Indah Bangunan 4"
        },
        {
            id: 5,
            image: 'https://www.turenindahbangunan.com/wp-content/uploads/2025/05/poster5-4-scaled.png',
            alt: "Banner Turen Indah Bangunan 5"
        }
    ];

    // Auto play functionality
    useEffect(() => {
        if (!isAutoPlaying) return;
        
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(interval);
    }, [isAutoPlaying, slides.length]);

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

    return (
        <div 
            className="relative w-full mt-4" 
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Carousel wrapper */}
            <div className="relative h-48 overflow-hidden rounded-xl md:h-88 sm:h-64">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                            index === currentSlide ? 'opacity-100' : 'opacity-0'
                        }`}
                    >
                        <img 
                            src={slide.image} 
                            className="absolute block w-full h-full object-cover"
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
                        className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                            index === currentSlide 
                                ? 'bg-white' 
                                : 'bg-white/50 hover:bg-white/75'
                        }`}
                        aria-current={index === currentSlide}
                        aria-label={`Slide ${index + 1}`}
                        onClick={() => goToSlide(index)}
                    />
                ))}
            </div>

            {/* Slider controls */}
            <button
                type="button"
                className="absolute top-0 left-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
                onClick={goToPrevious}
                aria-label="Previous slide"
            >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-white/50 group-focus:ring-4 group-focus:ring-white group-focus:outline-none transition-colors duration-300">
                    <svg 
                        className="w-4 h-4 text-white" 
                        aria-hidden="true" 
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
                    <span className="sr-only">Previous</span>
                </span>
            </button>

            <button
                type="button"
                className="absolute top-0 right-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
                onClick={goToNext}
                aria-label="Next slide"
            >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-white/50 group-focus:ring-4 group-focus:ring-white group-focus:outline-none transition-colors duration-300">
                    <svg 
                        className="w-4 h-4 text-white" 
                        aria-hidden="true" 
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
                    <span className="sr-only">Next</span>
                </span>
            </button>
        </div>
    );
}