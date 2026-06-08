import React from 'react';
import { useLanguage } from '../services/i18n';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-top" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle) !important' }}>
      {/* Contact & Mission Details */}
      <div className="container py-5" id="contact-section">
        <div className="row g-4">
          {/* About Column */}
          <div className="col-12 col-md-6 text-start">
            <h4 className="h5 mb-3" style={{ fontFamily: 'var(--font-heading)', color: 'var(--brand-primary)', fontWeight: '700' }}>
              {t('footer.orgName')}
            </h4>
            <p className="text-muted-custom small mb-3" style={{ lineHeight: '1.6' }}>
              {t('footer.aboutText')}
            </p>
            <div className="d-flex gap-3">
              <a href="https://mindstixfoundation.org/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--brand-primary)', fontSize: '1.2rem' }}>
                <i className="bi bi-globe"></i>
              </a>
              <a href="#" className="text-muted-custom fs-5">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="text-muted-custom fs-5">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="#" className="text-muted-custom fs-5">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>

          {/* Contact Details Column */}
          <div className="col-12 col-md-6 text-start">
            <h4 className="h5 mb-3" style={{ fontFamily: 'var(--font-heading)', color: 'var(--brand-primary)', fontWeight: '700' }}>
              {t('footer.contactOffice')}
            </h4>
            <ul className="list-unstyled text-muted-custom small d-flex flex-column gap-2">
              <li className="d-flex align-items-start gap-2">
                <i className="bi bi-geo-alt-fill mt-1" style={{ color: 'var(--brand-primary)' }}></i>
                <span>604, Block A, Ashar Belleza, Road No. 16, Waghle Estate, Thane (W) 400604.</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <i className="bi bi-envelope-fill" style={{ color: 'var(--brand-primary)' }}></i>
                <span>contact@mindstixfoundation.org</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <i className="bi bi-telephone-fill" style={{ color: 'var(--brand-primary)' }}></i>
                <span>+91 86574 06480</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Under Footer */}
      <div className="py-3" style={{ borderTop: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-primary)' }}>
        <div className="container text-center">
          <p className="text-muted-custom small m-0">
            {t('footer.copyright', { year })}
          </p>
        </div>
      </div>
    </footer>
  );
}
