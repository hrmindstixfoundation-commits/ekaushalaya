import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../services/i18n';

export default function SemesterCard({ tradeName, semesterName, videoCount, moduleCount }) {
  const [isHovered, setIsHovered] = useState(false);
  const { t } = useLanguage();

  return (
    <div className="col-12 col-md-6 mb-4 d-flex justify-content-center">
      <Link 
        to={`/trade/${encodeURIComponent(tradeName)}/semester/${encodeURIComponent(semesterName)}`} 
        className="text-decoration-none w-100 animate-fade-in" 
        style={{ maxWidth: '440px' }}
      >
        <div 
          className="card p-4 text-center"
          style={{
            backgroundColor: '#ffffff',
            border: isHovered ? '1.5px solid #00adef' : '1px solid rgba(0, 173, 239, 0.22)',
            borderRadius: '24px',
            boxShadow: isHovered 
              ? '0 20px 40px rgba(0, 173, 239, 0.1)' 
              : '0 8px 30px rgba(0, 173, 239, 0.03)',
            transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            transform: isHovered ? 'translateY(-6px)' : 'none',
            paddingTop: '2.5rem',
            paddingBottom: '1.8rem'
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Book Icon Box */}
          <div 
            className="mx-auto mb-4.5 d-flex align-items-center justify-content-center" 
            style={{ 
              width: '68px', 
              height: '68px', 
              borderRadius: '20px', 
              backgroundColor: '#e6f7fd',
              transition: 'all 0.3s ease',
              transform: isHovered ? 'scale(1.05)' : 'scale(1)'
            }}
          >
            <i 
              className="bi bi-journal-bookmark-fill" 
              style={{ 
                fontSize: '2rem', 
                color: '#1e4b8f' 
              }}
            ></i>
          </div>

          {/* Trade - Semester Title */}
          <h3 
            className="fw-bold mb-2.5" 
            style={{ 
              fontFamily: 'var(--font-heading)', 
              fontWeight: '800', 
              color: '#0f172a',
              fontSize: '1.3rem',
              letterSpacing: '-0.015em',
              lineHeight: '1.2'
            }}
          >
            {t(tradeName).toUpperCase()} - {t(semesterName).toUpperCase()}
          </h3>

          {/* Description Block */}
          <p 
            className="small mb-4"
            style={{ 
              fontSize: '0.86rem', 
              lineHeight: '1.65', 
              color: '#64748b',
              maxWidth: '340px',
              margin: '0 auto 1.8rem auto'
            }}
          >
            {t('semesterCard.description')}
          </p>

          {/* Separation line */}
          <div 
            style={{ 
              borderTop: '1px solid rgba(15, 23, 42, 0.06)',
              margin: '0 0 1.25rem 0'
            }}
          ></div>

          {/* Bottom Metrics Details */}
          <div className="d-flex justify-content-between align-items-center px-2">
            <span 
              className="d-flex align-items-center gap-2"
              style={{ color: '#475569', fontSize: '0.92rem', fontWeight: '500' }}
            >
              <i 
                className="bi bi-collection-play-fill" 
                style={{ color: '#8cc63f', fontSize: '1.15rem' }}
              ></i>
              {moduleCount} {t('semesterCard.modules')}
            </span>
            <span 
              style={{ 
                color: '#1e4b8f', 
                fontSize: '0.92rem', 
                fontWeight: '700' 
              }}
            >
              {videoCount} {t('semesterCard.videoLessons')}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}
