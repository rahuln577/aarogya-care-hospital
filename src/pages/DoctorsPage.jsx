import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import DoctorsSection from '../components/DoctorsSection';

export default function DoctorsPage({ onBookDoctor }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedSpecialty, setSelectedSpecialty] = useState(
    searchParams.get('specialty') || 'all'
  );
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const searchInputRef = useRef(null);

  useEffect(() => {
    const paramSpecialty = searchParams.get('specialty');
    const paramQuery = searchParams.get('q');
    if (paramSpecialty) setSelectedSpecialty(paramSpecialty);
    if (paramQuery !== null) setSearchQuery(paramQuery);
    if (searchParams.get('focus') === 'search') {
      setTimeout(() => searchInputRef.current?.focus(), 150);
    }
  }, [searchParams]);

  const handleSelectSpecialty = (specId) => {
    setSelectedSpecialty(specId);
    const next = new URLSearchParams(searchParams);
    if (specId === 'all') {
      next.delete('specialty');
    } else {
      next.set('specialty', specId);
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        breadcrumb="Doctors"
        title="Find a Specialist Doctor"
        subtitle="Filter by clinical department or search by name, qualification, or procedure to book an in-person or video consultation."
      />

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
