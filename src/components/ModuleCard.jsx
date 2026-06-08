import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import TextWrapper from './TextWrapper';
import { useLanguage } from '../services/i18n';

const TRADE_ICONS = {
  chnm: 'bi-cpu',
  fitter: 'bi-wrench-adjustable-circle',
  electrician: 'bi-lightning-charge',
  copa: 'bi-pc-display',
  welder: 'bi-fire',
  mechanic: 'bi-gear-wide-connected',
  turner: 'bi-tools',
  draftsman: 'bi-rulers',
};

const TRADE_COLORS = {
  chnm: { primary: '#0088cc', bg: '#e6f4fd', gradient: 'linear-gradient(135deg, #0088cc 0%, #00adef 100%)' },
  fitter: { primary: '#e67e22', bg: '#fef3e6', gradient: 'linear-gradient(135deg, #e67e22 0%, #f5a623 100%)' },
  electrician: { primary: '#d4a017', bg: '#fef9e7', gradient: 'linear-gradient(135deg, #d4a017 0%, #f1c40f 100%)' },
  copa: { primary: '#27ae60', bg: '#e8f8f0', gradient: 'linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)' },
  welder: { primary: '#c0392b', bg: '#fbeae9', gradient: 'linear-gradient(135deg, #c0392b 0%, #e74c3c 100%)' },
  mechanic: { primary: '#8e44ad', bg: '#f3eaf8', gradient: 'linear-gradient(135deg, #8e44ad 0%, #a569bd 100%)' },
  turner: { primary: '#16a085', bg: '#e8f6f3', gradient: 'linear-gradient(135deg, #16a085 0%, #1abc9c 100%)' },
  draftsman: { primary: '#2c3e50', bg: '#ebedef', gradient: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)' },
};

export default function ModuleCard({ tradeName, semesterName, moduleName, lessonCount, googleFormUrl }) {
  const [isHovered, setIsHovered] = useState(false);
  const { t } = useLanguage();
  const tradeKey = tradeName.toLowerCase();
  const colors = TRADE_COLORS[tradeKey] || TRADE_COLORS.copa;
  const icon = TRADE_ICONS[tradeKey] || 'bi-book';

  const handleTakeTest = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (googleFormUrl) {
      window.open(googleFormUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const linkTo = `/trade/${encodeURIComponent(tradeName)}/semester/${encodeURIComponent(semesterName)}/module/${encodeURIComponent(moduleName)}`;

  return (
    <>
      {/* ═══════════════ DESKTOP & TABLET CARD ═══════════════ */}
      <div className="col-12 col-md-6 col-lg-4 mb-4 d-none d-md-block">
        <Link to={linkTo} className="text-decoration-none h-100 d-block">
          <div
            style={{
              backgroundColor: '#ffffff',
              border: isHovered ? `1.5px solid ${colors.primary}` : '1px solid rgba(0,0,0,0.06)',
              borderRadius: '20px',
              boxShadow: isHovered
                ? `0 16px 40px rgba(0,0,0,0.08)`
                : '0 4px 16px rgba(0,0,0,0.04)',
              transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
              transform: isHovered ? 'translateY(-6px)' : 'none',
              padding: '2rem 1.75rem 1.5rem',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Icon Badge */}
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                backgroundColor: colors.bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem',
                transition: 'transform 0.3s ease',
                transform: isHovered ? 'scale(1.08)' : 'scale(1)',
              }}
            >
              <i className={`bi ${icon}`} style={{ fontSize: '1.6rem', color: colors.primary }}></i>
            </div>

            {/* Title */}
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: '800',
                fontSize: '1.15rem',
                color: '#0f172a',
                margin: '0 0 0.35rem 0',
                lineHeight: '1.25',
              }}
            >
              <TextWrapper size="sm" className="fw-bold">{t(moduleName)}</TextWrapper>
            </h3>

            {/* Trade & Year Meta */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: '700',
                  letterSpacing: '0.06em',
                  color: '#ffffff',
                  backgroundColor: colors.primary,
                  padding: '0.2rem 0.6rem',
                  borderRadius: '6px',
                  lineHeight: '1.4',
                }}
              >
                {t(tradeName).toUpperCase()}
              </span>
              <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: '500' }}>
                {t(semesterName)}
              </span>
            </div>

            {/* Description */}
            <p style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: '1.55', margin: '0 0 auto 0' }}>
              {t('moduleCard.description')}
            </p>

            {/* Divider + Footer */}
            <div style={{ borderTop: '1px solid rgba(0,0,0,0.05)', marginTop: '1.25rem', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.82rem', color: '#475569', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <i className="bi bi-play-circle-fill" style={{ color: colors.primary, fontSize: '1rem' }}></i>
                {lessonCount} {lessonCount === 1 ? t('moduleCard.video') : t('moduleCard.videos')}
              </span>
              {googleFormUrl && (
                <button
                  onClick={handleTakeTest}
                  style={{
                    background: colors.gradient,
                    border: 'none',
                    borderRadius: '10px',
                    padding: '0.45rem 1rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontSize: '0.78rem',
                    color: '#ffffff',
                    fontFamily: 'var(--font-heading)',
                    letterSpacing: '0.02em',
                  }}
                >
                  <i className="bi bi-file-earmark-check me-1"></i>
                  {t('moduleCard.takeTest')}
                </button>
              )}
            </div>
          </div>
        </Link>
      </div>

      {/* ═══════════════ MOBILE LIST VIEW ═══════════════ */}
      <div className="col-12 mb-3 d-md-none">
        <Link to={linkTo} className="text-decoration-none d-block">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '1rem 1.15rem',
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              border: '1px solid rgba(0,0,0,0.06)',
              boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
              transition: 'all 0.25s ease',
            }}
          >
            {/* Icon */}
            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '14px',
                backgroundColor: colors.bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <i className={`bi ${icon}`} style={{ fontSize: '1.4rem', color: colors.primary }}></i>
            </div>

            {/* Content */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <h4
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: '700',
                  fontSize: '0.95rem',
                  color: '#0f172a',
                  margin: '0 0 0.2rem 0',
                  lineHeight: '1.25',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                <TextWrapper size="sm" className="fw-bold">{t(moduleName)}</TextWrapper>
              </h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: '700',
                    letterSpacing: '0.05em',
                    color: '#ffffff',
                    backgroundColor: colors.primary,
                    padding: '0.12rem 0.5rem',
                    borderRadius: '5px',
                    lineHeight: '1.5',
                  }}
                >
                  {t(tradeName).toUpperCase()}
                </span>
                <span style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: '500' }}>
                  {t(semesterName)}
                </span>
                <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>•</span>
                <span style={{ fontSize: '0.72rem', color: colors.primary, fontWeight: '600' }}>
                  {lessonCount} {lessonCount === 1 ? t('moduleCard.video') : t('moduleCard.videos')}
                </span>
              </div>
            </div>

            {/* Right Action */}
            {googleFormUrl ? (
              <button
                onClick={handleTakeTest}
                style={{
                  background: colors.gradient,
                  border: 'none',
                  borderRadius: '10px',
                  padding: '0.4rem 0.85rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  fontSize: '0.72rem',
                  color: '#ffffff',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {t('lessons.test')}
              </button>
            ) : (
              <i className="bi bi-chevron-right" style={{ color: '#cbd5e1', fontSize: '1.1rem', flexShrink: 0 }}></i>
            )}
          </div>
        </Link>
      </div>
    </>
  );
}
