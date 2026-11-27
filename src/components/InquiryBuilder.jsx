import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Copy,
  Check,
  Send,
  MessageSquare,
  UserCheck,
  Clock,
} from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/nexcopData';
import { createDutyRequest } from '../data/adminData';

const SHIFT_OPTIONS = [
  'Day / Morning Shift',
  'Evening Shift',
  'Night Shift',
  '12-Hour / 24-Hour Rotational',
  'Urgent Replacement',
  'Full-Time / Part-Time OHC',
  'Home Visit Appointment',
];

export function InquiryBuilder({
  selectedServiceId,
  selectedCity,
  onCityChange,
  onServiceChange,
  onOpenAdmin,
}) {
  const [shiftPattern, setShiftPattern] = useState(SHIFT_OPTIONS[0]);
  const [orgName, setOrgName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [submittedId, setSubmittedId] = useState(null);

  const selectedService = SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];

  const buildMessage = () => {
    const lines = [
      'Hello NexCop Healthcare Services,',
      `Service Required: ${selectedService.title}`,
      `City: ${selectedCity}`,
      `Shift / Pattern: ${shiftPattern}`,
    ];
    if (orgName.trim()) lines.push(`Organisation / Name: ${orgName.trim()}`);
    if (contactPhone.trim()) lines.push(`Contact Number: ${contactPhone.trim()}`);
    if (notes.trim()) lines.push(`Additional Details: ${notes.trim()}`);
    return lines.join('\n');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const record = await createDutyRequest({
      serviceId: selectedService.id,
      serviceTitle: selectedService.title,
      city: selectedCity,
      shiftPattern,
      organisation: orgName.trim(),
      contactPhone: contactPhone.trim(),
      notes: notes.trim(),
    });
    setSubmittedId(record.id);
  };

  const whatsappUrl = (phoneRaw) =>
    `https://wa.me/${phoneRaw}?text=${encodeURIComponent(buildMessage())}`;

  return (
    <section id="contact" className="section section-dark">
      <div className="container">
        <div className="section-header-center light">
          <span className="eyebrow-light">Contact & Staffing Request</span>
          <h2 className="section-title text-white">Let Us Build a Reliable Healthcare Partnership</h2>
          <p className="section-subtitle text-blue-soft">
            Configure your requirement below to generate a ready-to-send staffing or care brief, or reach our founder doctors directly.
          </p>
        </div>

        <div className="contact-layout" id="inquiry">
          {/* Interactive Inquiry Configurator */}
          <form className="inquiry-card" onSubmit={handleSubmit}>
            <div className="inquiry-card-header">
              <h3>Interactive Staffing & Care Request</h3>
              <p>Select your service, operating city, and duty pattern</p>
            </div>

            <div className="form-group">
              <label htmlFor="service-select">1. Service Line</label>
              <select
                id="service-select"
                value={selectedServiceId}
                onChange={(e) => {
                  onServiceChange(e.target.value);
                  setSubmittedId(null);
                }}
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.number}. {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>2. Operating City</label>
              <div className="chip-row">
                {COMPANY_INFO.cities.map((city) => (
                  <button
                    key={city}
                    type="button"
                    className={`chip ${selectedCity === city ? 'active' : ''}`}
                    onClick={() => {
                      onCityChange(city);
                      setSubmittedId(null);
                    }}
                  >
                    <MapPin size={14} />
                    {city}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="shift-select">3. Shift Pattern / Requirement Type</label>
              <div className="select-icon-wrap">
                <Clock size={16} />
                <select
                  id="shift-select"
                  value={shiftPattern}
                  onChange={(e) => {
                    setShiftPattern(e.target.value);
                    setSubmittedId(null);
                  }}
                >
                  {SHIFT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="org-input">Hospital / Organisation / Patient Name</label>
                <input
                  id="org-input"
                  type="text"
                  placeholder="e.g. City Care Hospital / Rajesh Patil"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone-input">Your Phone Number</label>
                <input
                  id="phone-input"
                  type="tel"
                  placeholder="+91 98XXXXXXXX"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="notes-input">Specific Requirements (Optional)</label>
              <textarea
                id="notes-input"
                rows={2}
                placeholder="Department (ICU/Ward/Casualty), number of doctors, or home care notes..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="brief-preview">
              <div className="brief-preview-top">
                <span>Generated Requirement Brief</span>
                <button type="button" className="copy-btn" onClick={handleCopy}>
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied!' : 'Copy Brief'}
                </button>
              </div>
              <pre>{buildMessage()}</pre>
            </div>

            <div className="inquiry-actions">
              <button type="submit" className="btn btn-teal">
                <Send size={16} />
                Confirm Requirement
              </button>
              <a
                href={whatsappUrl(COMPANY_INFO.founders[1].phoneRaw)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                <MessageSquare size={16} />
                WhatsApp Dr. Pavan
              </a>
              <a
                href={whatsappUrl(COMPANY_INFO.founders[0].phoneRaw)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                <MessageSquare size={16} />
                WhatsApp Dr. Anuraag
              </a>
            </div>

            {submittedId && (
              <div className="submit-confirmation" role="status">
                <Check size={18} />
                <div>
                  <strong>Duty Request {submittedId} logged for {selectedCity}!</strong>
                  <p>
                    Sent to the Central Admin Console. For immediate coordination, call or WhatsApp Dr. Pavan Maske (
                    {COMPANY_INFO.founders[1].phone}) or Dr. Anuraag Suradkar ({COMPANY_INFO.founders[0].phone}).
                  </p>
                  {onOpenAdmin && (
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-light"
                      style={{ marginTop: '0.5rem' }}
                      onClick={onOpenAdmin}
                    >
                      View in Central Admin Console →
                    </button>
                  )}
                </div>
              </div>
            )}
          </form>

          {/* Direct Founder & Office Info */}
          <div className="contact-info-stack">
            <div className="office-card">
              <span className="eyebrow-light">Head Office</span>
              <h3>{COMPANY_INFO.name}</h3>
              <p className="office-address">
                <MapPin size={18} className="icon-teal shrink-0" />
                <span>{COMPANY_INFO.address}</span>
              </p>
              <div className="office-cities">
                {COMPANY_INFO.cities.map((city) => (
                  <span key={city} className="city-badge-light">
                    {city}
                  </span>
                ))}
              </div>
            </div>

            <div className="founders-contact-list">
              <h4>Founder Members — Direct Line</h4>
              {COMPANY_INFO.founders.map((founder) => (
                <div key={founder.name} className="founder-contact-card">
                  <div className="founder-avatar">
                    <UserCheck size={22} />
                  </div>
                  <div className="founder-contact-meta">
                    <strong>{founder.name}</strong>
                    <span>{founder.role} • {founder.bio}</span>
                    <a href={`tel:${founder.phone.replace(/\s+/g, '')}`} className="founder-phone-link">
                      <Phone size={15} />
                      {founder.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
