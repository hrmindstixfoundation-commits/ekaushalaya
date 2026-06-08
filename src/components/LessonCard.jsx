import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import TextWrapper from './TextWrapper';
import { useLanguage } from '../services/i18n';

export default function LessonCard({ lesson, googleFormUrl }) {
  const { id, lesson_title, description, thumbnail, trade } = lesson;
  const [isHovered, setIsHovered] = useState(false);
  const { t } = useLanguage();

  // Verify if a Google Form is explicitly present in the CSV file for this lesson or module
  const csvGoogleFormUrl = (lesson.google_forms && lesson.google_forms.trim() !== '') 
    ? lesson.google_forms 
    : (googleFormUrl && googleFormUrl.trim() !== '' && googleFormUrl !== "https://docs.google.com/forms/d/e/1FAIpQLSfF5Z3-MindstixFeedbackForm2026/viewform?usp=sf_link")
      ? googleFormUrl 
      : null;
      
  const hasGoogleForm = !!csvGoogleFormUrl;

  return (
    <div 
      className="card h-100 glow-card overflow-hidden d-flex flex-column text-start" 
      style={{ 
        backgroundColor: 'var(--bg-secondary)', 
        border: '1px solid var(--border-subtle)', 
        borderRadius: '16px',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        transform: isHovered ? 'translateY(-6px)' : 'none',
        boxShadow: isHovered ? '0 15px 30px rgba(15, 23, 42, 0.08)' : '0 4px 6px -1px rgba(0, 0, 0, 0.01)'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Thumbnail Section */}
      <div className="position-relative overflow-hidden w-100" style={{ aspectRatio: '16/9', borderBottom: '1px solid var(--border-subtle)' }}>
        <Link to={`/lesson/${encodeURIComponent(id)}`} className="d-block w-100 h-100" style={{ textDecoration: 'none' }}>
          <img 
            src={thumbnail} 
            className="w-100 h-100 object-fit-cover" 
            style={{ 
              transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
              transform: isHovered ? 'scale(1.06)' : 'scale(1)',
              display: 'block'
            }}
            alt={lesson_title}
          />

          {/* Gradient scrim */}
          <div style={{
            position: 'absolute', inset: 0,
            background: isHovered
              ? 'linear-gradient(180deg, rgba(10,20,40,0.18) 0%, rgba(10,20,40,0.52) 100%)'
              : 'linear-gradient(180deg, rgba(10,20,40,0.05) 0%, rgba(10,20,40,0.32) 100%)',
            transition: 'background 0.35s ease'
          }} />

          {/* Professional Play Button */}
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <div style={{
              position: 'relative',
              width: isHovered ? '58px' : '50px',
              height: isHovered ? '58px' : '50px',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
            }}>
              {/* Glow ring */}
              <div style={{
                position: 'absolute', inset: '-4px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--brand-secondary), var(--brand-accent))',
                opacity: isHovered ? 1 : 0.7,
                transition: 'opacity 0.3s ease'
              }} />
              {/* Inner circle */}
              <div style={{
                position: 'relative',
                width: '100%', height: '100%',
                borderRadius: '50%',
                background: isHovered
                  ? 'linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-accent) 100%)'
                  : 'rgba(255,255,255,0.92)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: isHovered
                  ? '0 8px 24px rgba(28,68,133,0.45)'
                  : '0 4px 16px rgba(0,0,0,0.25)',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
              }}>
                {/* Play triangle SVG */}
                <svg
                  width="18" height="18"
                  viewBox="0 0 24 24"
                  fill={isHovered ? '#ffffff' : 'var(--brand-primary)'}
                  style={{ marginLeft: '2px', transition: 'fill 0.3s ease' }}
                >
                  <path d="M5 3.868v16.264c0 .948 1.04 1.5 1.843 1.001l13.214-8.132a1.17 1.17 0 0 0 0-2.002L6.843 2.867C6.04 2.368 5 2.92 5 3.868Z"/>
                </svg>
              </div>
            </div>
          </div>
        </Link>
      </div>

      {/* Body Content */}
      <div className="p-3.5 d-flex flex-column flex-grow-1" style={{ padding: '1.25rem' }}>
        <div className="mb-2">
          <span className="badge fw-bold px-2.5 py-1 rounded-pill" style={{ backgroundColor: '#e2ebf6', color: '#1e4b8f', fontSize: '0.64rem', letterSpacing: '0.04em' }}>
            {t(trade).toUpperCase()}
          </span>
        </div>
        <h3 className="h6 text-heading fw-bold mb-2" style={{ fontFamily: 'var(--font-heading)', color: 'var(--brand-primary)', fontWeight: '700', fontSize: '0.94rem', lineHeight: '1.4' }}>
          <TextWrapper size="sm" className="fw-bold">{t(lesson_title)}</TextWrapper>
        </h3>
        <p className="text-muted-custom small mb-3 flex-grow-1" style={{ fontSize: '0.78rem', lineHeight: '1.5', display: '-webkit-box', WebkitLineClamp: '3', WebkitBoxOrient: 'vertical', overflow: 'hidden', opacity: 0.9 }}>
          {t(description)}
        </p>

        {/* Footer Actions */}
        <div className="mt-auto border-top d-flex align-items-center gap-2" style={{ borderColor: 'rgba(15, 23, 42, 0.08)', paddingTop: '16px' }}>
          <Link 
            to={`/lesson/${encodeURIComponent(id)}`} 
            className="btn btn-sm d-inline-flex align-items-center justify-content-center gap-1.5 text-white shadow-sm fw-bold" 
            style={{ 
              borderRadius: '50px', 
              background: '#1e4b8f',
              border: 'none',
              fontSize: '0.78rem', 
              padding: '9px 18px',
              flex: '1 1 0%',
              transition: 'all 0.25s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#163b73';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#1e4b8f';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <i className="bi bi-play-fill" style={{ fontSize: '1rem' }}></i> {t('lessonCard.playVideo')}
          </Link>
          {hasGoogleForm && (
            <a 
              href={csvGoogleFormUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-sm d-inline-flex align-items-center justify-content-center gap-1 text-decoration-none fw-bold" 
              style={{ 
                borderRadius: '50px', 
                border: '1.5px solid #00adef',
                backgroundColor: '#ffffff',
                color: '#00adef', 
                fontSize: '0.78rem', 
                padding: '8px 18px',
                whiteSpace: 'nowrap',
                flex: '0 0 auto',
                transition: 'all 0.25s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#00adef';
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.color = '#00adef';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
              title="Take Evaluation Test"
            >
              <i className="bi bi-file-earmark-text" style={{ fontSize: '0.9rem' }}></i> {t('lessonCard.test')}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
