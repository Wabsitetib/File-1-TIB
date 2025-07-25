import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Partner() {
    const [banner, setBanner] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchBanner() {
            setLoading(true);
            const { data, error } = await supabase
                .from('partner_banner')
                .select('id, nama, url, mobile_url')
                .order('created_at', { ascending: false })
                .limit(1);
            if (!error && data && data.length > 0) {
                setBanner(data[0]);
            } else {
                setBanner(null);
            }
            setLoading(false);
        }
        fetchBanner();
    }, []);

    const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' ? window.innerWidth < 640 : false);
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 640);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    if (loading) {
        return <div className="col-span-full flex flex-col items-center justify-center py-8">
            <span className="inline-block w-10 h-10 mb-3 border-4 border-[#ff0000]/30 border-t-[#ff0000] rounded-full animate-spin"></span>
            <p className="text-gray-500 text-base font-medium">memuat...</p>
        </div>;
    }
    if (!banner) {
        return null;
    }

    return (
        <section className='mb-8'>
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4 text-center my-4">Mitra Kami</h2>
            <div className="relative h-56 sm:h-64 md:h-88 overflow-hidden rounded-xl flex items-center justify-center bg-white">
                <img
                    src={isMobile && banner.mobile_url ? banner.mobile_url : banner.url}
                    alt={banner.nama || 'Banner Partner'}
                    className="block w-full h-full object-contain"
                    loading="lazy"
                    style={{ minHeight: '100%', maxHeight: '100%' }}
                    onError={e => { e.target.style.display = 'none'; }}
                />
            </div>
        </section>
    );
}
