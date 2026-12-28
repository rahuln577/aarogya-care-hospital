import React from 'react';
import PageHeader from '../components/PageHeader';
import AchievementsSection from '../components/AchievementsSection';
import TechnologySection from '../components/TechnologySection';
import TestimonialsSection from '../components/TestimonialsSection';

export default function AboutPage({ onOpenBooking }) {
  return (
    <div className="animate-fade-in">
      <PageHeader
        breadcrumb="About & Technology"
        title="About Aarogya Care Hospital"
        subtitle="Founded in Bengaluru in 2001, Aarogya Care unites audited clinical excellence, surgical robotics, and calm patient-first healing."
      />

      <AchievementsSection />
      <TechnologySection onOpenBooking={onOpenBooking} />
      <TestimonialsSection />
    </div>
  );
}
