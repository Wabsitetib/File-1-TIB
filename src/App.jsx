import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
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
            <Route path="/produk/:productSlug" element={<ItemDetail />} />
            <Route path="/item-detail" element={<ItemDetail />} />
            <Route path="/kategori-detail" element={<CategoryDetail />} />
            <Route path="*" element={
              <div className="w-full max-w-7xl mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-gray-800">404 - Halaman Tidak Ditemukan</h1>
                <p className="text-gray-600 mt-2">Halaman yang Anda cari tidak ada.</p>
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
