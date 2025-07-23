import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import MostBuyCard from './mostBuyCard';

const MostBuyProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sectionBackground, setSectionBackground] = useState('');
  const [sectionTitle, setSectionTitle] = useState('');

  useEffect(() => {
    const fetchMostBuyProducts = async () => {
      setLoading(true);
      setError('');
      try {
        const { data, error } = await supabase
          .from('most_buy_products')
          .select('*')
          .order('item_urutan', { ascending: true });

        if (error) {
          throw new Error('Gagal mengambil data produk terlaris: ' + error.message);
        }

        if (data.length > 0) {
          setSectionBackground(data[0].section_background_url || '');
          setSectionTitle(data[0].section_judul || 'Produk Terlaris');
        }
        setProducts(data || []);
      } catch (err) {
        console.error('Error fetching most buy products:', err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMostBuyProducts();
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto my-8">
      <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">{sectionTitle}</h2>
      {sectionBackground && (
        <div
          className="w-full h-40 bg-cover bg-center rounded-lg mb-6"
          style={{ backgroundImage: `url(${sectionBackground})` }}
        ></div>
      )}
      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
      {loading && <div className="col-span-full flex flex-col items-center justify-center py-8">
        <span className="inline-block w-10 h-10 mb-3 border-4 border-[#ff0000]/30 border-t-[#ff0000] rounded-full animate-spin"></span>
        <p className="text-gray-500 text-base font-medium">memuat...</p>
      </div>}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((item) => (
          <MostBuyCard
            key={item.produk_slug}
            title={item.produk_judul}
            description={item.produk_deskripsi}
            imageSrc={item.foto_url}
            href={`/kategori/${item.kategori_slug}/${item.produk_slug}`}
            price={item.produk_harga}
            className="mb-4"
          />
        ))}
      </div>
    </div>
  );
};

export default MostBuyProducts;