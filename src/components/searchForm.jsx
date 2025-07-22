import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';

// Simple debounce function
const debounce = (func, wait) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

const SearchForm = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Check authentication status
  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getUser();
    };
    checkUser();
  }, []);

  // Search function
  const performSearch = useCallback(async (query) => {
    if (!query) {
      setResults([]);
      setError('');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const escapedQuery = query.replace(/%/g, '\\%').replace(/_/g, '\\_');
      const searchQuery = `produk_judul.ilike.%${escapedQuery}%,produk_slug.ilike.%${escapedQuery}%,kategori_slug.ilike.%${escapedQuery}%`;
      const { data, error } = await supabase
        .from('search_products')
        .select('*')
        .or(searchQuery);

      if (error) {
        throw new Error('Gagal mengambil data pencarian: ' + error.message);
      }
      setResults(data || []);
      if (data.length === 0) {
        setError(`Tidak ada hasil ditemukan untuk "${query}"`);
      }
    } catch (err) {
      console.error('Error fetching search results:', err.message);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((query) => performSearch(query), 300),
    [performSearch]
  );

  // Trigger search on searchTerm change
  useEffect(() => {
    debouncedSearch(searchTerm);
  }, [searchTerm, debouncedSearch]);

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <div className="hidden md:flex flex-1 max-w-3xl mx-6 lg:mx-10 sticky top-4 z-50">
        <div className="relative w-full">
          <div className="relative group">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-6 pr-16 py-3 border-2 border-gray-300 bg-white rounded-2xl focus:ring-2 focus:ring-[#ff0000] focus:border-[#ff0000] text-gray-900 placeholder-gray-500 text-sm lg:text-base shadow-lg transition-all duration-300 hover:border-gray-400"
              placeholder="Cari produk bangunan..."
            />
            <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-[#ff0000] p-2">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21 21L16.514 16.506M19 10.5C19 15.194 15.194 19 10.5 19S2 15.194 2 10.5 5.806 2 10.5 2 19 5.806 19 10.5Z"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
          {/* List search result absolute, full width, z-50, top-full */}
          {results.length > 0 && (
            <ul className="absolute left-0 right-0 top-full bg-white shadow-2xl rounded-b-2xl divide-y divide-gray-200 z-50 max-h-96 overflow-y-auto">
              {results.map((item) => (
                <li key={item.produk_slug}>
                  <Link
                    to={`/kategori/${item.kategori_slug}/${item.produk_slug}`}
                    className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors"
                    onClick={() => {
                      setSearchTerm('');
                      setResults([]);
                    }}
                  >
                    {item.foto_url ? (
                      <img
                        src={item.foto_url}
                        alt={item.produk_judul}
                        className="w-16 h-16 object-cover rounded"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
                        <span className="text-gray-500 text-xs">Tidak ada gambar</span>
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h2 className="text-base font-semibold text-gray-900 truncate">{item.produk_judul}</h2>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

    </div>
  );
};

export default SearchForm;