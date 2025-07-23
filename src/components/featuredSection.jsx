import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import SuggestCard from './suggestCard';
import { useRef } from 'react';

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
          .from('featured_products')
          .select('*')
          .order('item_urutan', { ascending: true });

        if (error) {
          throw new Error('Gagal mengambil data produk unggulan: ' + error.message);
        }

        if (data.length > 0) {
          setSectionBackground(data[0].section_background_url || '');
          setSectionTitle(data[0].section_judul || 'Produk Unggulan');
        }
        setProducts(data || []);
      } catch (err) {
        console.error('Error fetching featured products:', err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMostBuyProducts();
  }, []);

  // Ref for slider container
  const sliderRef = useRef(null);

  // Scroll handler
  const scrollSlider = (direction) => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const scrollAmount = container.offsetWidth * 0.7; // scroll by ~70% of visible area
    if (direction === 'left') {
      container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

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
      {/* Slider hanya di mobile dan tablet (lg ke bawah) */}
      <div className="relative flex lg:hidden">
        {/* Slider container */}
        <div
          ref={sliderRef}
          className="flex gap-4 overflow-x-auto scrollbar-thin scrollbar-thumb-[#ff0000]/40 scrollbar-track-transparent py-2 px-1 snap-x snap-mandatory w-full"
        >
          {products.map((item) => (
            <div key={item.produk_slug} className="snap-start min-w-[220px] max-w-xs w-full">
              <SuggestCard
                title={item.produk_judul}
                description={item.produk_deskripsi}
                imageSrc={item.foto_url}
                href={`/kategori/${item.kategori_slug}/${item.produk_slug}`}
                className="mb-4"
              />
            </div>
          ))}
        </div>
      </div>
      {/* Grid 5 kolom hanya di desktop (lg ke atas) */}
      <div className="hidden lg:grid grid-cols-5 gap-4">
        {products.map((item) => (
          <SuggestCard
            key={item.produk_slug}
            title={item.produk_judul}
            description={item.produk_deskripsi}
            imageSrc={item.foto_url}
            href={`/kategori/${item.kategori_slug}/${item.produk_slug}`}
            className="mb-4"
          />
        ))}
      </div>
    </div>
  );
};

export default MostBuyProducts;