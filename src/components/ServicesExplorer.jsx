import React, { useState } from 'react';
import {
  Building2,
  Clock,
  Ambulance,
  HardHat,
  Home,
  CheckCircle2,
  ArrowRight,
  LayoutGrid,
  ListChecks,
  Stethoscope,
  ShieldCheck,
  ClipboardCheck,
  TrendingUp,
} from 'lucide-react';
import { SERVICES, HOSPITAL_DUTY_DEEP_DIVE } from '../data/nexcopData';

const SERVICE_ICONS = {
  'hospital-duty': Building2,
  'locum-rmo': Clock,
  'ambulance-doctor': Ambulance,
  'ohc-services': HardHat,
  'home-visit': Home,
};

export function ServicesExplorer({ activeServiceId, onSelectService, onRequestService }) {
  const [viewMode, setViewMode] = useState('explorer'); // 'explorer' | 'snapshot'
  const [dutyTab, setDutyTab] = useState('roles'); // 'roles' | 'coverage' | 'responsibilities' | 'benefits'

  const activeService = SERVICES.find((s) => s.id === activeServiceId) || SERVICES[0];
  const ActiveIcon = SERVICE_ICONS[activeService.id] || Stethoscope;

  return (
    <>
      {/* Interactive 5-Service Explorer */}
      <section id="services" className="section section-light">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">Our Services</span>
              <h2 className="section-title">Staffing & Clinical Support, Delivered by Qualified Doctors</h2>
              <p className="section-subtitle">
                Explore our five core healthcare service lines across hospitals, ambulances, construction sites, and home care.
              </p>
            </div>
            <div className="view-toggle" role="group" aria-label="Service View Mode">
              <button
                type="button"
                className={`toggle-btn ${viewMode === 'explorer' ? 'active' : ''}`}
                onClick={() => setViewMode('explorer')}
              >
                <ListChecks size={16} />
                Detailed Explorer
              </button>
              <button
                type="button"
                className={`toggle-btn ${viewMode === 'snapshot' ? 'active' : ''}`}
                onClick={() => setViewMode('snapshot')}
              >
                <LayoutGrid size={16} />
                Service Snapshot
              </button>
            </div>
          </div>

          {viewMode === 'explorer' ? (
            <div className="services-explorer-grid">
              {/* Left: Service Index List */}
              <div className="service-tabs-list" role="tablist" aria-label="Service Lines">
                {SERVICES.map((service) => {
                  const Icon = SERVICE_ICONS[service.id];
                  const isActive = service.id === activeService.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`service-tab-card ${isActive ? 'active' : ''}`}
                      onClick={() => onSelectService(service.id)}
                    >
                      <span className="service-tab-num">{service.number}</span>
                      <span className="service-tab-icon">
                        <Icon size={20} />
                      </span>
                      <span className="service-tab-text">
                        <span className="service-tab-title-row">
                          <strong>{service.title}</strong>
                          {service.isNew && <span className="badge-new">NEW</span>}
                        </span>
                        <small>{service.summary}</small>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right: Active Service Detail Panel */}
              <div className="service-detail-panel" role="tabpanel">
                <div className="service-detail-header">
                  <div className="service-detail-badge-row">
                    <span className="service-num-pill">SERVICE {activeService.number}</span>
                    {activeService.isNew && <span className="badge-new">NEW SERVICE</span>}
                  </div>
                  <div className="service-detail-title-wrap">
                    <div className="service-detail-icon-box">
                      <ActiveIcon size={28} />
                    </div>
                    <h3>{activeService.title}</h3>
                  </div>
                  <p className="service-detail-desc">{activeService.description}</p>
                </div>

                <div className="service-offers-box">
                  <h4>What We Offer</h4>
                  <ul className="offers-grid">
                    {activeService.offers.map((offer) => (
                      <li key={offer}>
                        <CheckCircle2 size={18} className="icon-teal" />
                        <span>{offer}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="ideal-for-banner">
                  <div>
                    <strong>Ideal for:</strong> {activeService.idealFor}
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onRequestService(activeService.id)}
                  >
                    Request {activeService.shortTitle}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Snapshot View (Page 7) */
            <div className="snapshot-grid">
              {SERVICES.map((service) => {
                const Icon = SERVICE_ICONS[service.id];
                return (
                  <div key={service.id} className="snapshot-card">
                    <div className="snapshot-card-top">
                      <div className="snapshot-icon">
                        <Icon size={24} />
                      </div>
                      <span className="snapshot-num">{service.number}</span>
                    </div>
                    <h3>
                      {service.title}
                      {service.isNew && <span className="badge-new ml-2">NEW</span>}
                    </h3>
                    <p className="snapshot-ideal">
                      <strong>Ideal for:</strong> {service.idealFor}
                    </p>
                    <div className="snapshot-actions">
                      <button
                        type="button"
                        className="btn-link"
                        onClick={() => {
                          onSelectService(service.id);
                          setViewMode('explorer');
                        }}
                      >
                        View full scope
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline"
                        onClick={() => onRequestService(service.id)}
                      >
                        Request
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Deep Dive: Regular Hospital Duty Doctors (Pages 8-9) */}
      <section id="hospital-duty" className="section section-tint">
        <div className="container">
          <div className="hospital-duty-banner">
            <div>
              <div className="badge-row">
                <span className="badge-new">NEW SERVICE</span>
                <span className="eyebrow-light">Pages 08–09 Scope</span>
              </div>
              <h2>Regular Hospital Duty Doctors</h2>
              <p>
                Qualified, experienced and dependable doctors for regular hospital duties and day-to-day clinical
                requirements. Whether a hospital needs to strengthen its ward teams, secure round-the-clock emergency
                cover or fill a long-term vacancy, we coordinate suitable doctors so clinical operations continue
                smoothly and patients receive uninterrupted care.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-teal"
              onClick={() => onRequestService('hospital-duty')}
            >
              Request Hospital Duty Doctors
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Interactive Sub-Tabs for Hospital Duty */}
          <div className="duty-subtabs" role="tablist" aria-label="Hospital Duty Details">
            <button
              type="button"
              role="tab"
              aria-selected={dutyTab === 'roles'}
              className={`duty-tab ${dutyTab === 'roles' ? 'active' : ''}`}
              onClick={() => setDutyTab('roles')}
            >
              <Stethoscope size={17} />
              Doctor Deployment (8 Roles)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={dutyTab === 'coverage'}
              className={`duty-tab ${dutyTab === 'coverage' ? 'active' : ''}`}
              onClick={() => setDutyTab('coverage')}
            >
              <ShieldCheck size={17} />
              Hospital Duty Coverage
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={dutyTab === 'responsibilities'}
              className={`duty-tab ${dutyTab === 'responsibilities' ? 'active' : ''}`}
              onClick={() => setDutyTab('responsibilities')}
            >
              <ClipboardCheck size={17} />
              Responsibilities & Scope (9)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={dutyTab === 'benefits'}
              className={`duty-tab ${dutyTab === 'benefits' ? 'active' : ''}`}
              onClick={() => setDutyTab('benefits')}
            >
              <TrendingUp size={17} />
              Benefits to Hospitals
            </button>
          </div>

          <div className="duty-panel">
            {dutyTab === 'roles' && (
              <div className="cards-grid-2">
                {HOSPITAL_DUTY_DEEP_DIVE.roles.map((role) => (
                  <div key={role.title} className="info-card">
                    <div className="info-card-dot" />
                    <div>
                      <h4>{role.title}</h4>
                      <p>{role.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {dutyTab === 'coverage' && (
              <div className="coverage-grid">
                {HOSPITAL_DUTY_DEEP_DIVE.coverage.map((item) => (
                  <div key={item} className="coverage-pill">
                    <CheckCircle2 size={18} className="icon-teal" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}

            {dutyTab === 'responsibilities' && (
              <div className="cards-grid-3">
                {HOSPITAL_DUTY_DEEP_DIVE.responsibilities.map((item) => (
                  <div key={item.step} className="step-mini-card">
                    <span className="step-mini-num">{item.step}</span>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {dutyTab === 'benefits' && (
              <div className="cards-grid-3">
                {HOSPITAL_DUTY_DEEP_DIVE.benefits.map((benefit) => (
                  <div key={benefit.title} className="benefit-card">
                    <CheckCircle2 size={20} className="icon-teal" />
                    <div>
                      <h4>{benefit.title}</h4>
                      <p>{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
