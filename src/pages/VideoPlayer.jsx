import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import PremiumBreadcrumb from '../components/PremiumBreadcrumb';
import { getLessonById, getLessons, getModuleGoogleForm, getCoursePlaylist, searchLessons } from '../services/csvService';
import { useLanguage } from '../services/i18n';

export default function VideoPlayer({ lessons }) {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useLanguage();

  useEffect(() => {
    if (lessonId) {
      localStorage.setItem('iti_last_session', lessonId);
      window.dispatchEvent(new Event('iti_session_update'));
    }
  }, [lessonId]);

  const [autoplay, setAutoplay] = useState(() => {
    const saved = localStorage.getItem('iti_autoplay');
    return saved !== null ? JSON.parse(saved) : true;
  });
  const [countdown, setCountdown] = useState(null);
  const [showTestModal, setShowTestModal] = useState(false);
  const [showVictoryCard, setShowVictoryCard] = useState(false);
  const [showFeedbackPopup, setShowFeedbackPopup] = useState(false);

  const lesson = getLessonById(lessons, lessonId);

  const worksheetUrl = lesson?.pdf_drive_id
    ? `https://drive.google.com/uc?export=download&id=${lesson.pdf_drive_id}`
    : '#';

  useEffect(() => {
    localStorage.setItem('iti_autoplay', JSON.stringify(autoplay));
  }, [autoplay]);

  const navigateToLesson = useCallback((id) => {
    setCountdown(null);
    navigate(`/lesson/${encodeURIComponent(id)}`);
  }, [navigate]);

  if (!lesson) {
    return (
      <div className="container py-5 flex-grow-1 text-center">
        <i className="bi bi-exclamation-triangle text-neon fs-1 mb-3 d-block"></i>
        <h2 className="text-white">{t('vp.lessonNotFound')}</h2>
        <p className="text-muted-custom mb-4">{t('vp.lessonNotFoundDesc')}</p>
        <Link to="/" className="btn-neon text-decoration-none">{t('vp.backToHome')}</Link>
      </div>
    );
  }

  const { lesson_title, description, youtube_video_id, youtube_download_link, trade, semester, module } = lesson;

  const coursePlaylist = getCoursePlaylist(lessons, trade, semester);
  const activeIndex = coursePlaylist.findIndex(item => item.id === lessonId);
  const nextLesson = activeIndex !== -1 && activeIndex + 1 < coursePlaylist.length ? coursePlaylist[activeIndex + 1] : null;

  const currentModuleLessons = coursePlaylist.filter(
    item => item.module.toLowerCase() === module.toLowerCase()
  );
  const isLastLessonOfCurrentModule = currentModuleLessons.length > 0 && lessonId === currentModuleLessons[currentModuleLessons.length - 1].id;

  // Verify if a Google Form is explicitly present in the CSV file for this lesson or module
  const csvGoogleFormUrl = (lesson.google_forms && lesson.google_forms.trim() !== '') 
    ? lesson.google_forms 
    : getModuleGoogleForm(lessons, trade, semester, module);
      
  const hasGoogleForm = !!(csvGoogleFormUrl && csvGoogleFormUrl.trim() !== '');
  const moduleFormUrl = hasGoogleForm ? csvGoogleFormUrl : "https://docs.google.com/forms/d/e/1FAIpQLSfF5Z3-MindstixFeedbackForm2026/viewform?usp=sf_link";

  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      setCountdown(null);
      if (nextLesson) {
        navigateToLesson(nextLesson.id);
      }
      return;
    }
    const timer = setTimeout(() => {
      setCountdown(prev => prev - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [countdown, nextLesson, navigateToLesson]);

  useEffect(() => {
    let tag = document.getElementById('youtube-iframe-api');
    if (!tag) {
      tag = document.createElement('script');
      tag.id = 'youtube-iframe-api';
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }

    let player;

    const createPlayer = () => {
      if (!window.YT || !window.YT.Player || !youtube_video_id) return;
      player = new window.YT.Player('youtube-player-frame', {
        videoId: youtube_video_id,
        playerVars: {
          autoplay: 1,
          rel: 0,
          enablejsapi: 1,
        },
        events: {
          onStateChange: (event) => {
            if (event.data === 0) {
              if (isLastLessonOfCurrentModule) {
                setShowFeedbackPopup(true);
              } else if (autoplay && nextLesson) {
                setCountdown(5);
              }
            }
          }
        }
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
    } else {
      window.onYouTubeIframeAPIReady = createPlayer;

      const checkYT = setInterval(() => {
        if (window.YT && window.YT.Player) {
          createPlayer();
          clearInterval(checkYT);
        }
      }, 500);
      return () => clearInterval(checkYT);
    }

    return () => {
      if (player && player.destroy) {
        player.destroy();
      }
    };
  }, [youtube_video_id, autoplay, nextLesson, isLastLessonOfCurrentModule]);

  const lastCurrentModuleIndex = coursePlaylist.findLastIndex(
    item => item.module.toLowerCase() === module.toLowerCase()
  );

  const nextModuleFirstLesson = lastCurrentModuleIndex !== -1 && lastCurrentModuleIndex + 1 < coursePlaylist.length
    ? coursePlaylist[lastCurrentModuleIndex + 1]
    : null;
  const nextModuleName = nextModuleFirstLesson ? nextModuleFirstLesson.module : null;

  // All lessons under the next module
  const nextModuleLessons = nextModuleName
    ? coursePlaylist.filter(item => item.module.toLowerCase() === nextModuleName.toLowerCase())
    : [];

  // ═══ PREVIOUS MODULE computation ═══
  const firstCurrentModuleIndex = coursePlaylist.findIndex(
    item => item.module.toLowerCase() === module.toLowerCase()
  );
  const prevModuleLastLesson = firstCurrentModuleIndex > 0
    ? coursePlaylist[firstCurrentModuleIndex - 1]
    : null;
  const prevModuleName = prevModuleLastLesson ? prevModuleLastLesson.module : null;
  const prevModuleLessons = prevModuleName
    ? coursePlaylist.filter(item => item.module.toLowerCase() === prevModuleName.toLowerCase())
    : [];

  const handleDownload = (e, url) => {
    if (!url || url === '#') {
      e.preventDefault();
      alert("No download resource available for this lesson.");
    }
  };

  // Active search filtering in Sidebar
  const isSearchActive = searchQuery.trim() !== '';
  const searchResults = isSearchActive
    ? searchLessons(coursePlaylist, searchQuery)
    : [];

  return (
    <div className="container py-5 flex-grow-1 text-start sticky-mobile-padding">
      <PremiumBreadcrumb
        backTo={`/trade/${encodeURIComponent(trade)}/semester/${encodeURIComponent(semester)}/module/${encodeURIComponent(module)}`}
        crumbs={[
          { label: t('breadcrumb.home'), to: '/' },
          { label: t(trade).toUpperCase(), to: `/trade/${encodeURIComponent(trade)}` },
          { label: t(semester), to: `/trade/${encodeURIComponent(trade)}/semester/${encodeURIComponent(semester)}` },
          { label: t(module) },
        ]}
      />

      <div className="row g-4">
        {/* Main Video & Details Panel */}
        <div className="col-12 col-lg-8">
          {/* Responsive YouTube Embed */}
          <div className="video-responsive mb-4 position-relative">
            {youtube_video_id ? (
              <div className="position-absolute w-100 h-100 top-0 start-0">
                <div id="youtube-player-frame" className="w-100 h-100"></div>
              </div>
            ) : (
              <div className="position-absolute w-100 h-100 d-flex flex-column align-items-center justify-content-center bg-dark text-muted">
                <i className="bi bi-camera-video-off fs-1 mb-2 text-neon"></i>
                <span>{t('vp.noVideoEmbed')}</span>
              </div>
            )}

            {/* Premium Autoplay Countdown Overlay */}
            {countdown !== null && (
              <div className="autoplay-overlay">
                <div className="yt-autoplay-card">
                  <div className="yt-autoplay-header">
                    <span className="yt-tag">{t('vp.upNextInCourse')}</span>
                    <span className="yt-autoplay-countdown">{t('vp.playingIn')} <strong>{countdown}s</strong></span>
                  </div>

                  <div className="yt-autoplay-body">
                    {nextLesson?.thumbnail && (
                      <div className="yt-thumb-container">
                        <img
                          src={nextLesson.thumbnail}
                          alt={nextLesson.lesson_title}
                          className="yt-thumb-image"
                        />
                        <div className="yt-thumb-fade" />
                        <div className="yt-thumb-play">
                          <i className="bi bi-play-fill"></i>
                        </div>
                      </div>
                    )}
                    <div className="yt-preview-content">
                      <span className="text-muted-custom yt-preview-label">{t('vp.upNextInCourse')}</span>
                      <h4 className="yt-preview-title">{nextLesson?.lesson_title}</h4>
                      <p className="text-muted-custom yt-preview-module">{nextLesson?.module}</p>
                      <div className="yt-progress-bar">
                        <div style={{ width: `${(countdown / 5) * 100}%` }} />
                      </div>
                    </div>
                  </div>

                  <div className="yt-autoplay-actions">
                    <button
                      onClick={() => { if (nextLesson) navigateToLesson(nextLesson.id); }}
                      className="btn yt-autoplay-btn yt-autoplay-btn-primary"
                    >
                      <i className="bi bi-play-fill"></i>
                      {t('vp.playNow')}
                    </button>
                    <button
                      onClick={() => setCountdown(null)}
                      className="btn yt-autoplay-btn yt-autoplay-btn-secondary"
                    >
                      {t('vp.cancel')}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Victory Course Completed Card */}
            {showVictoryCard && (
              <div className="autoplay-overlay">
                <div className="card border-0 p-4 rounded-4 shadow-lg text-center" style={{ backgroundColor: '#ffffff', border: '1px solid var(--brand-secondary)', maxWidth: '420px', width: '90%', boxShadow: '0 10px 30px rgba(140, 198, 63, 0.12)' }}>
                  <div className="fs-1 text-success mb-2 animate-bounce">🏆</div>
                  <span className="uppercase small fw-bold mb-1 d-block" style={{ letterSpacing: '0.15em', fontSize: '0.78rem', color: 'var(--brand-secondary)' }}>
                    {t('vp.courseComplete')}
                  </span>
                  <h4 className="text-heading fw-bold h4 mb-2" style={{ fontFamily: 'var(--font-heading)', color: 'var(--brand-primary)', fontWeight: '700' }}>
                    {t('vp.allModulesFinished')}
                  </h4>
                  <p className="text-muted-custom small mb-4" style={{ fontSize: '0.85rem' }}>
                    {t('vp.courseCompleteDesc1')} **{trade.toUpperCase()}** ({semester}). {t('vp.courseCompleteDesc2')}
                  </p>
                  <div className="d-flex flex-column gap-2 justify-content-center">
                    {hasGoogleForm && (
                      <button
                        onClick={() => {
                          setShowVictoryCard(false);
                          setShowTestModal(true);
                        }}
                        className="btn py-2.5 px-4 text-uppercase fw-bold text-white shadow-sm"
                        style={{ background: 'linear-gradient(135deg, var(--brand-secondary) 0%, var(--brand-primary) 100%)', border: 'none', fontSize: '0.85rem', borderRadius: '50px' }}
                      >
                        {t('vp.takeFinalAssessment')}
                      </button>
                    )}
                    <button
                      onClick={() => setShowVictoryCard(false)}
                      className="btn py-2.5 px-4 rounded-pill shadow-sm"
                      style={{ border: '1px solid var(--border-subtle)', backgroundColor: 'rgba(28, 68, 133, 0.04)', color: 'var(--brand-primary)', fontSize: '0.85rem', fontWeight: '600' }}
                    >
                      {t('vp.keepReviewing')}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Video Metadata */}
          <div className="mb-4">
            <div className="d-flex flex-wrap gap-2 mb-2">
              <Link
                to={`/trade/${encodeURIComponent(trade)}`}
                className="badge badge-breadcrumb-hover fw-bold px-2.5 py-1 rounded-pill shadow-sm text-decoration-none"
                style={{ backgroundColor: 'rgba(28, 68, 133, 0.08)', color: 'var(--brand-primary)', border: '1px solid rgba(28, 68, 133, 0.12)', fontSize: '0.75rem' }}
                title={`Go to ${trade.toUpperCase()} Trade`}
              >
                {trade.toUpperCase()}
              </Link>
              <Link
                to={`/trade/${encodeURIComponent(trade)}/semester/${encodeURIComponent(semester)}`}
                className="badge badge-breadcrumb-hover fw-bold px-2.5 py-1 rounded-pill shadow-sm text-decoration-none"
                style={{ backgroundColor: 'rgba(28, 68, 133, 0.08)', color: 'var(--brand-primary)', border: '1px solid rgba(28, 68, 133, 0.12)', fontSize: '0.75rem' }}
                title={`Go to ${semester}`}
              >
                {semester}
              </Link>
              <Link
                to={`/trade/${encodeURIComponent(trade)}/semester/${encodeURIComponent(semester)}/module/${encodeURIComponent(module)}`}
                className="badge badge-breadcrumb-hover fw-bold px-2.5 py-1 rounded-pill shadow-sm text-decoration-none"
                style={{ backgroundColor: 'rgba(0, 173, 239, 0.08)', color: 'var(--brand-accent)', border: '1px solid rgba(0, 173, 239, 0.12)', fontSize: '0.75rem' }}
                title={`Go to ${module}`}
              >
                {module.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ')}
              </Link>
            </div>

            <h1 className="h3 text-heading fw-extrabold mt-2 mb-3" style={{ fontFamily: 'var(--font-heading)', color: 'var(--brand-primary)', fontWeight: '800' }}>
              {lesson_title}
            </h1>

            {/* Assessment Panel — only shown when CSV has a Google Form link */}
            {hasGoogleForm && (
              <div className="card glow-card p-3 text-start mt-4 mb-4" style={{ background: 'linear-gradient(135deg, rgba(140, 198, 63, 0.08) 0%, rgba(28, 68, 133, 0.04) 100%)', border: '1px solid var(--border-subtle)', boxShadow: '0 4px 20px rgba(28, 68, 133, 0.04)' }}>
                <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
                  <div>
                    <span className="fw-bold small uppercase d-flex align-items-center gap-1 mb-1" style={{ letterSpacing: '0.08em', fontSize: '0.72rem', color: 'var(--brand-secondary)' }}>
                      <i className="bi bi-patch-check-fill"></i>
                      {t('vp.moduleEvaluation')}
                    </span>
                    <h3 className="h6 text-heading fw-bold m-0 mb-1" style={{ fontFamily: 'var(--font-heading)', color: 'var(--brand-primary)', fontSize: '0.9rem' }}>
                      {t('vp.assessmentAvailable')} {module.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ')}
                    </h3>
                    <p className="text-muted-custom m-0" style={{ fontSize: '0.78rem', lineHeight: '1.4' }}>
                      {t('vp.takeOfficialTest')}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <button
                      onClick={() => setShowTestModal(true)}
                      className="btn px-3 py-2 fw-bold d-inline-flex align-items-center gap-2 shadow-sm text-white"
                      style={{ background: 'linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-accent) 100%)', border: 'none', fontSize: '0.8rem', whiteSpace: 'nowrap', borderRadius: '50px' }}
                    >
                      <i className="bi bi-file-earmark-check"></i>
                      {t('vp.takeTest')}
                    </button>
                  </div>
                </div>
              </div>
            )}

            <hr style={{ borderColor: 'var(--border-subtle)' }} />

            <h4 className="h6 fw-bold uppercase mb-2" style={{ letterSpacing: '0.05em', color: 'var(--brand-primary)' }}>
              {t('vp.lessonDescription')}
            </h4>
            <p className="text-muted-custom mb-3" style={{ fontSize: '0.98rem', lineHeight: '1.6' }}>
              {description || t('vp.noDescription')}
            </p>

            {/* Download action */}
            <div className="d-flex flex-wrap align-items-center gap-3 mt-3" style={{ fontSize: '0.88rem' }}>
              <a
                href={youtube_download_link || '#'}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleDownload(e, youtube_download_link)}
                className="text-decoration-none fw-bold d-inline-flex align-items-center gap-2 hover-underline"
                style={{ color: 'var(--brand-primary)' }}
              >
                <i className="bi bi-download"></i>
                {t('vp.downloadVideo')}
              </a>
            </div>
          </div>
        </div>

        {/* Resources & Related Sidebar */}
        <div className="col-12 col-lg-4">

          {/* Customized Playlist Sidebar with Autoplay Switch */}
          <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h3 className="h5 text-heading m-0 d-flex align-items-center gap-2" style={{ fontFamily: 'var(--font-heading)', color: 'var(--brand-primary)', fontWeight: '700' }}>
                <i className="bi bi-collection-play-fill"></i>
                {t('vp.nextVideos')}
              </h3>
              <div className="autoplay-switch-wrapper">
                <span className="text-muted-custom fw-bold" style={{ fontSize: '0.7rem', letterSpacing: '0.05em' }}>{t('vp.autoplay')}</span>
                <div className="form-check form-switch m-0 p-0 d-flex align-items-center">
                  <input
                    className="form-check-input cursor-pointer m-0"
                    type="checkbox"
                    role="switch"
                    id="autoplaySwitch"
                    checked={autoplay}
                    onChange={(e) => setAutoplay(e.target.checked)}
                    style={{ width: '1.8rem', height: '0.95rem', marginLeft: '0.5rem' }}
                  />
                </div>
              </div>
            </div>

            {/* Sidebar Next Video Search */}
            <div className="mb-3">
              <input
                type="text"
                className="form-control rounded-pill text-heading"
                placeholder={t('vp.searchPlaylist')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  paddingLeft: '16px',
                  paddingRight: '16px',
                  height: '38px',
                  fontSize: '0.82rem',
                  border: '1px solid var(--border-subtle)'
                }}
              />
            </div>

            {/* Search active results */}
            {isSearchActive ? (
              searchResults.length > 0 ? (
                <div className="d-flex flex-column gap-3">
                  {searchResults.map(rel => {
                    const isCurrentPlaying = rel.id === lessonId;
                    return (
                      <div
                        key={rel.id}
                        onClick={() => navigateToLesson(rel.id)}
                        className="text-decoration-none cursor-pointer"
                      >
                        <div
                          className={`card glow-card p-2.5 d-flex flex-row gap-3.5 align-items-center ${isCurrentPlaying ? 'border-primary' : ''}`}
                          style={{
                            backgroundColor: isCurrentPlaying ? 'rgba(28, 68, 133, 0.08)' : 'var(--bg-secondary)',
                            border: isCurrentPlaying ? '2px solid var(--brand-primary)' : '1.5px solid var(--border-subtle)',
                            height: '84px',
                            overflow: 'hidden',
                            boxShadow: isCurrentPlaying ? '0 6px 15px rgba(28, 68, 133, 0.06)' : 'none',
                            transition: 'all 0.25s ease'
                          }}
                          onMouseEnter={(e) => {
                            if (!isCurrentPlaying) {
                              e.currentTarget.style.borderColor = 'var(--brand-accent)';
                              e.currentTarget.style.boxShadow = '0 6px 15px rgba(0, 173, 239, 0.06)';
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!isCurrentPlaying) {
                              e.currentTarget.style.borderColor = 'var(--border-subtle)';
                              e.currentTarget.style.boxShadow = 'none';
                            }
                          }}
                        >
                          <div className="position-relative flex-shrink-0" style={{ width: '102px', height: '62px', borderRadius: '8px', overflow: 'hidden' }}>
                            <img
                              src={rel.thumbnail}
                              alt={rel.lesson_title}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                            {isCurrentPlaying && (
                              <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: 'rgba(28, 68, 133, 0.45)' }}>
                                <span className="badge text-uppercase fw-extrabold shadow-sm" style={{ backgroundColor: 'var(--brand-primary)', color: '#ffffff', fontSize: '0.52rem', letterSpacing: '0.04em', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>
                                  {t('vp.playing')}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="overflow-hidden text-start flex-grow-1 d-flex flex-column justify-content-center h-100">
                            <h4 className="fw-bold mb-1 text-truncate w-100" style={{ fontSize: '0.86rem', color: isCurrentPlaying ? 'var(--brand-primary)' : 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>
                              {rel.lesson_title}
                            </h4>
                            <p className="text-muted-custom m-0 text-truncate w-100" style={{ fontSize: '0.72rem', opacity: 0.85 }}>
                              {rel.module}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-muted small text-center py-4 border rounded-3 neon-border-dim">
                  {t('vp.noMatchingLessons')}
                </p>
              )
            ) : (
              /* Grouped playlist standard display */
              <div className="d-flex flex-column gap-4">

                {/* 0. PREVIOUS MODULE */}
                {prevModuleLessons.length > 0 && (
                  <div>
                    <span className="uppercase small fw-bold d-block mb-2 text-start" style={{ letterSpacing: '0.08em', fontSize: '0.75rem', color: '#8e44ad' }}>
                      📚 {t('vp.prevModule')} {prevModuleName?.toUpperCase()} ({prevModuleLessons.length})
                    </span>
                    <div className="d-flex flex-column gap-2.5">
                      {prevModuleLessons.map(rel => (
                        <div
                          key={rel.id}
                          onClick={() => navigateToLesson(rel.id)}
                          className="text-decoration-none cursor-pointer"
                        >
                          <div
                            className="card glow-card p-2.5 d-flex flex-row gap-3.5 align-items-center"
                            style={{
                              backgroundColor: 'var(--bg-secondary)',
                              border: '1.5px solid var(--border-subtle)',
                              height: '84px',
                              overflow: 'hidden',
                              transition: 'all 0.25s ease'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.borderColor = '#8e44ad';
                              e.currentTarget.style.boxShadow = '0 6px 15px rgba(142, 68, 173, 0.06)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.borderColor = 'var(--border-subtle)';
                              e.currentTarget.style.boxShadow = 'none';
                            }}
                          >&nbsp;&nbsp;&nbsp;
                            <div style={{ width: '102px', height: '62px', flexShrink: 0, borderRadius: '8px', overflow: 'hidden' }}>
                              <img
                                src={rel.thumbnail}
                                alt={rel.lesson_title}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                              />
                            </div>
                            <div className="overflow-hidden text-start flex-grow-1 d-flex flex-column justify-content-center h-100">
                              <h4 className="fw-bold mb-1 text-truncate w-100" style={{ fontSize: '0.86rem', color: '#8e44ad', fontFamily: 'var(--font-heading)' }}>
                                &nbsp;&nbsp;&nbsp;{rel.lesson_title}
                              </h4>
                              <p className="m-0 text-truncate fw-bold w-100" style={{ fontSize: '0.72rem', color: '#a569bd' }}>
                                &nbsp;&nbsp;{t('vp.moduleVideoSeq')}
                              </p>
                            </div>
                          </div>
                          <div style={{ height: "6px", backgroundColor: "#EEF6FC" }}></div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 1. CURRENT MODULE */}
                {currentModuleLessons.length > 0 && (
                  <div>
                    <span className="text-neon uppercase small fw-semibold d-block mb-2 text-start" style={{ letterSpacing: '0.08em', fontSize: '0.75rem' }}>
                      ⚡ {t('vp.currentModule')} {module.toUpperCase()} ({currentModuleLessons.length})
                    </span>
                    <div className="d-flex flex-column gap-2.5">
                      {currentModuleLessons.map(rel => {
                        const isCurrentPlaying = rel.id === lessonId;
                        return (
                          <div
                            key={rel.id}
                            onClick={() => navigateToLesson(rel.id)}
                            className="text-decoration-none cursor-pointer"
                          >
                            <div
                              className={`card glow-card p-2.5 d-flex flex-row gap-3.5 align-items-center ${isCurrentPlaying ? 'border-primary' : ''}`}
                              style={{
                                backgroundColor: isCurrentPlaying ? 'rgba(28, 68, 133, 0.08)' : 'var(--bg-secondary)',
                                border: isCurrentPlaying ? '2px solid var(--brand-primary)' : '1.5px solid var(--border-subtle)',
                                boxShadow: isCurrentPlaying ? '0 6px 15px rgba(28, 68, 133, 0.06)' : 'none',
                                height: '84px',
                                overflow: 'hidden',
                                transition: 'all 0.25s ease'
                              }}
                              onMouseEnter={(e) => {
                                if (!isCurrentPlaying) {
                                  e.currentTarget.style.borderColor = 'var(--brand-accent)';
                                  e.currentTarget.style.boxShadow = '0 6px 15px rgba(0, 173, 239, 0.06)';
                                }
                              }}
                              onMouseLeave={(e) => {
                                if (!isCurrentPlaying) {
                                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                                  e.currentTarget.style.boxShadow = 'none';
                                }
                              }}
                            >&nbsp;&nbsp;&nbsp;
                              {/* Thumbnail with overlay PLAYING state indicator */}
                              <div className="position-relative flex-shrink-0" style={{ width: '102px', height: '62px', borderRadius: '8px', overflow: 'hidden' }}>
                                <img
                                  src={rel.thumbnail}
                                  alt={rel.lesson_title}
                                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                                {isCurrentPlaying && (
                                  <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: 'rgba(28, 68, 133, 0.45)' }}>
                                    <span className="badge text-uppercase fw-extrabold shadow-sm" style={{ backgroundColor: 'var(--brand-primary)', color: '#ffffff', fontSize: '0.52rem', letterSpacing: '0.04em', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>
                                      {t('vp.playing')}
                                    </span>
                                  </div>
                                )}
                              </div>

                              {/* Title and details */}
                              <div className="overflow-hidden text-start flex-grow-1 d-flex flex-column justify-content-center h-100">
                                <h4
                                  className="fw-bold mb-1 text-truncate w-100"
                                  style={{
                                    fontSize: '0.86rem',
                                    color: isCurrentPlaying ? 'var(--brand-primary)' : 'var(--text-heading)',
                                    fontFamily: 'var(--font-heading)'
                                  }}
                                >
                                  &nbsp;&nbsp;&nbsp;{rel.lesson_title}
                                </h4>
                                <p className="text-muted-custom m-0 text-truncate w-100" style={{ fontSize: '0.72rem', opacity: 0.85 }}>
                                  &nbsp;&nbsp;{rel.description || t('vp.watchVisualDemo')}
                                </p>
                              </div>
                            </div>
                            <div style={{ height: "6px", backgroundColor: "#EEF6FC" }}></div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 2. UPCOMING IN NEXT MODULE */}
                {nextModuleLessons.length > 0 && (
                  <div>
                    <span className="uppercase small fw-bold d-block mb-2 text-start" style={{ letterSpacing: '0.08em', fontSize: '0.75rem', color: 'var(--brand-secondary)' }}>
                      🎓 {t('vp.nextModule')} {nextModuleName?.toUpperCase()} ({nextModuleLessons.length})
                    </span>
                    <div className="d-flex flex-column gap-2.5">
                      {nextModuleLessons.map(rel => (
                        <div
                          key={rel.id}
                          onClick={() => navigateToLesson(rel.id)}
                          className="text-decoration-none cursor-pointer"
                        >
                          <div
                            className="card glow-card p-2.5 d-flex flex-row gap-3.5 align-items-center"
                            style={{
                              backgroundColor: 'var(--bg-secondary)',
                              border: '1.5px solid var(--border-subtle)',
                              height: '84px',
                              overflow: 'hidden',
                              transition: 'all 0.25s ease'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.borderColor = 'var(--brand-accent)';
                              e.currentTarget.style.boxShadow = '0 6px 15px rgba(0, 173, 239, 0.06)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.borderColor = 'var(--border-subtle)';
                              e.currentTarget.style.boxShadow = 'none';
                            }}
                          >&nbsp;&nbsp;&nbsp;
                            <div style={{ width: '102px', height: '62px', flexShrink: 0, borderRadius: '8px', overflow: 'hidden' }}>
                              <img
                                src={rel.thumbnail}
                                alt={rel.lesson_title}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                              />
                            </div>
                            <div className="overflow-hidden text-start flex-grow-1 d-flex flex-column justify-content-center h-100">
                              <h4 className="fw-bold mb-1 text-truncate w-100" style={{ fontSize: '0.86rem', color: 'var(--brand-primary)', fontFamily: 'var(--font-heading)' }}>
                                &nbsp;&nbsp;&nbsp;{rel.lesson_title}
                              </h4>
                              <p className="m-0 text-truncate fw-bold w-100" style={{ fontSize: '0.72rem', color: 'var(--brand-secondary)' }}>
                                &nbsp;&nbsp;{t('vp.moduleVideoSeq')}
                              </p>
                            </div>
                          </div>
                          <div style={{ height: "6px", backgroundColor: "#EEF6FC" }}></div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Course fully completed check */}
                {activeIndex === coursePlaylist.length - 1 && (
                  <div className="card p-4 text-center border-theme-subtle rounded-4" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)' }}>
                    <i className="bi bi-award-fill fs-2 mb-2 animate-bounce" style={{ color: 'var(--brand-secondary)' }}></i>
                    <h5 className="text-heading h6 fw-bold" style={{ color: 'var(--brand-primary)' }}>{t('vp.endOfCourse')}</h5>
                    <p className="small m-0 text-muted-custom">
                      {t('vp.endOfCourseDesc1')} {hasGoogleForm ? t('vp.endOfCourseDesc2') : t('vp.endOfCourseDesc3')}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Premium Module Assessment Form Modal */}
      {showTestModal && (
        <div className="test-modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) setShowTestModal(false); }}>
          <div className="test-modal-container">

            {/* Gradient Header */}
            <div className="test-modal-header">
              <div className="d-flex align-items-center gap-3">
                {/* Icon badge */}
                <div style={{
                  width: '40px', height: '40px', borderRadius: '12px',
                  background: 'rgba(255,255,255,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, border: '1px solid rgba(255,255,255,0.2)'
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12l2 2 4-4"/>
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                  </svg>
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--brand-secondary)', textTransform: 'uppercase' }}>
                    {t('vp.moduleAssessment')}
                  </p>
                  <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-heading)', lineHeight: 1.2 }}>
                    {module.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ')} — {t('vp.testEvaluation')}
                  </h4>
                </div>
              </div>

              {/* Actions */}
              <div className="d-flex align-items-center gap-2">
                <a
                  href={moduleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                    padding: '7px 14px', borderRadius: '50px',
                    background: 'rgba(255,255,255,0.12)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: '#ffffff', fontSize: '0.74rem', fontWeight: 600,
                    textDecoration: 'none', whiteSpace: 'nowrap',
                    transition: 'all 0.2s ease', fontFamily: 'var(--font-heading)'
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.22)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                  <span className="d-none d-sm-inline">{t('vp.openInNewTab')}</span>
                </a>

                <button
                  onClick={() => setShowTestModal(false)}
                  aria-label="Close modal"
                  style={{
                    width: '36px', height: '36px', borderRadius: '50%',
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.25)',
                    color: '#ffffff', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.2s ease', flexShrink: 0
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.22)'; e.currentTarget.style.transform = 'rotate(90deg)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'rotate(0deg)'; }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Info bar */}
            <div className="test-modal-info-bar">
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                padding: '4px 10px', borderRadius: '50px',
                background: 'rgba(28, 68, 133, 0.07)',
                border: '1px solid rgba(28, 68, 133, 0.1)',
                fontSize: '0.72rem', fontWeight: 600, color: 'var(--brand-primary)',
                fontFamily: 'var(--font-heading)'
              }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                {t('vp.completeAllQuestions')}
              </div>
              <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.68rem', color: '#94a3b8', fontWeight: 500 }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                {t('vp.poweredByGF')}
              </div>
            </div>

            {/* Iframe body */}
            <div className="test-modal-body">
              <iframe
                src={moduleFormUrl}
                title="Module Test Evaluation Form"
                width="100%"
                height="100%"
                style={{ border: 'none', backgroundColor: '#ffffff', display: 'block', position: 'absolute', inset: 0, paddingLeft: '4px' }}
                allowFullScreen
              >
                Loading Google Form...
              </iframe>
            </div>

          </div>
        </div>
      )}



      {/* Dynamic Feedback Pop-up */}
      {showFeedbackPopup && (
        <div className="feedback-popup-container">
          <div className="feedback-popup-card">
            {/* Top color stripe */}
            <div className="feedback-popup-stripe"></div>

            {/* Close Button */}
            <button
              onClick={() => setShowFeedbackPopup(false)}
              className="feedback-popup-close"
              aria-label="Close feedback"
            >
              <i className="bi bi-x"></i>
            </button>

            <div className="feedback-popup-header">
              <div className="feedback-popup-icon">
                <i className="bi bi-chat-left-heart-fill animate-pulse"></i>
              </div>
              <h5 className="feedback-popup-title">{t('vp.enjoyedCourse')}</h5>
            </div>

            <p className="feedback-popup-msg">
              {t('vp.feedbackMsg1')} <strong>{module}</strong> {t('vp.feedbackMsg2')} <strong>{trade.toUpperCase()}</strong>. {t('vp.feedbackMsg3')}
            </p>

            <div className="feedback-popup-actions">
              <button
                onClick={() => setShowFeedbackPopup(false)}
                className="feedback-popup-btn-no"
              >
                {t('vp.notNow')}
              </button>
              <button
                onClick={() => {
                  setShowFeedbackPopup(false);
                  window.open("https://forms.gle/Pe6JT7TPMcVuYeJB6", "_blank", "noopener,noreferrer");
                }}
                className="feedback-popup-btn-yes"
              >
                {t('vp.yesNow')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
