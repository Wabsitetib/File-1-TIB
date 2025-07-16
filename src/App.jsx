import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Navbar from './components/navbar'
import Footer from './components/footer'
import Beranda from './pages/beranda'
import ItemDetail from './pages/ItemDetail'
import Category from './pages/category'
import CategoryDetail from './pages/categoryDetail'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Beranda />} />
            <Route path="/beranda" element={<Beranda />} />
            <Route path="/kategori" element={<Category />} />
            <Route path="/kategori/:categorySlug" element={<CategoryDetail />} />
            <Route path="/kategori/:categorySlug/:productSlug" element={<ItemDetail />} />
            <Route path="*" element={
              <div className="w-full max-w-7xl mx-auto px-4 py-8">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-gray-800 mb-4">404 - Halaman Tidak Ditemukan</h1>
                  <p className="text-gray-600 mb-8">Maaf, halaman yang Anda cari tidak dapat ditemukan.</p>
                  <Link 
                    to="/" 
                    className="inline-flex items-center px-6 py-3 bg-[#ff0000] text-white font-medium rounded-lg hover:bg-red-700 transition-colors duration-300"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Kembali ke Beranda
                  </Link>
                </div>
              </div>
            } />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  )
}

export default App
