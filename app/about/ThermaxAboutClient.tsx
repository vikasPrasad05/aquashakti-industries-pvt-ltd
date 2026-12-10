"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";

const missionSlides = [
  {
    title: "Global vision, quality delivery",
    desc: "We aspire to become a leading technology company with a global outlook delivering world-class products and services to customers.",
    icon: "/thermax-ref/mission-icon1.png",
  },
  {
    title: "Customer-first partnership",
    desc: "We exist to fulfil the needs of our customers – best understood through an enlightened partnership with them.",
    icon: "/thermax-ref/mission-icon2.png",
  },
  {
    title: "Strong supplier partnerships",
    desc: "We seek dependable partnership with our suppliers – to generate a strong mutual interest in each other’s welfare.",
    icon: "/thermax-ref/mission-icon3.png",
  },
  {
    title: "Integrity in leadership",
    desc: "We live by a high value of integrity and excellence in management.",
    icon: "/thermax-ref/mission-icon4.png",
  },
  {
    title: "Expanding through innovation",
    desc: "Our challenge is to continually expand and define new markets by expanding the frontiers of research and engineering and customer applications in our chosen field of business.",
    icon: "/thermax-ref/mission-icon5.png",
  },
  {
    title: "Empowering people",
    desc: "Our commitment is to create an organisation, which nurtures the talent and enterprise of our people, helping them to grow and find fulfilment, in an open culture.",
    icon: "/thermax-ref/mission-icon6.png",
  },
  {
    title: "Sustainability & social impact",
    desc: "We strive to contribute substantially to the global priority areas of energy conservation, environment protection and enrichment of society.",
    icon: "/thermax-ref/mission-icon7.png",
  },
];

const coreValues = [
  {
    title: "Respect",
    icon: "/thermax-ref/Respect.png",
    bg: "/thermax-ref/core-value-back-pic1.jpg",
    bullets: [
      "Respect for human lives and human dignity",
      "Respect for what is right, and not who is right",
      "Respect for diversity – religion, caste, gender",
      "Respect for systems and processes",
      "Respect for performance, behaviour and discipline",
    ],
  },
  {
    title: "Commitment",
    icon: "/thermax-ref/Commitment.png",
    bg: "/thermax-ref/commitmment-bgx-pic.jpg",
    bullets: [
      "Deliver what is promised to all our stakeholders",
      "A commitment to excellence in all that we do",
    ],
  },
  {
    title: "Honesty & integrity",
    icon: "/thermax-ref/Honesty-and-integrity.png",
    bg: "/thermax-ref/honesty-inte-bgx-pic.jpg",
    bullets: [
      "Being true to ourselves in our personal and professional dealings and doing what is right at all times",
      "Nobody will exploit the company for personal gain or gratification",
    ],
  },
  {
    title: "Concern for Society & Environment",
    icon: "/thermax-ref/Concern-for-Society.png",
    bg: "/thermax-ref/core-value-back-pic.jpg",
    bullets: [
      "Encourage reuse, reduce and recycle, energy conservation",
      "A strong sense of giving back to society",
      "We must remember business cannot survive in a society that fails",
    ],
  },
];

const visionWords =
  "To achieve continuous improvement in water treatment technology and engineering excellence with total customer satisfaction and environmental compliance".split(
    " "
  );

