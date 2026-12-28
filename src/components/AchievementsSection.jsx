import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

function AnimatedCounter({ value, suffix, decimals, start }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!start) return;
    let rafId;
    const duration = 1200;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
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
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export default function AchievementsSection() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const { t, data } = useLanguage();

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
      className="py-14 sm:py-18 bg-sand border-b border-hairline"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-hairline">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-clinical-700">
              {t.achievements.eyebrow}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink mt-1.5">
              {t.achievements.title}
            </h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md">
            {t.achievements.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-hairline border-b border-hairline">
          {data.stats.map((stat) => (
            <div
              key={stat.id}
              className="py-7 md:px-6 first:md:pl-0 last:md:pr-0"
            >
              <div className="font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  start={inView}
                />
              </div>
              <div className="text-sm font-semibold text-clinical-700 mt-2 leading-snug">
                {stat.label}
              </div>
              <div className="text-xs text-ink-subtle mt-1">{stat.sublabel}</div>
            </div>
          ))}
        </div>

        <div className="pt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.accreditations.map((acc) => (
            <div key={acc.badge} className="flex items-start gap-2.5 text-sm">
              <CheckCircle2 className="w-4 h-4 text-clinical-700 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-ink">{acc.title}</div>
                <div className="text-xs text-ink-subtle mt-0.5">
                  {acc.subtitle}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
