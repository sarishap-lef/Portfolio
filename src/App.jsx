import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import TaroCaseStudy from './pages/TaroCaseStudy'
import CaseStudy from './pages/CaseStudy'
import Navbar from './components/Navbar'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/taro" element={<TaroCaseStudy />} />
        <Route path="/project/:slug" element={<CaseStudy />} />
      </Routes>
    </>
  )
}
