import React from 'react';
import PageHeader from '../components/PageHeader';
import AchievementsSection from '../components/AchievementsSection';
import TechnologySection from '../components/TechnologySection';
import TestimonialsSection from '../components/TestimonialsSection';
import { useLanguage } from '../context/LanguageContext';

export default function AboutPage({ onOpenBooking }) {
  const { t } = useLanguage();

  return (
    <div className="animate-fade-in">
      <PageHeader
        breadcrumb={t.about.pageBreadcrumb}
        title={t.about.pageTitle}
        subtitle={t.about.pageSubtitle}
      />

      <AchievementsSection />
      <TechnologySection onOpenBooking={onOpenBooking} />
      <TestimonialsSection />
    </div>
  );
}
