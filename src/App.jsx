import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './services/i18n';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingContinueButton from './components/FloatingContinueButton';
import ScrollToTop from './components/ScrollToTop';
const Home = lazy(() => import('./pages/Home'));
const Trade = lazy(() => import('./pages/Trade'));
const Modules = lazy(() => import('./pages/Modules'));
const Lessons = lazy(() => import('./pages/Lessons'));
const VideoPlayer = lazy(() => import('./pages/VideoPlayer'));
const Contact = lazy(() => import('./pages/Contact'));
import { loadDefaultLessons } from './services/csvService';

export default function App() {
  const [lessons, setLessons] = useState([]);
  const [isCustomData, setIsCustomData] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Load default CSV lessons on startup
  useEffect(() => {
    async function init() {
      try {
        const data = await loadDefaultLessons();
        setLessons(data);
      } catch (err) {
        console.error("Failed to load default CSV data:", err);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  const handleCSVLoaded = (newLessons, isCustom = true) => {
    setLessons(newLessons);
    setIsCustomData(isCustom);
  };

  if (loading) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '100vh', fontFamily: 'var(--font-heading)', backgroundColor: '#f0f4f8' }}>
        <div className="spinner-border text-primary mb-3" role="status" style={{ width: '3rem', height: '3rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <h4 className="fw-bold text-dark mb-1">E-Kaushalaya Hub</h4>
        <small className="text-primary fw-semibold text-uppercase" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>E-Kaushalaya Hub</small>
      </div>
    );
  }

  return (
    <LanguageProvider>
      <Router>
        <ScrollToTop />
        <div id="root">
          {/* Global sticky navbar with search inputs */}
          <Navbar 
            onCSVLoaded={handleCSVLoaded} 
            isCustomData={isCustomData} 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />

          {/* Dynamic Route Pages */}
          <Suspense fallback={<div className="d-flex flex-column align-items-center justify-content-center py-5">Loading page…</div>}>
            <Routes>
              <Route path="/" element={<Home lessons={lessons} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />} />
              
              <Route path="/trade/:tradeName" caseSensitive={false} element={<Trade lessons={lessons} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />} />
              
              <Route path="/trade/:tradeName/semester/:semester" caseSensitive={false} element={<Modules lessons={lessons} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />} />
              
              {/* Fully qualified hierarchal lesson route */}
              <Route path="/trade/:tradeName/semester/:semester/module/:moduleName" caseSensitive={false} element={<Lessons lessons={lessons} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />} />
              
              {/* Flat matching module route for precise request spec compatibility */}
              <Route path="/module/:moduleName" caseSensitive={false} element={<Lessons lessons={lessons} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />} />
              
              <Route path="/lesson/:lessonId" element={<VideoPlayer lessons={lessons} />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </Suspense>

          {/* Global contact and footer */}
          <Footer />

          {/* Floating Action Button */}
          <FloatingContinueButton />
        </div>
      </Router>
    </LanguageProvider>
  );
}
