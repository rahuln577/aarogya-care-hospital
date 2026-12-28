import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function PageHeader({ breadcrumb, title, subtitle }) {
  const { t } = useLanguage();

  return (
    <div className="bg-sand border-b border-hairline py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-medium text-ink-subtle mb-3"
        >
          <Link to="/" className="hover:text-clinical-700 transition-colors">
            {t.nav.home}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-ink font-medium">{breadcrumb}</span>
        </nav>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-ink tracking-tight leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-ink-muted mt-3 max-w-2xl text-sm sm:text-base leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
