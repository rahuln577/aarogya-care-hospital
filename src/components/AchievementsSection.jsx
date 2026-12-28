import React, { useEffect, useRef, useState } from 'react';
import { Award, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { ACHIEVEMENT_STATS, ACCREDITATIONS } from '../data/hospitalData';

function AnimatedCounter({ value, suffix, decimals, start }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!start) return;
    let rafId;
    const duration = 1500;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = value * eased;
      setDisplay(current);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [start, value]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString('en-IN');

  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export default function AchievementsSection() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="py-16 sm:py-20 bg-[#F8FAFC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bold Navy/Teal Pride Strip */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-tealcare-800 text-white p-8 sm:p-12 shadow-elevated">
          {/* Subtle decorative ring */}
          <div
            className="pointer-events-none absolute -right-24 -top-24 w-72 h-72 rounded-full border border-white/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -left-20 -bottom-24 w-64 h-64 rounded-full bg-sky-400/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-300">
                  <Award className="w-4 h-4" />
                  Clinical Excellence &amp; Impact
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight mt-2">
                  Numbers That Reflect Our Commitment
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-300 max-w-md">
                Trusted by families across Karnataka and South India for transparent,
                evidence-based tertiary care.
              </p>
            </div>

            {/* 5 Animated Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
              {ACHIEVEMENT_STATS.map((stat) => (
                <div
                  key={stat.id}
                  className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-5 hover:bg-white/15 transition-colors"
                >
                  <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                      start={inView}
                    />
                  </div>
                  <div className="text-sm font-bold text-sky-200 mt-2 leading-snug">
                    {stat.label}
                  </div>
                  <div className="text-xs text-slate-300/90 mt-1">
                    {stat.sublabel}
                  </div>
                </div>
              ))}
            </div>

            {/* Accreditation Badges */}
            <div className="mt-10 pt-8 border-t border-white/15">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300 mb-4">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>National &amp; International Accreditations</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {ACCREDITATIONS.map((acc) => (
                  <div
                    key={acc.title}
                    className="flex items-center gap-3 bg-navy-950/50 border border-white/10 rounded-xl px-4 py-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white truncate">
                        {acc.title}
                      </div>
                      <div className="text-xs text-slate-300 truncate">
                        {acc.subtitle}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
