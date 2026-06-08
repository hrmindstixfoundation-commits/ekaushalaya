import React from 'react';
import { useParams, Link } from 'react-router-dom';
import LessonCard from '../components/LessonCard';
import PremiumBreadcrumb from '../components/PremiumBreadcrumb';
import { getLessons, getModuleGoogleForm, searchLessons, resolveTradeName, resolveSemesterName, resolveModuleName } from '../services/csvService';
import { useLanguage } from '../services/i18n';

export default function Lessons({ lessons, searchQuery = '', setSearchQuery }) {
  const { tradeName, semester, moduleName } = useParams();
  const { t } = useLanguage();
  const normalizedTrade = resolveTradeName(lessons, tradeName);
  const normalizedSemester = resolveSemesterName(lessons, normalizedTrade, semester);
  const normalizedModule = resolveModuleName(lessons, normalizedTrade, normalizedSemester, moduleName);

  // Retrieve lessons matching normalized trade + semester + module
  const matchedLessons = getLessons(lessons, normalizedTrade, normalizedSemester, normalizedModule);

  // Dynamically resolve trade and semester for flat route compatibility
  const resolvedTrade = normalizedTrade || (matchedLessons[0]?.trade || '');
  const resolvedSemester = normalizedSemester || (matchedLessons[0]?.semester || '');
  const resolvedModule = normalizedModule || (matchedLessons[0]?.module || moduleName);

  // Get module-level google form
  const moduleFormUrl = getModuleGoogleForm(lessons, resolvedTrade, resolvedSemester, resolvedModule);

  const backLink = (resolvedTrade && resolvedSemester)
    ? `/trade/${encodeURIComponent(resolvedTrade)}/semester/${encodeURIComponent(resolvedSemester)}`
    : '/';

  // Filter lessons dynamically based on query
  const filteredLessons = searchQuery.trim()
    ? searchLessons(matchedLessons, searchQuery)
    : matchedLessons;

  return (
    <div className="container py-5 flex-grow-1 text-start">
      <PremiumBreadcrumb
        backTo={backLink}
        crumbs={[
          { label: t('breadcrumb.home'), to: '/' },
          ...(resolvedTrade ? [{ label: t(resolvedTrade).toUpperCase(), to: `/trade/${encodeURIComponent(resolvedTrade)}` }] : []),
          ...(resolvedSemester ? [{ label: t(resolvedSemester), to: `/trade/${encodeURIComponent(resolvedTrade)}/semester/${encodeURIComponent(resolvedSemester)}` }] : []),
          { label: t(resolvedModule).toUpperCase() },
        ]}
      />

      {/* Page Header */}
      <div className="mb-5 pb-3 border-bottom" style={{ borderColor: 'var(--border-subtle)' }}>
        <h1 className="text-heading fw-bold display-6 m-0" style={{ fontFamily: 'var(--font-heading)', color: 'var(--brand-primary)', fontWeight: '800' }}>
          {t('lessons.title')}
        </h1>
        <p className="text-muted-custom mt-2 mb-0">
          {t('lessons.description')}
        </p>
      </div>

      {/* Lessons Grid & List layouts */}
      {filteredLessons.length > 0 ? (
        <>
          {/* Desktop 3-Column Grid Layout */}
          <div className="d-none d-md-block">
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              {filteredLessons.map(lesson => (
                <div className="col d-flex align-items-stretch" key={lesson.id}>
                  <LessonCard lesson={lesson} googleFormUrl={moduleFormUrl} />
                </div>
              ))}
            </div>
          </div>

          {/* Lessons Mobile List View Layout (Image 2 style elements compacted) */}
          <div className="d-block d-md-none">
            <div className="d-flex flex-column gap-3">
              {filteredLessons.map(lesson => {
                const csvGoogleFormUrl = (lesson.google_forms && lesson.google_forms.trim() !== '') 
                  ? lesson.google_forms 
                  : (moduleFormUrl && moduleFormUrl.trim() !== '' && moduleFormUrl !== "https://docs.google.com/forms/d/e/1FAIpQLSfF5Z3-MindstixFeedbackForm2026/viewform?usp=sf_link")
                    ? moduleFormUrl 
                    : null;
                const hasGoogleForm = !!csvGoogleFormUrl;

                return (
                  <div 
                    key={lesson.id} 
                    className="card glow-card overflow-hidden" 
                    style={{ 
                      backgroundColor: 'var(--bg-secondary)', 
                      border: '1px solid var(--border-subtle)', 
                      borderRadius: '16px',
                      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.02)'
                    }}
                  >
                    <div className="d-flex p-3 gap-3 align-items-center">
                      {/* Thumbnail on left */}
                      <div className="position-relative overflow-hidden flex-shrink-0" style={{ width: '120px', aspectRatio: '16/9', borderRadius: '10px' }}>
                        <Link to={`/lesson/${encodeURIComponent(lesson.id)}`} className="d-block w-100 h-100">
                          <img 
                            src={lesson.thumbnail} 
                            className="w-100 h-100 object-fit-cover" 
                            alt={lesson.lesson_title}
                          />
                          <div className="play-overlay" style={{ backgroundColor: 'rgba(15, 23, 42, 0.15)', position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(30, 41, 59, 0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <i className="bi bi-play-fill text-white" style={{ fontSize: '1.1rem', marginLeft: '2px' }}></i>
                            </div>
                          </div>
                        </Link>
                      </div>

                      {/* Details on right */}
                      <div className="d-flex flex-column justify-content-between flex-grow-1 overflow-hidden" style={{ minHeight: '68px' }}>
                        <div>
                          <div className="mb-1">
                            <span className="badge fw-bold px-2 py-0.5 rounded-pill" style={{ backgroundColor: '#e2ebf6', color: '#1e4b8f', fontSize: '0.58rem', letterSpacing: '0.04em' }}>
                              {t(lesson.trade).toUpperCase()}
                            </span>
                          </div>
                          <h4 className="fw-bold mb-1 text-heading text-truncate" style={{ fontSize: '0.84rem', color: 'var(--brand-primary)', fontFamily: 'var(--font-heading)' }}>
                            {t(lesson.lesson_title)}
                          </h4>
                          <p className="text-muted-custom m-0 text-truncate" style={{ fontSize: '0.74rem', opacity: 0.8 }}>
                            {t(lesson.description) || t('vp.watchVisualDemo')}
                          </p>
                        </div>

                        {/* Action CTAs */}
                        <div className="d-flex align-items-center gap-2 mt-2">
                          <Link 
                            to={`/lesson/${encodeURIComponent(lesson.id)}`} 
                            className="btn btn-sm d-inline-flex align-items-center justify-content-center gap-1 text-white fw-bold shadow-sm" 
                            style={{ 
                              borderRadius: '50px', 
                              background: '#1e4b8f',
                              border: 'none',
                              fontSize: '0.7rem', 
                              padding: '6px 14px',
                              flex: '1 1 0%'
                            }}
                          >
                            <i className="bi bi-play-fill"></i> {t('lessons.playVideo')}
                          </Link>
                          {hasGoogleForm && (
                            <a 
                              href={csvGoogleFormUrl} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="btn btn-sm d-inline-flex align-items-center justify-content-center gap-1 text-decoration-none fw-bold" 
                              style={{ 
                                borderRadius: '50px', 
                                border: '1.2px solid #00adef', 
                                backgroundColor: '#ffffff',
                                color: '#00adef', 
                                fontSize: '0.7rem', 
                                padding: '5px 14px',
                                whiteSpace: 'nowrap',
                                flex: '0 0 auto'
                              }}
                            >
                              <i className="bi bi-file-earmark-text" style={{ fontSize: '0.85rem' }}></i> {t('lessons.test')}
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      ) : (
        <div className="text-center text-muted py-5 border rounded-4" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
          <i className="bi bi-play-btn fs-2 mb-2 d-block" style={{ color: 'var(--brand-primary)' }}></i>
          <span>{t('lessons.noLessons')} "{searchQuery}".</span>
        </div>
      )}
    </div>
  );
}
