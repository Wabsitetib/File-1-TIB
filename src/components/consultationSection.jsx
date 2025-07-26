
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
                .select('id, judul, url')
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
            <div className="relative w-full max-w-7xl mx-auto rounded-xl overflow-hidden shadow-lg">
                {/* Background Image */}
                {bg && (
                    <img
                        src={bg.url}
                        alt={bg.judul || 'Background Konsultasi'}
                        className="w-full h-64 sm:h-80 md:h-96 object-cover object-center md:object-center lg:object-left"
                    />
                )}
                <div className="absolute inset-0 flex flex-col items-center justify-center px-4 py-8">
                    <div className="flex flex-col justify-center items-start md:items-center max-w-xl w-full lg:ml-70">
                        <h2 className="text-white text-lg sm:text-xl md:text-3xl lg:text-4xl font-bold mb-2 drop-shadow text-center md:text-center">
                            Segera hubungi kami untuk solusi terbaik Anda.
                        </h2>
                        <p className="text-white text-xs sm:text-sm md:text-base drop-shadow mt-2 text-right md:text-center">
                            Memberikan yang terbaik untuk Anda adalah tugas kami.
                        </p>
                        <div className="mt-4 flex justify-center md:justify-center w-full">
                            <a
                                href="https://wa.me/+6281252462983?text=Halo%20Turen%20Indah%20Bangunan%2C%20saya%20ingin%20bertanya%20tentang%20produk%20anda"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Hubungi kami melalui WhatsApp"
                                className="inline-block px-4 py-2 rounded-lg bg-[#cc0000] hover:bg-[#ff0000] text-white font-semibold shadow transition-colors duration-200"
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
