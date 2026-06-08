import React from 'react';
import { Link } from 'react-router-dom';

/**
 * PremiumBreadcrumb
 * 
 * Props:
 *  backTo   — href for the ← Back button
 *  crumbs   — array of { label, to? } objects. Last item = current page (no link).
 */
export default function PremiumBreadcrumb({ backTo, crumbs = [] }) {
  return (
    <>
      <style>{`
        .breadcrumb-bar {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 1.5rem;
        }

        /* Back button */
        .bc-back-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 14px 5px 10px;
          border-radius: 50px;
          background: linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-accent) 100%);
          color: #ffffff !important;
          font-weight: 700;
          font-size: 0.78rem;
          text-decoration: none;
          letter-spacing: 0.01em;
          border: none;
          transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 3px 10px rgba(28, 68, 133, 0.2);
          font-family: var(--font-heading);
          white-space: nowrap;
        }

        .bc-back-btn:hover {
          transform: translateX(-2px);
          box-shadow: 0 5px 16px rgba(28, 68, 133, 0.3);
          color: #ffffff !important;
        }

        .bc-back-btn .bc-arrow-wrap {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: rgba(255,255,255,0.22);
          transition: background 0.2s ease;
        }

        .bc-back-btn:hover .bc-arrow-wrap {
          background: rgba(255,255,255,0.35);
        }

        /* Divider */
        .bc-sep {
          display: inline-flex;
          align-items: center;
          color: rgba(100, 116, 139, 0.4);
          font-size: 0.8rem;
          user-select: none;
        }

        /* Crumb items */
        .bc-crumb-link {
          display: inline-flex;
          align-items: center;
          padding: 4px 10px;
          border-radius: 50px;
          background: rgba(28, 68, 133, 0.06);
          border: 1px solid rgba(28, 68, 133, 0.1);
          color: var(--brand-primary) !important;
          font-size: 0.74rem;
          font-weight: 600;
          font-family: var(--font-heading);
          text-decoration: none;
          letter-spacing: 0.03em;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .bc-crumb-link:hover {
          background: rgba(28, 68, 133, 0.12);
          border-color: rgba(28, 68, 133, 0.2);
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(28, 68, 133, 0.1);
          color: var(--brand-primary) !important;
        }

        /* Current (last) crumb — accent highlight */
        .bc-crumb-current {
          display: inline-flex;
          align-items: center;
          padding: 4px 12px;
          border-radius: 50px;
          background: linear-gradient(135deg, rgba(0, 173, 239, 0.12) 0%, rgba(28, 68, 133, 0.08) 100%);
          border: 1px solid rgba(0, 173, 239, 0.2);
          color: var(--brand-accent) !important;
          font-size: 0.74rem;
          font-weight: 700;
          font-family: var(--font-heading);
          letter-spacing: 0.03em;
          white-space: nowrap;
          max-width: 220px;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* Chevron separator SVG */
        .bc-chevron {
          color: rgba(100, 116, 139, 0.45);
          display: inline-flex;
          align-items: center;
        }
      `}</style>

      <nav className="breadcrumb-bar" aria-label="Breadcrumb">
        {/* ← Back button */}
        <Link to={backTo} className="bc-back-btn" aria-label="Go back">
          <span className="bc-arrow-wrap">
            <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
              <path d="M13 8H3M7 4l-4 4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          Back
        </Link>

        {/* Crumbs */}
        {crumbs.map((crumb, i) => {
          const isLast = i === crumbs.length - 1;
          return (
            <React.Fragment key={i}>
              <span className="bc-chevron" aria-hidden="true">
                <svg width="8" height="8" viewBox="0 0 16 16" fill="none">
                  <path d="M5 3l6 5-6 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              {isLast ? (
                <span className="bc-crumb-current" title={crumb.label}>
                  {crumb.label}
                </span>
              ) : (
                <Link to={crumb.to} className="bc-crumb-link">
                  {crumb.label}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </nav>
    </>
  );
}
