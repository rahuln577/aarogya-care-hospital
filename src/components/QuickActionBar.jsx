import React from 'react';
import {
  Stethoscope,
  FlaskConical,
  Ambulance,
  HeartHandshake,
  ChevronRight,
} from 'lucide-react';

export default function QuickActionBar({
  onFindDoctor,
  onOpenLabModal,
  onOpenEmergency,
  onOpenPackagesModal,
}) {
  const actions = [
    {
      id: 'find-doctor',
      title: 'Find a Doctor',
      subtitle: '250+ Senior Specialists',
      icon: Stethoscope,
      accent: 'bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white',
      onClick: onFindDoctor,
    },
    {
      id: 'lab-test',
      title: 'Book Lab Test',
      subtitle: 'NABL Labs • Home Sample',
      icon: FlaskConical,
      accent:
        'bg-tealcare-50 text-tealcare-700 group-hover:bg-tealcare-700 group-hover:text-white',
      onClick: onOpenLabModal,
    },
    {
      id: 'emergency',
      title: '24/7 Emergency',
      subtitle: 'Dial 1066 • Rapid ACLS',
      icon: Ambulance,
      accent: 'bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white',
      isEmergency: true,
      onClick: onOpenEmergency,
    },
    {
      id: 'health-packages',
      title: 'Health Packages',
      subtitle: 'Preventive Master Checks',
      icon: HeartHandshake,
      accent:
        'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white',
      onClick: onOpenPackagesModal,
    },
  ];

  return (
    <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-14">
      <div className="bg-white rounded-2xl shadow-elevated border border-slate-200/80 p-3 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                type="button"
                onClick={action.onClick}
                className={`group flex items-center gap-3.5 p-3.5 rounded-xl text-left transition-all border ${
                  action.isEmergency
                    ? 'border-red-100 hover:border-red-300 bg-red-50/40 hover:bg-red-50/80'
                    : 'border-slate-100 hover:border-sky-200 bg-slate-50/50 hover:bg-white hover:shadow-soft'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${action.accent}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-navy-900 text-sm sm:text-base flex items-center justify-between gap-1">
                    <span className="truncate">{action.title}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-navy-900 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>
                  <div className="text-xs text-slate-500 truncate mt-0.5">
                    {action.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