export default function ThermaxAboutClient() {
  const [missionIdx, setMissionIdx] = useState(0);
  const [activeCoreIdx, setActiveCoreIdx] = useState(0);
  const [visionVisible, setVisionVisible] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const visionRef = useRef<HTMLElement>(null);

  const aquashaktiFaqs = [
    {
      q: "What does Aqua Shakti Industries specialize in?",
      a: "Established in 2007, Aqua Shakti Industries designs, manufactures, and commissions turnkey industrial water and wastewater treatment plants—including Industrial RO Plants, Sewage Treatment Plants (STP), Effluent Treatment Plants (ETP), DM & Mixbed Plants, Water Softeners, and Zero Liquid Discharge (ZLD) systems—along with specialty water treatment chemicals and genuine spares.",
    },
    {
      q: "Where is Aqua Shakti Industries located and which regions do you serve?",
      a: "Our headquarters and manufacturing facility are located at Vapi GIDC, Gujarat (Vapi Timber Compound, Opp. Chandralok Tower, Nr. D Mart, Chanod). With 1,000+ installations and 500+ industrial clients, we serve industries across Gujarat, Maharashtra, and pan-India.",
    },
    {
      q: "Is Aqua Shakti Industries ISO certified and compliant with pollution norms?",
      a: "Yes. Aqua Shakti Industries is an ISO 9001:2015 certified organization. All our STP, ETP, and ZLD plants are engineered to meet strict CPCB and GPCB effluent discharge and water reuse standards.",
    },
    {
      q: "Which industries does Aqua Shakti serve?",
      a: "We serve Pharmaceuticals, Chemicals & Refineries, Food & Beverage, Textiles & Dyeing, Power & Boilers, Infrastructure & Commercial Complexes, and Precision Manufacturing facilities.",
    },
    {
      q: "Do you provide Annual Maintenance Contracts (AMC), spares, and chemicals?",
      a: "Yes. We offer comprehensive Annual Maintenance Contracts (AMC), genuine RO membranes, high-pressure pumps, dosing systems, filter housings, and formulated RO antiscalants, boiler chemicals, and cooling tower chemicals.",
    },
    {
      q: "How can we request a technical consultation or plant quotation?",
      a: "You can reach our engineering team at +91 63560 08844, email aquashakti99@gmail.com, or submit your water parameters through our Contact page for a tailored system proposal.",
    },
  ];

  // Vision word-by-word reveal observer
  useEffect(() => {
    const el = visionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisionVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const maxMissionIdx = Math.max(0, missionSlides.length - 3);

  return (
    <div className="tmx-viewport">
      {/* 1. Banner (#inner-Product-banner) */}
      <section id="inner-Product-banner" className="tmx-banner">
        <img
          src="/thermax-ref/company-overview-office.jpg"
          alt="Company overview"
          className="tmx-banner-img"
        />
        <div className="tmx-banner-scrim" />
        <div className="tmx-container tmx-banner-content">
          <div className="tmx-banner-text">
            <h1 className="tmx-banner-title">
              Company <br />
              Overview
            </h1>
            <div className="tmx-banner-desc">
              Welcome to Aqua Shakti Industries Pvt. Ltd. – an ISO 9001:2015 certified engineering
              company delivering sustainable water and wastewater treatment solutions since 2007
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro + 4 Stat Cards (.inner_intro_text_wrp) */}
      <section className="tmx-intro">
        <div className="tmx-container">
          <div className="tmx-intro-grid">
            <div className="tmx-intro-lhs">
              <h2 className="tmx-common-tile">
                Our vision for the future is firmly anchored in delivering{" "}
                <span className="tmx-red">sustainable water &amp; wastewater solutions.</span>
              </h2>
            </div>

            <div className="tmx-intro-rhs">
              <p>
                <strong>Company Profile</strong>
              </p>
              <p>
                Established in the year 2007, in Vapi, Valsad (Gujarat, India) Aqua Shakti
                Industries An ISO 9001:2015 certified company is known to be one of the leading
                manufacturer, supplier and service provider of all kinds of Water Treatment Plants.
                By focusing our attention on the fulfillment of the exact needs of the customers, we
                have been able to carve a niche for ourselves in the industry.
              </p>
              <p>
                Our products are widely acknowledged for their easy installation, minimal
                maintenance requirements and high efficiency. Our services are rendered by industry
                experts as per the requirements of the customers and are concluded within the given
                time frame. Our qualified engineers are involved in developing innovative and
                economical product by using advance technology.
              </p>
              <p>
                We are committed to achieve excellence in all department of our business. Our focus
                to make customer satisfaction with our product and services. Our objective is to
                make continuous improvement in the quality of our product through updating our
                technology and procedures. We have more than 500 customers in Gujarat - India.
              </p>
            </div>
          </div>

          <div className="tmx-stats-row">
            <div className="tmx-info-nos">
              <h3 className="tmx-text-gradient1">18+</h3>
              <p>Years of legacy (Est. 2007)</p>
            </div>
            <div className="tmx-info-nos">
              <h3 className="tmx-text-gradient1">500+</h3>
              <p>Industrial clients served</p>
            </div>
            <div className="tmx-info-nos">
              <h3 className="tmx-text-gradient1">13,000+</h3>
              <p>Plants commissioned</p>
            </div>
            <div className="tmx-info-nos">
              <h3 className="tmx-text-gradient1">100%</h3>
              <p>CPCB &amp; GPCB compliant</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Vision (#vision) */}
      <section id="vision" ref={visionRef} className="tmx-vision">
        <div className="tmx-container">
          <div className="tmx-vision-offset">
            <div className="tmx-vision-banner">
              <img src="/thermax-ref/vision-banner.jpg" alt="Vision" loading="lazy" />
            </div>

            <div className="tmx-vision-details">
              <div className="tmx-line-title">
                <span>Vision</span>
              </div>
              <div className={`tmx-vision-text ${visionVisible ? "is-visible" : ""}`}>
                {visionWords.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className="tmx-para-word"
                    style={{ transitionDelay: `${idx * 45}ms` }}
                  >
                    {word}{" "}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Mission Slider (#mission) */}
      <section id="mission" className="tmx-mission">
        <div className="tmx-container tmx-mission-rel">
          <div className="tmx-mission-top">
            <div className="tmx-line-title">
              <span>Mission</span>
            </div>
            <div className="tmx-mission-nav">
              <button
                type="button"
                className="tmx-swiper-prev"
                aria-label="Previous slide"
                disabled={missionIdx === 0}
                onClick={() => setMissionIdx((p) => Math.max(0, p - 1))}
              >
                <img src="/thermax-ref/prev-btn.png" alt="Previous" />
              </button>
              <button
                type="button"
                className="tmx-swiper-next"
                aria-label="Next slide"
                disabled={missionIdx >= maxMissionIdx}
                onClick={() => setMissionIdx((p) => Math.min(maxMissionIdx, p + 1))}
              >
                <img src="/thermax-ref/next-btn.png" alt="Next" />
              </button>
            </div>
          </div>

          <div className="tmx-mission-slider">
            <div
              className="tmx-mission-track"
              style={{ transform: `translateX(-${missionIdx * 33.333}%)` }}
            >
              {missionSlides.map((slide, idx) => (
                <div
                  key={slide.title}
                  className={`tmx-mission-slide ${idx % 2 === 1 ? "is-even" : ""}`}
                >
                  <div className="tmx-mission-cards">
                    <div className="tmx-mission-icon">
                      <img src={slide.icon} alt={slide.title} loading="lazy" />
                    </div>
                    <h3>{slide.title}</h3>
                    <p>{slide.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Stacking Cards: Core Values + Manufacturing Facilities (#stackingCards) */}
      <section id="stackingCards" className="tmx-stacking-cards">
        <ul id="cards" className="tmx-cards-list">
          <li className="tmx-card" id="card-1">
            <div id="coreValue" className="tmx-core-value">
              <div
                className="tmx-cards-bg active"
                style={{ backgroundImage: `url("${coreValues[activeCoreIdx].bg}")` }}
              />
              <div className="tmx-container tmx-core-rel">
                <h2 className="tmx-common-tile tmx-text-white tmx-text-center">
                  The Core Values <br />
                  that Drive Us
                </h2>

                <div className="tmx-core-grid">
                  {coreValues.map((cv, idx) => (
                    <div
                      key={cv.title}
                      className={`tmx-core-cards ${activeCoreIdx === idx ? "is-active" : ""}`}
                      onMouseEnter={() => setActiveCoreIdx(idx)}
                      onClick={() => setActiveCoreIdx(idx)}
                    >
                      <div className="tmx-core-icon">
                        <img src={cv.icon} alt={cv.title} height={60} />
                      </div>
                      <h3>{cv.title}</h3>
                      <ul className="tmx-core-list">
                        {cv.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                      <div className="tmx-white-arrow">
                        <img src="/thermax-ref/white-arrow.svg" alt="" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </li>
        </ul>
      </section>

      {/* 8. Aqua Shakti Profile FAQs */}
      <section id="faqs" className="tmx-faq-section" aria-label="Frequently Asked Questions">
        <div className="tmx-container">
          <div className="tmx-faq-grid">
            <div className="tmx-faq-left">
              <div className="tmx-line-title">
                <span>FAQs</span>
              </div>
              <h2 className="tmx-common-tile tmx-faq-heading">
                Frequently Asked <span className="tmx-red">Questions</span>
              </h2>
              <p className="tmx-faq-intro">
                Quick answers about Aqua Shakti Industries&apos; engineering capabilities,
                certifications, water treatment plants, and pan-India service support.
              </p>
              <Link href="/contact" className="tmx-common-cta">
                <span className="tmx-arrow">
                  <img src="/thermax-ref/white-arrow.svg" alt="" />
                </span>
                Ask our engineers
              </Link>
            </div>

            <div className="tmx-faq-list">
              {aquashaktiFaqs.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={item.q}
                    className={`tmx-faq-item ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      type="button"
                      className="tmx-faq-q"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="tmx-faq-plus" aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    <div className="tmx-faq-a-wrap">
                      <div className="tmx-faq-a-inner">
                        <p className="tmx-faq-a">{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
