import { Suspense, lazy } from 'react'
import { Helmet } from 'react-helmet-async'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'

const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  const lowMem = typeof navigator !== 'undefined' && (navigator as any).deviceMemory && (navigator as any).deviceMemory <= 4
  return (
    <div className="min-h-screen bg-gray-900 text-gray-50 relative">
      <Helmet>
        <title>Ultra Pink Visual — React + 3D + Motion</title>
        <meta name="description" content="Ультра-красивый демо-сайт с 3D, параллаксом и плавной анимацией." />
        <meta property="og:title" content="Ultra Pink Visual" />
        <meta property="og:description" content="3D hero, hover-tilt, neon glow UI, smooth scroll." />
        <meta property="og:type" content="website" />
      </Helmet>

      {!lowMem && <div className="noise-overlay" />}
      <Navbar />
      <main className="bg-pink-fog">
        <Home />
      </main>
      <Footer />

      <Suspense fallback={null}>
        <NotFound />
      </Suspense>
    </div>
  )
}
