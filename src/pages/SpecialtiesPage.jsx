import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SpecialtiesSection from '../components/SpecialtiesSection';
import { useLanguage } from '../context/LanguageContext';

export default function SpecialtiesPage({ onBookDepartment }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const initialDept = searchParams.get('dept') || '';

  return (
    <div className="animate-fade-in">
      <PageHeader
        breadcrumb={t.nav.specialties}
        title={t.specialties.pageTitle}
        subtitle={t.specialties.pageSubtitle}
      />

      <SpecialtiesSection
        initialSpecialtyId={initialDept}
        onBookDepartment={onBookDepartment}
        onViewDoctor={(specialtyId) =>
          navigate(`/doctors?specialty=${specialtyId}`)
        }
      />
    </div>
  );
}
