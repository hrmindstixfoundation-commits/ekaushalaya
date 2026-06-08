import React from 'react';
import HeroBanner from '../components/HeroBanner';
import TradeCard from '../components/TradeCard';
import { getTrades, getLessons, searchLessons } from '../services/csvService';
import { useLanguage } from '../services/i18n';

export default function Home({ lessons, searchQuery = '', setSearchQuery }) {
  const { t } = useLanguage();
  // Extract unique trades
  const trades = getTrades(lessons);

  // Helper metrics per trade
  const getTradeMetrics = (tradeName) => {
    const tradeLessons = lessons.filter(item => item.trade.toLowerCase() === tradeName.toLowerCase());
    const uniqueModules = [...new Set(tradeLessons.map(item => item.module).filter(Boolean))].length;
    return {
      videoCount: tradeLessons.length,
      moduleCount: uniqueModules
    };
  };

  // Filter trades dynamically if user searches for a trade name specifically
  const filteredTrades = trades.filter(trade => 
    trade.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  // If there's a search query, show searched lessons directly as an OTT results tray!
  // This is highly functional and provides immediate feedback.
  const searchedLessons = searchQuery.trim() 
    ? searchLessons(lessons, searchQuery)
    : [];

  return (
    <div className="container py-4 flex-grow-1">
      {/* Hero Banner */}
      <HeroBanner videoCount={lessons.length} tradeCount={trades.length} />

      {/* Heading */}
      <div className="my-4">
        <h2 className="text-center text-heading mb-1" style={{ fontFamily: 'var(--font-heading)', color: 'var(--brand-primary)', fontWeight: '700' }}>
          {t('home.whatTrade')}
        </h2>
      </div>

      {/* Searched Lessons Tray (OTT Style search results) */}
      {searchQuery.trim() !== '' && (
        <div className="mb-5 text-start">
          <h3 className="mb-4 d-flex align-items-center gap-2" style={{ fontFamily: 'var(--font-heading)', color: 'var(--brand-primary)', fontSize: '1.4rem' }}>
            <i className="bi bi-search text-success"></i>
            {t('home.searchResults')} ({searchedLessons.length} {t('home.itemsFound')})
          </h3>
          {searchedLessons.length > 0 ? (
            <div className="row row-cols-1 row-cols-md-2 g-4">
              {searchedLessons.map(lesson => (
                <div className="col" key={lesson.id}>
                  <div className="card glow-card p-3 d-flex flex-row gap-3 align-items-center h-100" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)' }}>
                    <img 
                      src={lesson.thumbnail} 
                      alt={lesson.lesson_title} 
                      style={{ width: '120px', height: '80px', objectFit: 'cover', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}
                    />
                    <div className="flex-grow-1 overflow-hidden">
                      <span className="badge fw-bold mb-1" style={{ backgroundColor: 'rgba(28, 68, 133, 0.08)', color: 'var(--brand-primary)', fontSize: '0.65rem' }}>
                        {t(lesson.trade)}
                      </span>
                      <h4 className="text-heading h6 mb-1 text-truncate" style={{ fontFamily: 'var(--font-heading)', fontWeight: '600' }}>
                        {t(lesson.lesson_title)}
                      </h4>
                      <p className="text-muted-custom small mb-0 text-truncate" style={{ fontSize: '0.75rem' }}>
                        {t(lesson.module)}
                      </p>
                      <a href={`/lesson/${encodeURIComponent(lesson.id)}`} className="small fw-bold text-decoration-none mt-1.5 d-inline-block" style={{ color: 'var(--brand-primary)' }}>
                        {t('home.watchNow')} &rarr;
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted py-4">
              <i className="bi bi-exclamation-triangle text-warning fs-3 mb-2 d-block"></i>
              <span>{t('home.noLessonsMatch')}</span>
            </div>
          )}
          <hr className="my-5" style={{ borderColor: 'var(--border-subtle)' }} />
        </div>
      )}

      {/* Core Trades Section */}
      <div id="trades-section" className="mb-5 text-start">
        <div className="d-flex align-items-center gap-2 mb-4">
          <i className="bi bi-grid-fill fs-3" style={{ color: 'var(--brand-primary)' }}></i>
          <h2 className="text-heading m-0" style={{ fontFamily: 'var(--font-heading)', fontWeight: '700' }}>
            {t('home.coreTradesTitle')}
          </h2>
        </div>
        
        {filteredTrades.length > 0 ? (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
            {filteredTrades.map(tradeName => {
              const metrics = getTradeMetrics(tradeName);
              return (
                <TradeCard 
                  key={tradeName}
                  tradeName={tradeName}
                  videoCount={metrics.videoCount}
                  moduleCount={metrics.moduleCount}
                />
              );
            })}
          </div>
        ) : (
          <div className="text-center text-muted py-5 border rounded-4" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
            <i className="bi bi-cloud-upload text-primary fs-2 mb-2 d-block"></i>
            <span>{t('home.noTradesParsed')}</span>
          </div>
        )}
      </div>

      {/* NGO Mission & Initiatives section */}
      <div id="mission-section" className="row g-4 my-5 align-items-center text-start">
        <div className="col-12 col-lg-6">
          <div className="card p-4 h-100 glow-card" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)' }}>
            <span className="fw-bold small mb-2 d-block" style={{ letterSpacing: '0.05em', color: 'var(--brand-secondary)' }}>{t('home.digitalEducation')}</span>
            <h2 className="text-heading mb-3" style={{ fontFamily: 'var(--font-heading)', fontWeight: '700' }}>{t('home.visionImpact')}</h2>
            <p className="text-muted-custom mb-3" style={{ lineHeight: '1.6' }}>
              {t('home.visionP1')}
            </p>
            <p className="text-muted-custom mb-4" style={{ lineHeight: '1.6' }}>
              {t('home.visionP2')}
            </p>
            <div className="d-flex gap-4">
              <div>
                <h4 className="fw-bold mb-0" style={{ color: 'var(--brand-primary)' }}>60+</h4>
                <small className="text-muted-custom">{t('home.itiCenters')}</small>
              </div>
              <div className="border-start border-secondary-subtle ps-4">
                <h4 className="fw-bold mb-0" style={{ color: 'var(--brand-primary)' }}>150k+</h4>
                <small className="text-muted-custom">{t('home.worksheetsServed')}</small>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-6">
          <div className="row g-3">
            <div className="col-6">
              <div className="card p-3 h-100 glow-card text-center" style={{ border: '1px solid var(--border-subtle)' }}>
                <i className="bi bi-phone-vibrate fs-2 mb-2" style={{ color: 'var(--brand-primary)' }}></i>
                <h4 className="text-heading h6 fw-bold">{t('home.mobileFirst')}</h4>
                <p className="text-muted-custom small mb-0" style={{ fontSize: '0.78rem' }}>{t('home.mobileFirstDesc')}</p>
              </div>
            </div>
            <div className="col-6">
              <div className="card p-3 h-100 glow-card text-center" style={{ border: '1px solid var(--border-subtle)' }}>
                <i className="bi bi-lightning-charge fs-2 mb-2" style={{ color: 'var(--brand-secondary)' }}></i>
                <h4 className="text-heading h6 fw-bold">{t('home.offlineReady')}</h4>
                <p className="text-muted-custom small mb-0" style={{ fontSize: '0.78rem' }}>{t('home.offlineReadyDesc')}</p>
              </div>
            </div>
            <div className="col-6">
              <div className="card p-3 h-100 glow-card text-center" style={{ border: '1px solid var(--border-subtle)' }}>
                <i className="bi bi-hdd-network fs-2 mb-2" style={{ color: 'var(--brand-accent)' }}></i>
                <h4 className="text-heading h6 fw-bold">{t('home.lowBandwidth')}</h4>
                <p className="text-muted-custom small mb-0" style={{ fontSize: '0.78rem' }}>{t('home.lowBandwidthDesc')}</p>
              </div>
            </div>
            <div className="col-6">
              <div className="card p-3 h-100 glow-card text-center" style={{ border: '1px solid var(--border-subtle)' }}>
                <i className="bi bi-check2-circle fs-2 mb-2" style={{ color: 'var(--brand-primary)' }}></i>
                <h4 className="text-heading h6 fw-bold">{t('home.curatedContent')}</h4>
                <p className="text-muted-custom small mb-0" style={{ fontSize: '0.78rem' }}>{t('home.curatedContentDesc')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* NIMI & Bharat Skills Resource Referral Section */}
      <div 
        className="card glow-card my-5 text-start overflow-hidden animate-fade-in" 
        style={{ 
          background: 'linear-gradient(135deg, rgba(28, 68, 133, 0.04) 0%, rgba(0, 173, 239, 0.04) 100%)', 
          border: '1.5px solid rgba(28, 68, 133, 0.12)', 
          borderRadius: '24px',
          boxShadow: '0 8px 30px rgba(28, 68, 133, 0.04)'
        }}
      >
        <div className="p-4 p-md-5 d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-4">
          <div style={{ flex: '1 1 0%', maxWidth: '780px' }}>
            <span className="badge fw-bold uppercase mb-3 d-inline-flex align-items-center gap-1.5" style={{ letterSpacing: '0.06em', backgroundColor: 'rgba(28, 68, 133, 0.08)', color: 'var(--brand-primary)', fontSize: '0.72rem', padding: '6px 12px', borderRadius: '6px' }}>
              <i className="bi bi-award-fill"></i>
              {t('home.govResources')}
            </span>
            <h3 className="h3 text-heading fw-bold mb-3" style={{ fontFamily: 'var(--font-heading)', color: 'var(--brand-primary)', fontWeight: '800', fontSize: '1.55rem', letterSpacing: '-0.02em' }}>
              {t('home.nimiTitle')}
            </h3>
            <p className="text-muted-custom small mb-0" style={{ fontSize: '0.86rem', lineHeight: '1.6', opacity: 0.9 }}>
              {t('home.nimiDesc')}
            </p>
          </div>
          <div className="d-flex flex-column gap-2.5 justify-content-center flex-shrink-0" style={{ minWidth: '220px' }}>
            <a 
              href="https://play.google.com/store/apps/details?id=com.nimi.nimimocktest&hl=en&gl=US" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn d-inline-flex align-items-center justify-content-center gap-2 shadow-sm text-white fw-bold"
              style={{ 
                fontSize: '0.8rem', 
                height: '38px',
                borderRadius: '50px',
                background: 'var(--brand-primary)',
                border: 'none',
                padding: '0 24px',
                transition: 'all 0.25s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#14356b';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--brand-primary)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <i className="bi bi-play-btn-fill"></i>
              {t('home.nimiMockTestApp')}
            </a>
            &nbsp;
            <a 
              href="https://bharatskills.gov.in/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn d-inline-flex align-items-center justify-content-center gap-2 shadow-sm fw-bold"
              style={{ 
                fontSize: '0.8rem', 
                height: '38px',
                borderRadius: '50px',
                border: '1.5px solid var(--brand-accent)',
                backgroundColor: '#ffffff',
                color: 'var(--brand-accent)',
                padding: '0 24px',
                transition: 'all 0.25s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--brand-accent)';
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.color = 'var(--brand-accent)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <i className="bi bi-box-arrow-up-right"></i>
              {t('home.visitBharatSkills')}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
