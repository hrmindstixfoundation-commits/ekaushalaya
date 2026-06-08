import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../services/i18n';

export default function TradeCard({ tradeName, videoCount, moduleCount }) {
  const { t } = useLanguage();
  const normalizedKey = tradeName.toLowerCase();

  const TRADE_ICONS = {
    chnm: 'bi-cpu',
    fitter: 'bi-tools',
    electrician: 'bi-lightning-charge',
    copa: 'bi-laptop',
    welder: 'bi-fire',
    mechanic: 'bi-gear-wide-connected',
    turner: 'bi-arrow-repeat',
    draftsman: 'bi-pencil-ruler'
  };

  const iconClass = TRADE_ICONS[normalizedKey] || 'bi-book-half';
  const description = t(`tradeCard.desc.${normalizedKey}`) !== `tradeCard.desc.${normalizedKey}` 
    ? t(`tradeCard.desc.${normalizedKey}`)
    : t('tradeCard.desc.default');

  return (
    <div className="col">
      <Link to={`/trade/${encodeURIComponent(tradeName)}`} className="text-decoration-none h-100 d-block">
        
        {/* MOBILE COMPACT VIEW */}
        <div className="card trade-card p-3 text-start h-100 d-md-none glow-card" style={{ border: '1px solid var(--border-subtle)' }}>
          <div className="d-flex align-items-center gap-3">
            <div className="d-inline-flex m-0 align-items-center justify-content-center" 
                 style={{ 
                   width: '42px', 
                   height: '42px', 
                   minWidth: '42px', 
                   fontSize: '1.2rem', 
                   borderRadius: '10px', 
                   background: 'linear-gradient(135deg, rgba(140, 198, 63, 0.12) 0%, rgba(0, 173, 239, 0.12) 100%)',
                   color: 'var(--brand-primary)'
                 }}>
              <i className={`bi ${iconClass}`}></i>
            </div>
            
            <div className="flex-grow-1 overflow-hidden">
              <h3 className="h6 text-heading text-truncate m-0" style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--brand-primary)' }}>
                {t(tradeName).toUpperCase()}
              </h3>
              <div className="d-flex gap-3 mt-1" style={{ fontSize: '0.72rem' }}>
                <span className="text-muted-custom">
                  <i className="bi bi-folder-fill me-1" style={{ color: 'var(--brand-secondary)' }}></i>
                  {moduleCount} {moduleCount === 1 ? t('tradeCard.mod') : t('tradeCard.mods')}
                </span>
                <span className="fw-semibold" style={{ color: 'var(--brand-accent)' }}>
                  <i className="bi bi-collection-play-fill me-1"></i>
                  {videoCount} {videoCount === 1 ? t('tradeCard.lec') : t('tradeCard.lecs')}
                </span>
              </div>
            </div>
            
            <span className="trade-arrow-icon">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </div>
        </div>

        {/* DESKTOP/TABLET DETAILED VIEW */}
        <div className="card trade-card p-4 text-start h-100 d-none d-md-flex" style={{ border: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-secondary)' }}>
          <div className="trade-icon-container">
            <i className={`bi ${iconClass}`}></i>
          </div>

          <h3 className="h4 text-heading mb-2" style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--brand-primary)' }}>
            {t(tradeName).toUpperCase()}
          </h3>
          
          <p className="text-muted-custom small mb-4 flex-grow-1" style={{ fontSize: '0.88rem', lineHeight: '1.45' }}>
            {description}
          </p>

          <div className="d-flex justify-content-between align-items-center mt-auto border-top pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
            <span className="text-muted-custom small">
              <i className="bi bi-folder-fill me-1" style={{ color: 'var(--brand-secondary)' }}></i>
              {moduleCount} {moduleCount === 1 ? t('tradeCard.module') : t('tradeCard.modules')}
            </span>
            <span className="trade-arrow-pill fw-bold" style={{ color: 'var(--brand-primary)' }}>
              {videoCount} {videoCount === 1 ? t('tradeCard.lecture') : t('tradeCard.lectures')}
              <span className="trade-arrow-icon ms-2">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </span>
          </div>
        </div>

      </Link>
    </div>
  );
}
