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
                .select('id, nama, url')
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

    if (loading) {
        return <div className="py-8 text-center text-gray-500">Memuat banner partner...</div>;
    }
    if (!banner) {
        return null;
    }

    return (
        <section >
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4 text-center">Mitra Kami</h2>
            <div className="relative h-56 sm:h-64 md:h-88 overflow-hidden rounded-xl">
                <img
                    src={banner.url}
                    alt={banner.nama || 'Banner Partner'}
                    className="w-full h-auto object-cover"
                />
            </div>

        </section>
    );
}
