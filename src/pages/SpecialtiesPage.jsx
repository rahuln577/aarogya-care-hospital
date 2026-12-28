import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import SpecialtiesSection from '../components/SpecialtiesSection';

export default function SpecialtiesPage({ onBookDepartment }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialDept = searchParams.get('dept') || '';

  return (
    <div className="animate-fade-in">
      {/* Page Banner */}
      <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-tealcare-800 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-300">
            <ShieldCheck className="w-4 h-4" />
            15+ Integrated Super-Specialties
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mt-2">
            Centers of Excellence
          </h1>
          <p className="text-slate-200 mt-3 max-w-2xl text-sm sm:text-base">
            Explore our flagship clinical institutes—from 24/7 interventional
            cardiology and robotic joint replacement to Level-III neonatal intensive
            care.
          </p>
        </div>
      </div>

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
