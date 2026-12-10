import { BrowserRouter, Route, Routes } from 'react-router'
import CompareBar from './components/CompareBar'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Compare from './pages/Compare'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import PropertyDetail from './pages/PropertyDetail'
import Search from './pages/Search'
import Shortlist from './pages/Shortlist'

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/property/:id" element={<PropertyDetail />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/shortlist" element={<Shortlist />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
        <CompareBar />
      </div>
    </BrowserRouter>
  )
}
