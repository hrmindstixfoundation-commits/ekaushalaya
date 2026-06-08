import React, { useRef, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { parseUploadedCSV, loadDefaultLessons } from '../services/csvService';
import { useLanguage } from '../services/i18n';

export default function Navbar({ onCSVLoaded, isCustomData, searchQuery, setSearchQuery }) {
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const [isMobileSearchExpanded, setIsMobileSearchExpanded] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const [lastSession, setLastSession] = useState(null);

  useEffect(() => {
    const updateSession = () => setLastSession(localStorage.getItem('iti_last_session'));
    updateSession();
    window.addEventListener('iti_session_update', updateSession);
    return () => window.removeEventListener('iti_session_update', updateSession);
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }, []);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const data = await parseUploadedCSV(file);
      onCSVLoaded(data, true);
      navigate('/');
    } catch (err) {
      console.error("Failed to parse uploaded CSV:", err);
      alert("Failed to parse the uploaded CSV file. Please check that it is a valid format.");
    } finally {
      e.target.value = '';
    }
  };

  const handleResetDefault = async () => {
    try {
      const data = await loadDefaultLessons();
      onCSVLoaded(data, false);
      navigate('/');
    } catch (err) {
      console.error("Failed to restore default lessons:", err);
      alert("Failed to load the default lessons database.");
    }
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val && window.location.pathname !== '/') {
      navigate('/');
    }
  };

  const LANG_OPTIONS = [
    { code: 'en', label: 'EN', fullName: 'English' },
    { code: 'hi', label: 'हि', fullName: 'हिंदी (Hindi)' },
    { code: 'mr', label: 'म', fullName: 'मराठी (Marathi)' },
  ];

  const LanguageSwitcher = ({ compact = false }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef(null);

    useEffect(() => {
      function handleClickOutside(event) {
        if (containerRef.current && !containerRef.current.contains(event.target)) {
          setIsOpen(false);
        }
      }
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, []);

    const toggleDropdown = () => setIsOpen(!isOpen);

    const handleSelect = (code) => {
      setLanguage(code);
      setIsOpen(false);
    };

    return (
      <div className="position-relative d-inline-block" ref={containerRef} style={{ zIndex: 1060 }}>
        {/* CIRCULAR LANGUAGE SWITCHER TOGGLE BUTTON */}
        <button
          onClick={toggleDropdown}
          className="d-flex align-items-center justify-content-center language-toggle-btn shadow-sm"
          style={{
            width: compact ? '32px' : '38px',
            height: compact ? '32px' : '38px',
            borderRadius: '50%',
            border: '1.5px solid rgba(28, 68, 133, 0.15)',
            backgroundColor: isOpen ? 'rgba(28, 68, 133, 0.08)' : '#ffffff',
            color: 'var(--brand-primary)',
            cursor: 'pointer',
            transition: 'all 0.25s ease',
            padding: 0,
            outline: 'none',
          }}
          title={t('langPopup.title')}
          aria-expanded={isOpen}
        >
          <i className="bi bi-translate" style={{ fontSize: compact ? '0.9rem' : '1.1rem' }}></i>
        </button>

        {/* DROPDOWN MENU */}
        {isOpen && (
          <div
            className="position-absolute shadow-lg border text-start animate-fade-in"
            style={{
              right: 0,
              top: compact ? '36px' : '44px',
              backgroundColor: '#ffffff',
              borderRadius: '12px',
              border: '1px solid rgba(0, 0, 0, 0.08)',
              padding: '6px',
              minWidth: '160px',
              zIndex: 1000,
              boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
            }}
          >
            {LANG_OPTIONS.map((opt) => {
              const isSelected = language === opt.code;
              return (
                <button
                  key={opt.code}
                  onClick={() => handleSelect(opt.code)}
                  className="w-100 text-start border-0 bg-transparent py-2 px-2.5 d-flex align-items-center justify-content-between language-option-item"
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: isSelected ? '700' : '500',
                    color: isSelected ? 'var(--brand-primary)' : '#4a5568',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    marginBottom: '2px',
                    fontFamily: 'var(--font-heading)',
                    backgroundColor: isSelected ? 'rgba(28, 68, 133, 0.06)' : 'transparent',
                  }}
                >
                  <span className="d-flex align-items-center gap-2">
                    <span 
                      className="d-flex align-items-center justify-content-center fw-bold"
                      style={{
                        width: '20px',
                        height: '20px',
                        fontSize: '0.62rem',
                        borderRadius: '4px',
                        backgroundColor: isSelected ? 'var(--brand-primary)' : 'rgba(0, 0, 0, 0.06)',
                        color: isSelected ? '#ffffff' : '#718096',
                      }}
                    >
                      {opt.label}
                    </span>
                    <span>{opt.fullName}</span>
                  </span>
                  {isSelected && (
                    <i className="bi bi-check-lg text-primary fw-bold" style={{ fontSize: '0.85rem' }}></i>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <nav className="navbar glass-nav sticky-top p-0">
      <div className="w-100 position-relative">
        
        {/* DESKTOP NAV VIEW (Visible only on lg screens and wider) */}
        <div className="d-none d-lg-block">
          <div className="container py-2.5 d-flex align-items-center justify-content-between">
            {/* Branding Logo & Text */}
            <Link 
              className="navbar-brand d-flex align-items-center logo-link-hover" 
              to="/"
              style={{ transition: 'transform 0.2s ease' }}
            >
              <img 
                src="/logo.svg" 
                alt="E-Kaushalaya Hub Logo" 
                style={{ 
                  width: '42px', 
                  height: 'auto', 
                  marginRight: '12px',
                  filter: 'drop-shadow(0 2px 4px rgba(28, 68, 133, 0.08))'
                }}
              />
              <div>
                <span className="fw-extrabold d-block lh-1" style={{ fontSize: '1.3rem', fontFamily: 'var(--font-heading)', color: 'var(--brand-primary)' }}>E-Kaushalaya Hub</span>
                <small className="fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '0.06em', color: 'var(--brand-secondary)' }}>{t('nav.learningPlatform')}</small>
              </div>
            </Link>

            {/* Centered Search Bar */}
            <div className="w-100 px-4" style={{ maxWidth: '420px' }}>
              <div className="position-relative w-100">
                <span className="position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary opacity-70">
                  <i className="bi bi-search fs-6"></i>
                </span>
                <input 
                  type="text" 
                  className="form-control rounded-pill ps-5 py-2 w-100 text-heading border-theme-subtle" 
                  placeholder={t('nav.searchPlaceholder')}
                  value={searchQuery || ''}
                  onChange={handleSearchChange}
                  style={{ 
                    backgroundColor: 'rgba(28, 68, 133, 0.04)', 
                    border: '1px solid rgba(28, 68, 133, 0.1)', 
                    fontSize: '0.88rem',
                    transition: 'all 0.3s ease',
                    height: '38px'
                  }}
                  onFocus={(e) => {
                    e.target.style.backgroundColor = '#ffffff';
                    e.target.style.borderColor = 'var(--brand-primary)';
                    e.target.style.boxShadow = '0 0 0 3px rgba(28, 68, 133, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.backgroundColor = 'rgba(28, 68, 133, 0.04)';
                    e.target.style.borderColor = 'rgba(28, 68, 133, 0.1)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
                {searchQuery && (
                  <button 
                    className="btn position-absolute top-50 end-0 translate-middle-y me-2 text-secondary border-0 bg-transparent py-0"
                    onClick={() => setSearchQuery('')}
                    style={{ cursor: 'pointer' }}
                    aria-label="Clear search"
                  >
                    <i className="bi bi-x-circle-fill"></i>
                  </button>
                )}
              </div>
            </div>

            {/* Action Buttons justified on right */}
            <div className="d-flex align-items-center justify-content-end gap-2.5 flex-grow-0">
              {/* Language Switcher */}
              <LanguageSwitcher />
              &nbsp;
              {/* Feedback Button */}
              <a 
                href="https://forms.gle/fTqD15CNxV2U1vd8A" 
                target="_blank" 
                rel="noopener noreferrer"
                className="nav-action-btn nav-action-btn-outline"
              >
                <i className="bi bi-chat-heart-fill text-danger"></i>
                <span> {t('nav.feedback')}</span>
              </a>
              &nbsp;
              {/* Contact Button */}
              <Link 
                to="/contact" 
                className="nav-action-btn nav-action-btn-primary">
                <i className="bi bi-geo-alt-fill"></i>
                <span> {t('nav.contact')}</span>
              </Link>
              &nbsp;
              {/* Nimi Mock Test Button */}
              <a 
                href="https://play.google.com/store/apps/details?id=com.nimi.nimimocktest&hl=en&gl=US" 
                target="_blank" 
                rel="noopener noreferrer"
                className="nav-action-btn nav-action-btn-outline"
              >
                <i className="bi bi-play-btn-fill text-success"></i>
                <span> {t('nav.mockTest')}</span>
              </a>
              &nbsp;
              {/* NIMI Bharat Skills Referral */}
              <a 
                href="https://bharatskills.gov.in/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="nav-action-btn nav-action-btn-outline"
              >
                <i className="bi bi-journal-bookmark-fill text-info"></i>
                <span> {t('nav.nimiPortal')}</span>
              </a>

              {/* Hidden File Input for internal parsing */}
              <input
                type="file"
                ref={fileInputRef}
                accept=".csv"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />

              {isCustomData && (
                <span className="badge fw-bold px-3 py-2 rounded-pill shadow-sm" style={{ backgroundColor: 'rgba(140, 198, 63, 0.12)', color: 'var(--brand-secondary)', border: '1px solid rgba(140, 198, 63, 0.25)', fontSize: '0.8rem' }}>
                  <i className="bi bi-database-check me-1"></i> {t('nav.customCSV')}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* MOBILE NAV VIEW (Visible only on md viewports and smaller) */}
        <div className="d-lg-none">
          {isMobileSearchExpanded ? (
            /* MOBILE EXPANDED TAKE-OVER SEARCH VIEW */
            <div className="container py-2.5 d-flex align-items-center justify-content-between animate-fade-in w-100">
              <button 
                className="btn p-2 border-0 bg-transparent text-secondary d-flex align-items-center" 
                onClick={() => setIsMobileSearchExpanded(false)} 
                style={{ cursor: 'pointer' }}
              >
                <i className="bi bi-arrow-left fs-4" style={{ color: 'var(--brand-primary)' }}></i>
              </button>
              <div className="flex-grow-1 mx-2 position-relative">
                <input 
                  type="text"
                  autoFocus
                  className="form-control rounded-pill ps-4 pe-5 w-100 text-heading border-theme-subtle"
                  placeholder={t('nav.searchMobile')}
                  value={searchQuery || ''}
                  onChange={handleSearchChange}
                  style={{
                    height: '32px',
                    fontSize: '0.78rem',
                    backgroundColor: 'rgba(28, 68, 133, 0.04)',
                    border: '1px solid rgba(28, 68, 133, 0.1)'
                  }}
                />
                {searchQuery && (
                  <button 
                    className="btn position-absolute top-50 end-0 translate-middle-y me-2 border-0 bg-transparent py-0" 
                    onClick={() => setSearchQuery('')} 
                    style={{ cursor: 'pointer' }}
                  >
                    <i className="bi bi-x-circle-fill text-secondary"></i>
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* MOBILE STANDARD BRAND & ICON BAR */
            <div className="container py-2.5 d-flex align-items-center justify-content-between">
              {/* Left Side: Hamburger menu toggle and brand logo next to each other */}
              <div className="d-flex align-items-center gap-2">
                <button 
                  className={`hamburger-btn ${isMenuOpen ? 'is-open' : ''}`}
                  onClick={() => setIsMenuOpen(!isMenuOpen)} 
                  aria-label="Toggle menu directory"
                  aria-expanded={isMenuOpen}
                >
                  <span className="hamburger-icon">
                    <span className="bar top"></span>
                    <span className="bar mid"></span>
                    <span className="bar bot"></span>
                  </span>
                </button>
                <Link className="d-flex align-items-center text-decoration-none logo-link-hover" to="/">
                  <img 
                    src="/logo.svg" 
                    style={{ width: '32px', height: 'auto', marginRight: '6px' }} 
                    alt="E-Kaushalaya Hub Logo" 
                  />
                  <div className="d-flex flex-column text-start">
                    <span className="fw-extrabold lh-1" style={{ fontSize: '1.05rem', color: 'var(--brand-primary)', fontFamily: 'var(--font-heading)' }}>E-Kaushalaya Hub</span>
                    <small className="fw-bold" style={{ fontSize: '0.62rem', color: 'var(--brand-secondary)' }}>{t('nav.learningPlatform')}</small>
                  </div>
                </Link>
              </div>

              {/* Right Side: Language Switcher + Search Icon */}
              <div className="d-flex align-items-center gap-1">
                <LanguageSwitcher compact />
                <button 
                  className="btn p-2 border-0 bg-transparent text-secondary d-flex align-items-center" 
                  onClick={() => setIsMobileSearchExpanded(true)} 
                  style={{ cursor: 'pointer' }}
                  aria-label="Activate search"
                >
                  <i className="bi bi-search fs-4" style={{ color: 'var(--brand-primary)' }}></i>
                </button>
              </div>
            </div>
          )}

          {/* MOBILE GLASSMORPHIC BURGER DIRECTORY MENU DRAWER SHEET */}
          {isMenuOpen && (
            <div className="mobile-menu-drawer position-absolute w-100 px-3 py-2 border-bottom shadow-lg" 
                 style={{ 
                   top: '100%', 
                   left: 0, 
                   backgroundColor: 'rgba(255, 255, 255, 0.98)', 
                   backdropFilter: 'blur(20px)',
                   zIndex: 1000,
                   borderTop: '1px solid var(--border-subtle)',
                   animation: 'slideDownMenu 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                   maxHeight: '35vh',
                   overflowY: 'auto'
                 }}>
              <div className="d-flex flex-column gap-1 text-start">
                <span className="fw-bold small text-uppercase mb-1" style={{ letterSpacing: '0.08em', color: 'var(--brand-secondary)', fontSize: '0.62rem' }}>
                  {t('nav.menuDirectory')}
                </span>
                
                {/* Feedback Link */}
                <a 
                  href="https://forms.gle/fTqD15CNxV2U1vd8A" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className="mobile-menu-item d-flex align-items-center justify-content-between px-2 py-1 rounded-3 text-decoration-none"
                  style={{ backgroundColor: 'rgba(28, 68, 133, 0.04)', color: 'var(--brand-primary)', border: '1px solid rgba(28, 68, 133, 0.06)' }}
                >
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-chat-heart-fill text-danger" style={{ fontSize: '0.85rem' }}></i>
                    <span className="fw-bold" style={{ fontSize: '0.78rem' }}>&nbsp;{t('nav.feedbackSurvey')}</span>
                  </div>
                  <i className="bi bi-chevron-right text-muted" style={{ fontSize: '0.7rem' }}></i>
                </a>

                {/* Contact Link */}
                <Link 
                  to="/contact" 
                  onClick={() => setIsMenuOpen(false)}
                  className="mobile-menu-item d-flex align-items-center justify-content-between px-2 py-1 rounded-3 text-decoration-none"
                  style={{ backgroundColor: 'rgba(28, 68, 133, 0.04)', color: 'var(--brand-primary)', border: '1px solid rgba(28, 68, 133, 0.06)' }}
                >
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-geo-alt-fill text-primary" style={{ fontSize: '0.85rem' }}></i>
                    <span className="fw-bold" style={{ fontSize: '0.78rem' }}>&nbsp;{t('nav.contactMindstix')}</span>
                  </div>
                  <i className="bi bi-chevron-right text-muted" style={{ fontSize: '0.7rem' }}></i>
                </Link>

                {/* Mock Test Link */}
                <a 
                  href="https://play.google.com/store/apps/details?id=com.nimi.nimimocktest&hl=en&gl=US" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className="mobile-menu-item d-flex align-items-center justify-content-between px-2 py-1 rounded-3 text-decoration-none"
                  style={{ backgroundColor: 'rgba(140, 198, 63, 0.08)', color: 'var(--brand-secondary)', border: '1px solid rgba(140, 198, 63, 0.12)' }}
                >
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-play-btn-fill text-success" style={{ fontSize: '0.85rem' }}></i>
                    <span className="fw-bold" style={{ fontSize: '0.78rem' }}>&nbsp;{t('nav.mockTest')}</span>
                  </div>
                  <i className="bi bi-chevron-right text-muted" style={{ fontSize: '0.7rem' }}></i>
                </a>

                {/* NIMI Portal Link */}
                <a 
                  href="https://bharatskills.gov.in/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className="mobile-menu-item d-flex align-items-center justify-content-between px-2 py-1 rounded-3 text-decoration-none"
                  style={{ backgroundColor: 'rgba(0, 173, 239, 0.08)', color: 'var(--brand-accent)', border: '1px solid rgba(0, 173, 239, 0.12)' }}
                >
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-journal-bookmark-fill text-info" style={{ fontSize: '0.85rem' }}></i>
                    <span className="fw-bold" style={{ fontSize: '0.78rem' }}>&nbsp;{t('nav.nimiPortal')}</span>
                  </div>
                  <i className="bi bi-chevron-right text-muted" style={{ fontSize: '0.7rem' }}></i>
                </a>

                {/* Hidden File Input for internal CSV parsing */}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  accept=".csv" 
                  onChange={handleFileChange} 
                  style={{ display: 'none' }} 
                />

                {isCustomData && (
                  <div className="p-3 text-center rounded-3 bg-light border">
                    <span className="badge fw-bold px-3 py-2 rounded-pill shadow-sm" style={{ backgroundColor: 'rgba(140, 198, 63, 0.12)', color: 'var(--brand-secondary)', border: '1px solid rgba(140, 198, 63, 0.25)', fontSize: '0.78rem' }}>
                      <i className="bi bi-database-check me-1"></i> {t('nav.customCSVLoaded')}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Dynamic brand logo gradient stripe */}
        <div style={{ height: '3px', width: '100%', background: 'linear-gradient(90deg, var(--brand-secondary) 0%, var(--brand-accent) 50%, var(--brand-primary) 100%)' }}></div>
      </div>
    </nav>
  );
}
