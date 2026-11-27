import React, { useState, useEffect } from 'react';
import {
  Building2,
  Clock,
  Ambulance,
  HardHat,
  Home,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Shield,
  Award,
  HeartPulse,
  Users,
  Briefcase,
  Phone,
  Stethoscope,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  COMPANY_INFO,
  KEY_METRICS,
  APPROACH_PILLARS,
  VISION_MISSION,
  CORE_VALUES,
  SERVICES,
  WORKFLOW_STEPS,
  STAFFING_SOLUTIONS,
  WHY_CHOOSE_US,
  SECTORS_SERVED,
} from './data/nexcopData';
import { NexCopLogo, EcgLine } from './components/NexCopLogo';
import { Navbar } from './components/Navbar';
import { ServicesExplorer } from './components/ServicesExplorer';
import { InquiryBuilder } from './components/InquiryBuilder';
import { Tilt3DCard } from './components/Tilt3DCard';
import { AdminConsole } from './components/AdminConsole';
import { DoctorEnrollmentPortal } from './components/DoctorEnrollmentPortal';

const HERO_ICONS = {
  'hospital-duty': Building2,
  'locum-rmo': Clock,
  'ambulance-doctor': Ambulance,
  'ohc-services': HardHat,
  'home-visit': Home,
};

const SECTOR_CATEGORIES = ['All', 'Clinical', 'Emergency', 'Industrial & OHC', 'Home Care'];

