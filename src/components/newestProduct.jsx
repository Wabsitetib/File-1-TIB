import { useEffect, useState } from "react";
import CardProduct from "./cardProduct";
import { supabase } from '../lib/supabaseClient';

export default function NewestProduct() {
    const [produkTerbaru, setProdukTerbaru] = useState([]);

    useEffect(() => {
        async function fetchProduk() {
            const { data, error } = await supabase
                .from("view_produk_terbaru")
                .select("background_url, id, slug, nama_produk, harga, gambar, dikirim_dari, kategori_slug")
                .limit(10);

            if (error) {
                console.error("Gagal fetch produk:", error);
            } else {
                setProdukTerbaru(data);
            }
        }

        fetchProduk();
    }, []);

    const backgroundUrl = produkTerbaru[0]?.background_url || "https://www.turenindahbangunan.com/wp-content/uploads/2025/05/perbedaan.webp";

    return (
        <div className="w-full max-w-7xl mx-auto py-8">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">Produk Terbaru</h2>

            <style jsx>{`
                .hide-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
            `}</style>

            <div
                className="w-full h-[600px] bg-cover bg-center bg-no-repeat rounded-lg relative overflow-hidden"
                style={{
                    backgroundImage: `url(${backgroundUrl})`,
                    backgroundAttachment: 'scroll'
                }}
            >
                <div className="relative z-10 h-full flex flex-col justify-end p-6">
                    <div
                        className="overflow-x-auto hide-scrollbar"
                        style={{ WebkitOverflowScrolling: "touch" }}
                    >
                        <div className="flex flex-row min-w-max pb-2">
                            {produkTerbaru.map(item => (
                                <CardProduct
                                    key={item.id}
                                    title={item.nama_produk}
                                    price={item.harga}
                                    imageSrc={item.gambar}
                                    location={item.dikirim_dari}
                                    href={`/kategori/${item.kategori_slug}/${item.slug}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
