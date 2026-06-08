import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../services/i18n';

export default function HeroBanner({ videoCount = 0, tradeCount = 0 }) {
  const { t } = useLanguage();
  const [lastSession, setLastSession] = useState(null);

  useEffect(() => {
    const session = localStorage.getItem('iti_last_session');
    if (session) {
      setLastSession(session);
    }
  }, []);


  return (
    <>
    <style>{`
      @media (max-width: 576px) {
        .hero-banner-root {
          padding: 2rem 1rem 1.5rem 1rem !important;
        }
        .hero-title {
          font-size: 1.65rem !important;
          letter-spacing: -0.01em !important;
          line-height: 1.2 !important;
        }
        .hero-description {
          font-size: 0.82rem !important;
          line-height: 1.55 !important;
        }
        .hero-stat-number {
          font-size: 1.6rem !important;
        }
        .hero-stat-label {
          font-size: 0.72rem !important;
        }
        .hero-badge {
          font-size: 0.68rem !important;
          padding: 0.28rem 0.75rem !important;
        }
        .hero-sep {
          margin-top: 1.25rem !important;
          margin-bottom: 1.25rem !important;
        }
        .hero-btns {
          gap: 0.5rem !important;
          margin-bottom: 1.25rem !important;
        }
        .hero-btn {
          font-size: 0.8rem !important;
          padding: 0.4rem 1rem !important;
        }
        .hero-stats-row {
          gap: 0.75rem !important;
        }
      }
      @media (min-width: 577px) and (max-width: 768px) {
        .hero-banner-root {
          padding: 2.75rem 1.5rem 2.25rem 1.5rem !important;
        }
        .hero-title {
          font-size: 2.1rem !important;
        }
        .hero-description {
          font-size: 0.92rem !important;
        }
        .hero-stat-number {
          font-size: 2rem !important;
        }
      }

      /* Language Popup Styles */
      .lang-popup-overlay {
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(15, 23, 42, 0.55);
        backdrop-filter: blur(12px);
        animation: langPopupFadeIn 0.35s ease;
      }
      @keyframes langPopupFadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      .lang-popup-card {
        background: #ffffff;
        border-radius: 24px;
        max-width: 420px;
        width: 92%;
        overflow: hidden;
        box-shadow: 0 30px 60px rgba(28, 68, 133, 0.18), 0 6px 20px rgba(0,0,0,0.08);
        animation: langPopupSlideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      }
      @keyframes langPopupSlideUp {
        from { opacity: 0; transform: translateY(30px) scale(0.96); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      .lang-option-btn {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        padding: 14px 18px;
        border-radius: 14px;
        border: 2px solid transparent;
        cursor: pointer;
        transition: all 0.25s ease;
        background: rgba(28, 68, 133, 0.03);
        font-family: var(--font-heading);
      }
      .lang-option-btn:hover {
        background: rgba(28, 68, 133, 0.06);
        border-color: rgba(28, 68, 133, 0.12);
      }
      .lang-option-btn.selected {
        background: linear-gradient(135deg, rgba(28, 68, 133, 0.08) 0%, rgba(0, 173, 239, 0.08) 100%);
        border-color: var(--brand-primary);
        box-shadow: 0 4px 12px rgba(28, 68, 133, 0.1);
      }
    `}</style>


    <div className="hero-banner-root py-5 mb-4 position-relative overflow-hidden text-center rounded-4 border" 
         style={{ 
           background: 'var(--hero-gradient)',
           padding: '5rem 2rem 4rem 2rem',
           borderColor: 'rgba(0, 119, 204, 0.12)',
           boxShadow: '0 10px 30px rgba(0, 119, 204, 0.03)'
         }}>
      
      {/* Soft Background Accent Glows */}
      <div className="position-absolute" style={{
        top: '-10%',
        left: '-10%',
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, var(--hero-sphere1) 0%, transparent 70%)',
        filter: 'blur(30px)',
        zIndex: 0
      }}></div>
      <div className="position-absolute" style={{
        bottom: '-15%',
        right: '-10%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, var(--hero-sphere2) 0%, transparent 70%)',
        filter: 'blur(40px)',
        zIndex: 0
      }}></div>
 
      <div className="position-relative z-1 container">
        {/* NGO Tag */}
        <span className="hero-badge badge rounded-pill px-3 py-2 mb-3 fw-bold shadow-sm" 
              style={{ 
                backgroundColor: 'rgba(28, 68, 133, 0.06)', 
                color: 'var(--brand-primary)', 
                border: '1px solid rgba(28, 68, 133, 0.12)',
                fontSize: '0.8rem',
                letterSpacing: '0.04em'
              }}>
          {t('hero.badge')}
        </span>
        
        {/* Title */}
        <h1 className="fw-extrabold mb-3 hero-title" 
            style={{ 
              fontFamily: 'var(--font-heading)', 
              color: 'var(--text-heading)',
              fontSize: '3.1rem',
              letterSpacing: '-0.02em',
              lineHeight: '1.15'
            }}>
          {t('hero.titlePrefix')}<span style={{ background: 'linear-gradient(135deg, var(--brand-secondary) 0%, var(--brand-primary) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: '800' }}>{t('hero.titleHighlight')}</span>
        </h1>
        
        {/* Description */}
        <p className="hero-description text-muted-custom mx-auto mb-3" 
           style={{ 
             maxWidth: '780px', 
             fontSize: '1.12rem',
             lineHeight: '1.65',
             color: 'var(--text-secondary)'
           }}>
          {t('hero.description')}
        </p>
 
        {/* Action Buttons */}
        <div className="hero-btns d-flex justify-content-center gap-3 flex-wrap mb-4 pt-1">
          {lastSession && (
            <Link to={`/lesson/${encodeURIComponent(lastSession)}`}
               className="hero-btn btn px-4 py-2 fw-bold rounded-pill text-white shadow-sm hover-grow text-decoration-none"
               style={{ 
                 background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', 
                 border: 'none',
                 letterSpacing: '0.02em',
                 fontSize: '0.92rem'
               }}>
              <i className="bi bi-play-circle-fill me-2"></i>
              {t('hero.continueLearning') || 'Continue Learning'}
            </Link>
          )}
          <a href="#trades-section" 
             className={`hero-btn btn px-4 py-2 fw-bold rounded-pill shadow-sm hover-grow text-decoration-none ${lastSession ? 'btn-outline-primary' : 'text-white'}`}
             style={{ 
               background: lastSession ? 'transparent' : 'linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-accent) 100%)', 
               border: lastSession ? '2px solid var(--brand-primary)' : 'none',
               color: lastSession ? 'var(--brand-primary)' : '#fff',
               letterSpacing: '0.02em',
               fontSize: '0.92rem'
             }}>
            {t('hero.exploreCourses')}
          </a>
          <a href="#mission-section" 
             className="hero-btn btn btn-outline-primary px-4 py-2 fw-semibold rounded-pill hover-grow text-decoration-none"
             style={{ 
               color: 'var(--brand-primary)', 
               borderColor: 'var(--brand-primary)',
               backgroundColor: 'transparent',
               fontSize: '0.92rem'
             }}>
            {t('hero.ourMission')}
          </a>
        </div>
 
        {/* Separator */}
        <hr className="hero-sep my-4" style={{ opacity: 0.08, borderColor: 'var(--brand-primary)' }} />
 
        {/* NGO Impact Statistics */}
        <div className="hero-stats-row row g-3 justify-content-center">
          <div className="col-6 col-md-3 text-center">
            <h3 className="hero-stat-number fw-bold mb-1" style={{ fontSize: '2.5rem', background: 'linear-gradient(135deg, var(--brand-secondary) 0%, var(--brand-primary) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{videoCount.toLocaleString()}</h3>
            <span className="hero-stat-label text-muted-custom small fw-semibold" style={{ color: 'var(--text-secondary)', letterSpacing: '0.02em' }}>{t('hero.statVideos')}</span>
          </div>
          <div className="col-6 col-md-3 text-center">
            <h3 className="hero-stat-number fw-bold mb-1" style={{ fontSize: '2.5rem', background: 'linear-gradient(135deg, var(--brand-secondary) 0%, var(--brand-primary) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{tradeCount}</h3>
            <span className="hero-stat-label text-muted-custom small fw-semibold" style={{ color: 'var(--text-secondary)', letterSpacing: '0.02em' }}>{t('hero.statTrades')}</span>
          </div>
          <div className="col-6 col-md-3 text-center">
            <h3 className="hero-stat-number fw-bold mb-1" style={{ fontSize: '2.5rem', background: 'linear-gradient(135deg, var(--brand-secondary) 0%, var(--brand-primary) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>100%</h3>
            <span className="hero-stat-label text-muted-custom small fw-semibold" style={{ color: 'var(--text-secondary)', letterSpacing: '0.02em' }}>{t('hero.statFree')}</span>
          </div>
          <div className="col-6 col-md-3 text-center">
            <h3 className="hero-stat-number fw-bold mb-1" style={{ fontSize: '2.5rem', background: 'linear-gradient(135deg, var(--brand-secondary) 0%, var(--brand-primary) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{t('hero.statOffline')}</h3>
            <span className="hero-stat-label text-muted-custom small fw-semibold" style={{ color: 'var(--text-secondary)', letterSpacing: '0.02em' }}>{t('hero.statOfflineLabel')}</span>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
