import React from 'react';
import {
  Stethoscope,
  FlaskConical,
  Ambulance,
  HeartHandshake,
  ArrowRight,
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
      subtitle: '250+ senior consultants across 15 institutes',
      icon: Stethoscope,
      onClick: onFindDoctor,
    },
    {
      id: 'lab-test',
      title: 'Book Lab Tests',
      subtitle: 'NABL diagnostics with home sample collection',
      icon: FlaskConical,
      onClick: onOpenLabModal,
    },
    {
      id: 'health-packages',
      title: 'Health Checkups',
      subtitle: 'Preventive master & cardiac packages',
      icon: HeartHandshake,
      onClick: onOpenPackagesModal,
    },
    {
      id: 'emergency',
      title: '24/7 Emergency — 1066',
      subtitle: 'Level-1 trauma & rapid ACLS ambulance',
      icon: Ambulance,
      isEmergency: true,
      onClick: onOpenEmergency,
    },
  ];

  return (
    <div className="bg-white border-y border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-hairline">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                type="button"
                onClick={action.onClick}
                className="group py-5 sm:px-5 first:sm:pl-0 last:sm:pr-0 text-left flex items-start gap-3.5 hover:bg-porcelain/70 transition-colors"
              >
                <Icon
                  className={`w-5 h-5 mt-0.5 shrink-0 ${
                    action.isEmergency ? 'text-red-700' : 'text-clinical-700'
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm font-semibold ${
                        action.isEmergency
                          ? 'text-red-700'
                          : 'text-ink group-hover:text-clinical-700'
                      } transition-colors`}
                    >
                      {action.title}
                    </span>
                    <ArrowRight className="w-4 h-4 text-ink-subtle group-hover:text-clinical-700 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>
                  <p className="text-xs text-ink-subtle mt-1 leading-snug">
                    {action.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
