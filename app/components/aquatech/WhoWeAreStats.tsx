"use client";

import React, { useEffect, useRef, useState } from "react";

interface StatItem {
  target: number;
  suffix: string;
  label: string;
}

const stats: StatItem[] = [
  { target: 18, suffix: "+", label: "Years Innovating (Since 2007)" },
  { target: 1000, suffix: "+", label: "Installations Across India" },
  { target: 500, suffix: "+", label: "Satisfied Industrial Clients" },
  { target: 50, suffix: "M+", label: "Liters of Water Treated Daily" },
];

export default function WhoWeAreStats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1400;
          const start = performance.now();

          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCounts(stats.map((s) => Math.round(s.target * eased)));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      ref={sectionRef}
      className="aq-who-we-are"
      aria-label="Who We Are"
    >
      <div className="aq-container aq-wwa-grid">
        <div className="aq-wwa-text reveal-on-scroll">
          <h2 className="aq-section-title">Who We Are</h2>
          <p>
            At <strong>Aqua Shakti Industries</strong>, we tackle industrial water scarcity and
            effluent complexity by combining proven engineering, precision manufacturing, and
            specialty water chemistry to deliver reliable, cost-effective treatment plants.
          </p>
          <p>
            Established in 2007 in Vapi, Gujarat, and ISO 9001:2015 certified, we help India&apos;s
            leading pharmaceutical, chemical, textile, and food industries achieve their
            operational and environmental goals through Industrial RO, STP, ETP, DM, and Zero
            Liquid Discharge systems.
          </p>
          <p>
            Our commitment to easy installation, minimal maintenance, and dedicated after-sales
            service empowers industries to conserve water and build a sustainable future.
          </p>
        </div>

        <div className="aq-wwa-stats">
          {stats.map((stat, idx) => (
            <div key={stat.label} className="aq-stat-item reveal-on-scroll" style={{ transitionDelay: `${idx * 90}ms` }}>
              <div className="aq-stat-number">
                {counts[idx]}
                {stat.suffix}
              </div>
              <div className="aq-stat-line" />
              <div className="aq-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

