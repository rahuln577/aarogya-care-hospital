import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SpecialtiesSection from '../components/SpecialtiesSection';

export default function SpecialtiesPage({ onBookDepartment }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialDept = searchParams.get('dept') || '';

  return (
    <div className="animate-fade-in">
      <PageHeader
        breadcrumb="Specialties"
        title="Centers of Excellence"
        subtitle="Explore our flagship clinical institutes—from 24/7 interventional cardiology and robotic joint replacement to Level-III neonatal intensive care."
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
