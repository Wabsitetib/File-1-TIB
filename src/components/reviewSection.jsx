import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function ReviewSection({ lokasiId }) {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchReviews() {
            setLoading(true);
            let query = supabase
                .from('view_reviews_dengan_lokasi')
                .select('review_id, reviewer, rating, komentar, tanggal, lokasi_id, nama_lokasi, jenis_lokasi, alamat, link_gmaps')
                .order('tanggal', { ascending: false });
            if (lokasiId) {
                query = query.eq('lokasi_id', lokasiId);
            }
            const { data, error } = await query;
            if (!error && data) {
                setReviews(data);
            } else {
                setReviews([]);
            }
            setLoading(false);
        }
        fetchReviews();
    }, [lokasiId]);

    if (loading) {
        return <div className="py-8 text-center text-gray-500">Memuat ulasan...</div>;
    }
    if (!reviews.length) {
        return <div className="py-8 text-center text-gray-500">Belum ada ulasan.</div>;
    }

    return (
        <section className="w-full max-w-7xl mx-auto my-8">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">Ulasan Pengguna</h2>
            {reviews.length > 5 ? (
                <div className="flex gap-4 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent py-2">
                    {reviews.map((review) => (
                        review.link_gmaps ? (
                            <a
                                key={review.review_id}
                                href={review.link_gmaps}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white rounded-lg shadow border border-gray-100 p-4 min-w-[260px] max-w-[320px] w-[320px] flex-shrink-0 block hover:bg-gray-50 transition-colors"
                            >
                                <div className="flex items-center mb-2">
                                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 text-gray-700 font-bold text-base mr-2">
                                        {review.reviewer ? review.reviewer.trim().split(' ').map(w => w[0]).join('').toUpperCase() : '?'}
                                    </span>
                                    <span className="font-bold text-gray-900 mr-2">{review.reviewer}</span>
                                    <span className="ml-3 text-xs text-gray-400">{new Date(review.tanggal).toLocaleDateString('id-ID')}</span>
                                </div>
                                <span className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.966a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.921-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.174 9.393c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.966z" />
                                        </svg>
                                    ))}
                                </span>
                                <div className="text-gray-700 text-sm whitespace-pre-line mb-2">
                                    {review.komentar && review.komentar.length > 120
                                        ? review.komentar.slice(0, 120) + '...'
                                        : review.komentar}
                                </div>
                                {review.nama_lokasi && (
                                    <div className="text-xs text-gray-500 mt-1">
                                        <span className="font-semibold">Lokasi:</span> {review.nama_lokasi}<br />
                                        <span>{review.alamat}</span>
                                    </div>
                                )}
                            </a>
                        ) : (
                            <div key={review.review_id} className="bg-white rounded-lg shadow border border-gray-100 p-4 min-w-[260px] max-w-[320px] w-[320px] flex-shrink-0">
                                <div className="flex items-center mb-2">
                                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 text-gray-700 font-bold text-base mr-2">
                                        {review.reviewer ? review.reviewer.trim().split(' ').map(w => w[0]).join('').toUpperCase() : '?'}
                                    </span>
                                    <span className="font-bold text-gray-900 mr-2">{review.reviewer}</span>
                                    <span className="ml-3 text-xs text-gray-400">{new Date(review.tanggal).toLocaleDateString('id-ID')}</span>
                                </div>
                                <span className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.966a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.921-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.174 9.393c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.966z" />
                                        </svg>
                                    ))}
                                </span>
                                <div className="text-gray-700 text-sm whitespace-pre-line mb-2">{review.komentar}</div>
                                {review.nama_lokasi && (
                                    <div className="flex justify-end text-xs text-gray-500 mt-1">
                                        <span className="font-semibold">Lokasi:</span> {review.nama_lokasi}<br />
                                        <span>{review.alamat}</span>
                                    </div>
                                )}
                            </div>
                        )
                    ))}
                </div>
            ) : (
                <div className="flex gap-4 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent py-2">
                    {reviews.map((review) => (
                        <div key={review.review_id} className="bg-white rounded-lg shadow border border-gray-100 p-4 min-w-[260px] max-w-[320px] w-[320px] flex-shrink-0">
                            <div className="flex items-center mb-2">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 text-gray-700 font-bold text-base mr-2">
                                    {review.reviewer ? review.reviewer.trim().split(' ').map(w => w[0]).join('').toUpperCase() : '?'}
                                </span>
                                <span className="font-bold text-gray-900 mr-2">{review.reviewer}</span>
                                <span className="ml-3 text-xs text-gray-400">{new Date(review.tanggal).toLocaleDateString('id-ID')}</span>
                            </div>
                            <span className="flex items-center mb-2">
                                {[...Array(5)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.966a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.921-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.174 9.393c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.966z" />
                                    </svg>
                                ))}
                            </span>
                            <div className="text-gray-700 text-sm whitespace-pre-line mb-2">
                                {review.komentar && review.komentar.length > 120
                                    ? review.komentar.slice(0, 120) + '...'
                                    : review.komentar}
                            </div>
                            {review.nama_lokasi && (
                                <div className="text-xs text-gray-500 mt-1 justify-end">
                                    <span className="font-semibold">Lokasi:</span> {review.nama_lokasi}<br />
                                    <span>{review.alamat}</span>
                                    {review.link_gmaps && (
                                        <>
                                            {' '}<a href={review.link_gmaps} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">Lihat di Google Maps</a>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}
