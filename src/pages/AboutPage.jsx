import React from 'react';
import { Award } from 'lucide-react';
import AchievementsSection from '../components/AchievementsSection';
import TechnologySection from '../components/TechnologySection';
import TestimonialsSection from '../components/TestimonialsSection';

export default function AboutPage({ onOpenBooking }) {
  return (
    <div className="animate-fade-in">
      {/* Page Banner */}
      <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-tealcare-800 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-300">
            <Award className="w-4 h-4" />
            25+ Years of Clinical Trust
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mt-2">
            About Aarogya Care &amp; Technology
          </h1>
          <p className="text-slate-200 mt-3 max-w-2xl text-sm sm:text-base">
            Founded in Bengaluru in 2001, Aarogya Care combines international
            clinical protocols, robotic surgical precision, and deeply human
            compassion.
          </p>
        </div>
      </div>

      <AchievementsSection />
      <TechnologySection onOpenBooking={onOpenBooking} />
      <TestimonialsSection />
    </div>
  );
}
