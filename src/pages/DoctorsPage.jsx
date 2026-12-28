import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Stethoscope } from 'lucide-react';
import DoctorsSection from '../components/DoctorsSection';

export default function DoctorsPage({ onBookDoctor }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedSpecialty, setSelectedSpecialty] = useState(
    searchParams.get('specialty') || 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);

  useEffect(() => {
    const paramSpecialty = searchParams.get('specialty');
    if (paramSpecialty) {
      setSelectedSpecialty(paramSpecialty);
    }
    if (searchParams.get('focus') === 'search') {
      setTimeout(() => searchInputRef.current?.focus(), 150);
    }
  }, [searchParams]);

  const handleSelectSpecialty = (specId) => {
    setSelectedSpecialty(specId);
    if (specId === 'all') {
      searchParams.delete('specialty');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ specialty: specId }, { replace: true });
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Page Banner */}
      <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-tealcare-800 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-300">
            <Stethoscope className="w-4 h-4" />
            250+ Board-Certified Consultants
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mt-2">
            Find a Specialist Doctor
          </h1>
          <p className="text-slate-200 mt-3 max-w-2xl text-sm sm:text-base">
            Filter by clinical specialty or search by name, qualification, or
            department to book an immediate in-person or video consultation.
          </p>
        </div>
      </div>

      <DoctorsSection
        selectedSpecialty={selectedSpecialty}
        onSelectSpecialty={handleSelectSpecialty}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchInputRef={searchInputRef}
        onBookDoctor={onBookDoctor}
      />
    </div>
  );
}
