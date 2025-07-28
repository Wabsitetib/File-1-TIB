import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function ConsultationSection() {
    const [bg, setBg] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchBg() {
            setLoading(true);
            const { data, error } = await supabase
                .from('background_konsultasi')
                .select('id, judul, url, mobile_image_url')
                .order('created_at', { ascending: false })
                .limit(1);
            if (!error && data && data.length > 0) {
                setBg(data[0]);
            } else {
                setBg(null);
            }
            setLoading(false);
        }
        fetchBg();
    }, []);

    return (
        <section className="w-full my-8">
            <div className="relative h-60 xs:h-64 sm:h-64 md:h-88 lg:h-88 overflow-hidden rounded-xl flex items-center justify-center bg-white">
                {bg && (
                    <>
                        {/* Mobile image */}
                        <img
                            src={bg.mobile_image_url || bg.url}
                            alt={bg.judul || 'Background Konsultasi Mobile'}
                            className="block w-full h-full object-cover xs:object-contain sm:hidden"
                            loading="lazy"
                            style={{ minHeight: '100%', maxHeight: '100%' }}
                            onError={e => { e.target.style.display = 'none'; }}
                        />
                        {/* Desktop/tablet image */}
                        <img
                            src={bg.url}
                            alt={bg.judul || 'Background Konsultasi'}
                            className="hidden sm:block w-full h-full object-contain"
                            loading="lazy"
                            style={{ minHeight: '100%', maxHeight: '100%' }}
                            onError={e => { e.target.style.display = 'none'; }}
                        />
                    </>
                )}
                <div className="absolute inset-0 flex flex-col items-center justify-center px-4 py-4 xs:py-6 sm:py-8 ml-30 md:ml-60 lg:ml-90">
                    <div className="flex flex-col justify-center items-center max-w-md xs:max-w-lg sm:max-w-xl w-full">
                        <h2 className="text-[#ff0000] text-base xs:text-lg sm:text-xl md:text-lg lg:text-4xl font-bold mb-2 drop-shadow text-center">
                            Segera hubungi kami untuk solusi terbaik Anda.
                        </h2>
                        <p className="text-[#ff0000] text-[10px] xs:text-xs sm:text-sm md:text-xs drop-shadow mt-2 text-center">
                            Memberikan yang terbaik untuk Anda adalah tugas kami.
                        </p>
                        <div className="mt-3 xs:mt-4 sm:mt-4 flex justify-center w-full ">
                            <a
                                href="https://wa.me/+6281252462983?text=Halo%20Turen%20Indah%20Bangunan%2C%20saya%20ingin%20bertanya%20tentang%20produk%20anda"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Hubungi kami melalui WhatsApp"
                                className="inline-block px-1 xs:px-4 py-1 xs:py-2 lg:px-3 lg:py-1.5  rounded-lg bg-[#cc0000] hover:bg-[#ff0000] text-white font-semibold text-xs lg:text-sm xs:text-base shadow transition-colors duration-200"
                            >
                                Hubungi via WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}