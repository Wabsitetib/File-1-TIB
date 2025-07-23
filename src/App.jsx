import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import SearchForm from './components/searchForm'
import Navbar from './components/navbar'
import Footer from './components/footer'
import Beranda from './pages/beranda'
import ItemDetail from './pages/itemDetail'
import Category from './pages/category'
import Sector from './pages/sector'
import NotFoundPage from './components/notFoundPage'
import CategoryDetail from './pages/categoryDetail'
import SectorDetail from './pages/sectorDetail'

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
            <Route path="/sektor" element={<Sector />} />
            <Route path="/kategori/:categorySlug" element={<CategoryDetail />} />
            <Route path="/sektor/:sectorSlug" element={<SectorDetail />} />
            <Route path="/kategori/:categorySlug/:productSlug" element={<ItemDetail />} />
            <Route path="/search" element={<SearchForm />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  )
}

export default App