export default function App() {
  const checkIsAdmin = () =>
    window.location.port === '5174' ||
    window.location.hash === '#/admin' ||
    window.location.pathname === '/admin';

  const [isAdminRoute, setIsAdminRoute] = useState(checkIsAdmin);
  const [activeServiceId, setActiveServiceId] = useState('hospital-duty');
  const [selectedCity, setSelectedCity] = useState('Pune');
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [sectorFilter, setSectorFilter] = useState('All');

  useEffect(() => {
    const onRouteChange = () => {
      setIsAdminRoute(checkIsAdmin());
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  const openAdminConsole = () => {
    if (window.location.port === '5173') {
      window.open('http://localhost:5174/', '_blank', 'noopener,noreferrer');
    } else {
      window.location.hash = '#/admin';
      setIsAdminRoute(true);
    }
  };

  const closeAdminConsole = () => {
    if (window.location.port === '5174') {
      window.location.href = 'http://localhost:5173/';
    } else {
      window.location.hash = '';
      setIsAdminRoute(false);
    }
  };

  if (isAdminRoute) {
    return <AdminConsole onBackToSite={closeAdminConsole} />;
  }

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleHeroServiceClick = (serviceId) => {
    setActiveServiceId(serviceId);
    scrollToSection('services');
  };

  const handleRequestService = (serviceId) => {
    setActiveServiceId(serviceId);
    scrollToSection('inquiry');
  };

  const filteredSectors =
    sectorFilter === 'All'
      ? SECTORS_SERVED
      : SECTORS_SERVED.filter((s) => s.category === sectorFilter);

  return (
    <div id="top" className="app-shell">
      <Navbar onRequestClick={() => scrollToSection('inquiry')} onOpenAdmin={openAdminConsole} />

      {/* HD 3D HERO SECTION */}
      <section className="hero">
        <div className="hero-bg-grid" aria-hidden="true" />
        <div className="hero-orb hero-orb--1" aria-hidden="true" />
        <div className="hero-orb hero-orb--2" aria-hidden="true" />

        <div className="container hero-content">
          <div className="hero-split">
            {/* Left Executive Column */}
            <div className="hero-left">
              <div className="hero-trust-pill">
                <Sparkles size={14} />
                <span>FOUNDER-LED CLINICAL MANPOWER • MAHARASHTRA</span>
              </div>

              <h1 className="hero-title">
                Care. <span className="hero-title-accent">Expertise.</span> Excellence.
              </h1>
              <p className="hero-subtitle">{COMPANY_INFO.subTagline}</p>
              <p className="hero-lead">
                Credential-verified MBBS, BAMS, RMO, DMO, Ambulance &amp; OHC doctors deployed with precision across{' '}
                <strong>Pune, PCMC, Mumbai &amp; Nashik</strong>.
              </p>

              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn btn-teal btn-lg btn-3d"
                  onClick={() => scrollToSection('inquiry')}
                >
                  Request Medical Staffing
                  <ArrowRight size={18} />
                </button>
                <button
                  type="button"
                  className="btn btn-outline-light btn-lg"
                  onClick={() => scrollToSection('services')}
                >
                  Explore 5 Service Lines
                </button>
              </div>

              <div className="hero-mini-stats">
                <div className="hero-mini-stat">
                  <ShieldCheck size={18} className="icon-teal" />
                  <span>Credential-Verified Doctors</span>
                </div>
                <div className="hero-mini-stat">
                  <Clock size={18} className="icon-teal" />
                  <span>Day, Night &amp; 24-Hr Shifts</span>
                </div>
              </div>
            </div>

            {/* Right 3D Interactive Logo Pedestal */}
            <div className="hero-right">
              <div className="hero-3d-stage">
                <div className="hero-3d-glow" aria-hidden="true" />
                <Tilt3DCard className="hero-logo-pedestal" maxTilt={10}>
                  <div className="pedestal-shine" aria-hidden="true" />
                  <NexCopLogo variant="stacked" size="lg" />
                  <div className="pedestal-footer">
                    <span className="pedestal-dot" />
                    <span>Trusted Clinical Partner • 4 Cities</span>
                  </div>
                </Tilt3DCard>

                <div className="floating-3d-badge floating-3d-badge--top">
                  <Stethoscope size={16} className="icon-teal" />
                  <span>Practising Doctor Founders</span>
                </div>
                <div className="floating-3d-badge floating-3d-badge--bottom">
                  <HeartPulse size={16} className="icon-teal" />
                  <span>Rapid On-Ground Deployment</span>
                </div>
              </div>
            </div>
          </div>

          {/* 5 Interactive 3D Service Quick-Access Cards */}
          <div className="hero-services-strip" aria-label="Quick Service Selection">
            {SERVICES.map((service) => {
              const Icon = HERO_ICONS[service.id];
              return (
                <button
                  key={service.id}
                  type="button"
                  className="hero-service-pill card-3d"
                  onClick={() => handleHeroServiceClick(service.id)}
                >
                  <span className="hero-service-circle">
                    <Icon size={24} />
                  </span>
                  <span className="hero-service-label">
                    {service.title.replace(' Services', '')}
                    {service.isNew && <span className="pill-new-dot" title="New Service" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ECG Divider & Operating Cities Bar */}
        <div className="hero-bottom-bar">
          <EcgLine className="hero-ecg" />
          <div className="container hero-cities-wrap">
            <span className="cities-eyebrow">OUR OPERATING CITIES — LOCAL COORDINATION</span>
            <div className="cities-interactive-row">
              {COMPANY_INFO.cities.map((city) => (
                <button
                  key={city}
                  type="button"
                  className={`city-pill ${selectedCity === city ? 'active' : ''}`}
                  onClick={() => setSelectedCity(city)}
                >
                  <MapPin size={14} />
                  {city}
                </button>
              ))}
            </div>
            <p className="hero-address-line">{COMPANY_INFO.address}</p>
            <div className="hero-founders-bar">
              {COMPANY_INFO.founders.map((f) => (
                <a key={f.name} href={`tel:${f.phone.replace(/\s+/g, '')}`} className="hero-founder-link">
                  <Phone size={14} />
                  <strong>{f.name}:</strong> {f.phone}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3D KEY METRICS STRIP (Page 2) */}
      <section className="metrics-strip">
        <div className="container metrics-grid">
          {KEY_METRICS.map((item) => (
            <Tilt3DCard key={item.label} className="metric-card card-3d" maxTilt={6}>
              <div className="metric-value">{item.value}</div>
              <div className="metric-label">{item.label}</div>
              <div className="metric-detail">{item.detail}</div>
            </Tilt3DCard>
          ))}
        </div>
      </section>

      {/* ABOUT OUR COMPANY & APPROACH (Page 2) */}
      <section id="about" className="section section-light">
        <div className="container">
          <div className="about-grid">
            <div className="about-story">
              <span className="eyebrow">About Our Company</span>
              <h2 className="section-title">Who We Are &amp; How We Work</h2>
              <p className="lead-text">
                <strong>NexCop Healthcare Services</strong> is a professional healthcare service provider offering
                comprehensive medical staffing, hospital support and occupational healthcare solutions. We provide
                qualified medical professionals and on-ground clinical support to hospitals, clinics, ambulance
                operators, builders, industrial organisations and families.
              </p>
              <p>
                Our service portfolio spans regular hospital duty doctors, Locum RMO services, Ambulance Doctor
                services, Occupational Health Centre (OHC) doctors and allied staff for construction sites, and Home
                Visit services. Whatever the requirement, our aim is simple:{' '}
                <strong>the right doctor in the right place at the right time.</strong>
              </p>
              <p>
                Founded by practising doctors, we understand healthcare from the inside – the pressure of a full ward,
                the urgency of an emergency and the importance of a dependable colleague on duty. That clinical
                understanding shapes how we select, deploy and support every professional we place.
              </p>
            </div>

            <div className="approach-stack">
              <h3 className="sub-heading">Our Approach</h3>
              {APPROACH_PILLARS.map((pillar) => (
                <div key={pillar.title} className="approach-card card-3d">
                  <CheckCircle2 size={22} className="icon-teal shrink-0" />
                  <div>
                    <h4>{pillar.title}</h4>
                    <p>{pillar.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Founder Members */}
          <div className="founders-block">
            <h3 className="sub-heading">Founder Members</h3>
            <div className="founders-grid">
              {COMPANY_INFO.founders.map((founder) => (
                <Tilt3DCard key={founder.name} className="founder-card card-3d" maxTilt={5}>
                  <div className="founder-icon-badge">
                    <Stethoscope size={26} />
                  </div>
                  <div className="founder-info">
                    <h4>{founder.name}</h4>
                    <span className="founder-role">{founder.role}</span>
                    <p>{founder.bio}</p>
                    <a href={`tel:${founder.phone.replace(/\s+/g, '')}`} className="founder-tel">
                      <Phone size={14} />
                      {founder.phone}
                    </a>
                  </div>
                </Tilt3DCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VISION, MISSION & CORE VALUES (Page 3) */}
      <section id="values" className="section section-tint">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">Vision, Mission &amp; Values</span>
            <h2 className="section-title">The Principles Behind Every Deployment</h2>
          </div>

          <div className="vision-mission-grid">
            <Tilt3DCard className="vision-card card-3d" maxTilt={5}>
              <span className="vm-label">OUR VISION</span>
              <h3>{VISION_MISSION.vision.title}</h3>
              <p>{VISION_MISSION.vision.description}</p>
            </Tilt3DCard>
            <Tilt3DCard className="mission-card card-3d" maxTilt={5}>
              <span className="vm-label vm-label-dark">OUR MISSION</span>
              <h3>{VISION_MISSION.mission.title}</h3>
              <p>{VISION_MISSION.mission.description}</p>
            </Tilt3DCard>
          </div>

          <div className="values-grid">
            {CORE_VALUES.map((val) => (
              <div key={val.title} className="value-card card-3d">
                <div className="value-plus">+</div>
                <h4>{val.title}</h4>
                <p>{val.description}</p>
              </div>
            ))}
            <div className="value-card value-card-promise card-3d">
              <HeartPulse size={28} className="icon-teal" />
              <h4>Care. Expertise. Excellence.</h4>
              <span>OUR PROMISE</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SERVICES EXPLORER & HOSPITAL DUTY DEEP-DIVE (Pages 4-9) */}
      <ServicesExplorer
        activeServiceId={activeServiceId}
        onSelectService={setActiveServiceId}
        onRequestService={handleRequestService}
      />

      {/* HOW WE WORK & STAFFING SOLUTIONS (Pages 4 & 10) */}
      <section id="process" className="section section-light">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">How We Work</span>
            <h2 className="section-title">From Requirement to Continuous Support</h2>
            <p className="section-subtitle">
              We take time to understand each hospital’s staffing requirements before recommending a doctor – so that
              deployment is a considered match, not a last-minute fill.
            </p>
          </div>

          {/* Interactive 4-Step Process */}
          <div className="process-stepper">
            {WORKFLOW_STEPS.map((item, idx) => (
              <button
                key={item.step}
                type="button"
                className={`process-step-card card-3d ${activeProcessStep === idx ? 'active' : ''}`}
                onClick={() => setActiveProcessStep(idx)}
              >
                <div className="process-step-top">
                  <span className="process-step-num">{item.step}</span>
                  <span className="process-step-sub">{item.subtitle}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </button>
            ))}
          </div>

          {/* 3 Staffing Solutions Pillars (Page 10) */}
          <div className="staffing-pillars-wrap">
            <h3 className="sub-heading">Our Healthcare Staffing Solutions</h3>
            <div className="cards-grid-3">
              {STAFFING_SOLUTIONS.map((sol, idx) => {
                const Icons = [Users, Briefcase, Shield];
                const Icon = Icons[idx % Icons.length];
                return (
                  <div key={sol.title} className="staffing-card card-3d">
                    <div className="staffing-icon">
                      <Icon size={24} />
                    </div>
                    <h4>{sol.title}</h4>
                    <p>{sol.desc}</p>
                    <ul>
                      {sol.bullets.map((b) => (
                        <li key={b}>
                          <CheckCircle2 size={15} className="icon-teal" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Why Choose NexCop (8 Cards - Page 10) */}
          <div className="why-wrap">
            <h3 className="sub-heading">Why Choose NexCop Healthcare Services?</h3>
            <div className="cards-grid-4">
              {WHY_CHOOSE_US.map((item) => (
                <div key={item.title} className="why-card card-3d">
                  <Award size={18} className="icon-teal shrink-0" />
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE & SECTORS WE SERVE (Page 11) */}
      <section id="sectors" className="section section-tint">
        <div className="container">
          <div className="experience-highlight card-3d">
            <span className="eyebrow-light">Our Experience &amp; Expertise • OHC Services in Pune</span>
            <h2>On-site Occupational Health Centre Services at Construction Sites</h2>
            <p>
              We have provided Occupational Health Centre (OHC) services to various construction sites in Pune. Our
              on-site doctors and allied staff look after worker health, handle first-aid and emergencies, conduct
              pre-employment and periodic check-ups, maintain medical records and help projects maintain a safe,
              healthy and well-documented work environment.
            </p>
            <p className="experience-note">
              This hands-on experience, combined with our work in hospital staffing, Locum RMO, Ambulance Doctor and
              Home Visit services, gives us practical insight into how healthcare must operate on the ground – in
              wards, on the road, at project sites and at home.
            </p>
          </div>

          <div className="sectors-header-row">
            <div>
              <span className="eyebrow">Industries &amp; Organisations We Serve</span>
              <h2 className="section-title">Where Our Healthcare Expertise Makes a Difference</h2>
            </div>
            <div className="sector-filters" role="group" aria-label="Filter Sectors">
              {SECTOR_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${sectorFilter === cat ? 'active' : ''}`}
                  onClick={() => setSectorFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="cards-grid-3">
            {filteredSectors.map((sector) => (
              <div key={sector.title} className="sector-card card-3d">
                <div className="sector-card-top">
                  <span className="sector-plus">+</span>
                  <span className="sector-cat">{sector.category}</span>
                </div>
                <h4>{sector.title}</h4>
                <p>{sector.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOCTOR ENROLLMENT PORTAL */}
      <DoctorEnrollmentPortal />

      {/* INTERACTIVE INQUIRY BUILDER & CONTACT (Page 12) */}
      <InquiryBuilder
        selectedServiceId={activeServiceId}
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
        onServiceChange={setActiveServiceId}
        onOpenAdmin={openAdminConsole}
      />

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand-wrap">
            <img src="/nexcop-icon.png" alt="NexCop Icon" className="footer-icon" />
            <div>
              <strong>{COMPANY_INFO.name}</strong>
              <span> • {COMPANY_INFO.tagline}</span>
            </div>
          </div>
          <div className="footer-cities">Pune • PCMC • Mumbai • Nashik</div>
        </div>
      </footer>
    </div>
  );
}
