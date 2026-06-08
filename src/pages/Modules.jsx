import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ModuleCard from '../components/ModuleCard';
import PremiumBreadcrumb from '../components/PremiumBreadcrumb';
import { getModules, getModuleGoogleForm, resolveTradeName, resolveSemesterName } from '../services/csvService';
import { useLanguage } from '../services/i18n';

export default function Modules({ lessons, searchQuery = '', setSearchQuery }) {
  const { tradeName, semester } = useParams();
  const { t } = useLanguage();
  const resolvedTrade = resolveTradeName(lessons, tradeName);
  const resolvedSemester = resolveSemesterName(lessons, resolvedTrade, semester);

  // Retrieve modules under this trade + semester
  const modules = getModules(lessons, resolvedTrade, resolvedSemester);

  // Helper metric builder
  const getLessonCount = (modName) => {
    return lessons.filter(item => 
      item.trade.toLowerCase() === resolvedTrade.toLowerCase() &&
      item.semester.toLowerCase() === resolvedSemester.toLowerCase() &&
      item.module.toLowerCase() === modName.toLowerCase()
    ).length;
  };

  // Filter modules dynamically based on query
  const filteredModules = modules.filter(mod => 
    mod.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  return (
    <div className="container py-5 flex-grow-1 text-start">
      <PremiumBreadcrumb
        backTo={`/trade/${encodeURIComponent(resolvedTrade)}`}
        crumbs={[
          { label: t('breadcrumb.home'), to: '/' },
          { label: t(resolvedTrade).toUpperCase(), to: `/trade/${encodeURIComponent(resolvedTrade)}` },
          { label: t(resolvedSemester) },
        ]}
      />

      {/* Page Header */}
      <div className="mb-5 pb-3 border-bottom" style={{ borderColor: 'var(--border-subtle)' }}>
        <h1 className="text-heading fw-bold display-6 m-0" style={{ fontFamily: 'var(--font-heading)', color: 'var(--brand-primary)', fontWeight: '800' }}>
          {t('modules.title')}
        </h1>
        <p className="text-muted-custom mt-2 mb-0">
          {t('modules.description')}
        </p>
      </div>

      {/* Modules Grid */}
      {filteredModules.length > 0 ? (
        <div className="row">
          {filteredModules.map(mod => {
            const formUrl = getModuleGoogleForm(lessons, tradeName, semester, mod);
            return (
              <ModuleCard 
                key={mod}
                tradeName={tradeName}
                semesterName={semester}
                moduleName={mod}
                lessonCount={getLessonCount(mod)}
                googleFormUrl={formUrl}
              />
            );
          })}
        </div>
      ) : (
        <div className="text-center text-muted py-5 border rounded-4" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
          <i className="bi bi-journal-x fs-2 mb-2 d-block" style={{ color: 'var(--brand-primary)' }}></i>
          <span>{t('modules.noModules')} "{searchQuery}". {t('trade.tryDifferent')}</span>
        </div>
      )}
    </div>
  );
}
