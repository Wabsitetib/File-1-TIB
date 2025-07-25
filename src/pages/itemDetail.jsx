import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Link } from 'react-router-dom';
import Breadcrumb from '../components/breadcrumb';

export default function ItemDetail() {
  const { categorySlug, productSlug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        console.log('Fetching product with slug:', productSlug);
        const { data, error } = await supabase
          .from('view_all_produk')
          .select(`
            id,
            slug,
            judul,
            deskripsi,
            harga,
            stok,
            merek,
            dikirim_dari,
            product_created_at,
            category_name,
            category_slug,
            sector_slug,
            image_urls
          `)
          .eq('slug', productSlug)
          .single();

        if (error) {
          throw new Error('Gagal mengambil data produk: ' + error.message);
        }
        if (!data) {
          throw new Error('Produk tidak ditemukan untuk slug: ' + productSlug);
        }

        console.log('Product data:', data);
        console.log('image_urls:', data.image_urls);
        setProduct(data);
        // Simpan ke localStorage sebagai last visited
        try {
          const existing = JSON.parse(localStorage.getItem('lastVisitedProducts') || '[]');
          // Hapus jika sudah ada produk dengan slug yang sama
          const filtered = existing.filter(item => item.slug !== data.slug);
          // Tambahkan produk baru di depan
          const updated = [
            {
              slug: data.slug,
              judul: data.judul,
              image: Array.isArray(data.image_urls) && data.image_urls.length > 0 ? data.image_urls[0] : null,
              harga: data.harga,
              category_name: data.category_name,
              category_slug: data.category_slug
            },
            ...filtered
          ].slice(0, 9); // Maksimal 5 produk terakhir
          localStorage.setItem('lastVisitedProducts', JSON.stringify(updated));
        } catch (e) {
          // ignore localStorage errors
        }
        // Pastikan image_urls adalah array, jika null set ke array kosong
        const images = Array.isArray(data.image_urls) ? data.image_urls : [];
        setMainImage(images.length > 0 ? images[0] : null);
      } catch (err) {
        console.error('Error in fetchProduct:', err.message);
        setError(err.message);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productSlug]);

  if (loading) {
    return <div className="col-span-full flex flex-col items-center justify-center py-8">
      <span className="inline-block w-10 h-10 mb-3 border-4 border-[#ff0000]/30 border-t-[#ff0000] rounded-full animate-spin"></span>
      <p className="text-gray-500 text-base font-medium">memuat...</p>
    </div>;
  }

  if (error || !product) {
    return (
      <div className="p-4 text-red-500">
        {error || 'Produk tidak ditemukan.'}
      </div>
    );
  }

  // Pastikan image_urls adalah array
  const imageUrls = Array.isArray(product.image_urls) ? product.image_urls : [];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      <Breadcrumb
        items={(() => {
          const items = [];
          if (product.sector_slug) {
            const sectorName = product.sector_slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
            items.push({ name: 'Sektor', href: '/sektor' });
            items.push({ name: sectorName, href: `/sektor/${product.sector_slug}` });
          }
          items.push({ name: 'Kategori', href: '/kategori' });
          items.push({
            name: product.category_name || 'Kategori Tidak Diketahui',
            href: product.category_slug ? `/kategori/${product.category_slug}` : '/kategori',
          });
          items.push({ name: product.judul || 'Produk' });
          return items;
        })()}
      />

      <div className="mt-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-xl border shadow-lg">
              <img
                src={mainImage || 'https://via.placeholder.com/500x300/cccccc/666666?text=No+Image'}
                alt={product.judul || 'Produk'}
                className="h-full w-full object-cover transition-transform hover:scale-105"
              />
              <div className="absolute top-4 left-4">
                {product.stok > 0 ? (
                  <span className="bg-green-600 text-white text-xs px-3 py-1 rounded-full font-medium">
                    Tersedia
                  </span>
                ) : (
                  <span className="bg-red-600 text-white text-xs px-3 py-1 rounded-full font-medium">
                    Stok Habis
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {imageUrls.length > 0 ? (
                imageUrls.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setMainImage(img)}
                    className={`aspect-square overflow-hidden rounded-lg border-2 ${mainImage === img ? 'border-[#ff0000]' : 'border-transparent'
                      } hover:border-[#ff0000] transition-colors`}
                  >
                    <img
                      src={img}
                      alt={`Gallery ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))
              ) : (
                <p className="text-sm text-gray-600 col-span-4">Tidak ada gambar tambahan.</p>
              )}
            </div>
          </div>

          <div className="space-y-10">
            <div className="space-y-4">
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                {product.judul || 'Produk'}
              </h1>
              <p className="text-lg text-gray-700 leading-relaxed">
                {product.deskripsi || 'Tidak ada deskripsi.'}
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-baseline gap-4 mb-2">
                <span className="text-3xl font-bold text-[#ff0000]">
                  Rp{Number(product.harga || 0).toLocaleString('id-ID')}
                </span>
                <span className="text-lg text-gray-600">per unit</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span>Dikirim dari: {product.dikirim_dari || '-'}</span>
              </div>
              <div className="flex mt-4">
                <a
                  href={`https://wa.me/6281252462983?text=${encodeURIComponent(
                    `Halo, selamat siang. Saya tertarik dengan produk ${product.judul || ''} yang ditawarkan oleh toko Anda. Boleh minta detail lengkapnya, seperti spesifikasi, harga, dan apakah barangnya masih tersedia? Terima kasih banyak sebelumnya.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#ff0000] hover:bg-red-700 text-white text-center py-3 px-6 rounded-lg transition-colors duration-300 font-medium"
                >
                  Minta Penawaran
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Spesifikasi Produk</h2>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left py-4 px-6 font-semibold text-gray-900 border-b border-gray-200">
                    Spesifikasi
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900 border-b border-gray-200">
                    Detail
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6 border-b border-gray-100 font-medium text-gray-900">
                    Kategori
                  </td>
                  <td className="py-4 px-6 border-b border-gray-100 text-[#ff0000] font-bold">
                    {product.category_name || '-'}
                  </td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6 border-b border-gray-100 font-medium text-gray-900">
                    Merek
                  </td>
                  <td className="py-4 px-6 border-b border-gray-100 text-[#ff0000] font-bold">
                    {product.merek || '-'}
                  </td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6 border-b border-gray-100 font-medium text-gray-900">
                    Stok
                  </td>
                  <td className="py-4 px-6 border-b border-gray-100 text-[#ff0000] font-bold">
                    {product.stok || 0}
                  </td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6 border-b border-gray-100 font-medium text-gray-900">
                    Dikirim dari
                  </td>
                  <td className="py-4 px-6 border-b border-gray-100 text-[#ff0000] font-bold">
                    {product.dikirim_dari || '-'}
                  </td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6 border-b border-gray-100 font-medium text-gray-900">
                    Tanggal Ditambahkan
                  </td>
                  <td className="py-4 px-6 border-b border-gray-100 text-[#ff0000] font-bold">
                    {product.product_created_at
                      ? new Date(product.product_created_at).toLocaleDateString('id-ID')
                      : '-'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}