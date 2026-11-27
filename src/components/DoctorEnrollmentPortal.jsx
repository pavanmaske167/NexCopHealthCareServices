import React, { useState } from 'react';
import { Stethoscope, CheckCircle2, ShieldCheck, UserPlus } from 'lucide-react';
import { COMPANY_INFO } from '../data/nexcopData';
import { createDoctor } from '../data/adminData';

const QUALIFICATIONS = ['MBBS', 'BAMS', 'MBBS, IDCCM', 'MBBS (ACLS/BLS)', 'MD / MS', 'BAMS, PGDEMS', 'BHMS', 'Other'];
const ROLES = [
  'Regular Hospital Duty Doctor',
  'Locum RMO',
  'ICU Duty Doctor',
  'Emergency / Casualty Doctor',
  'Ambulance Doctor',
  'OHC Site Doctor',
  'Home Visit Physician',
];
const SHIFTS = [
  'Morning Shift',
  'Evening Shift',
  'Night Shift',
  '12-Hour / 24-Hour Rotational',
  'Flexible / On-Call',
];

export function DoctorEnrollmentPortal() {
  const [form, setForm] = useState({
    name: '',
    qualification: QUALIFICATIONS[0],
    role: ROLES[0],
    city: COMPANY_INFO.cities[0],
    experience: '',
    shiftPreference: SHIFTS[3],
    phone: '',
    regNo: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [enrolledRecord, setEnrolledRecord] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const created = await createDoctor({
      name: form.name.trim(),
      qualification: form.qualification,
      role: form.role,
      city: form.city,
      experience: form.experience.trim() || '2 yrs',
      shiftPreference: form.shiftPreference,
      phone: form.phone.trim(),
      regNo: form.regNo.trim(),
      status: 'Pending Verification',
      verified: false,
    });
    setEnrolledRecord(created);
    setSubmitting(false);
    setForm({
      name: '',
      qualification: QUALIFICATIONS[0],
      role: ROLES[0],
      city: COMPANY_INFO.cities[0],
      experience: '',
      shiftPreference: SHIFTS[3],
      phone: '',
      regNo: '',
    });
  };

  return (
    <section id="enroll-doctor" className="section section-light">
      <div className="container">
        <div className="doctor-portal-grid">
          {/* Left Info Column */}
          <div className="doctor-portal-info">
            <span className="eyebrow">Doctor Enrollment Portal</span>
            <h2 className="section-title">Join the NexCop Clinical Network</h2>
            <p className="lead-text">
              Are you a qualified doctor looking for regular hospital duties, Locum RMO shifts, ICU/Emergency duties,
              Ambulance transfers, OHC site roles, or Home Visit appointments?
            </p>
            <p>
              Register your profile here. Your enrollment is sent directly to our Founder Members (
              <strong>Dr. Anuraag Suradkar</strong> &amp; <strong>Dr. Pavan Maske</strong>) in the Central Admin Console
              for credential verification and immediate shift matching.
            </p>

            <div className="doctor-portal-perks">
              <div className="perk-item">
                <ShieldCheck size={20} className="icon-teal shrink-0" />
                <div>
                  <strong>Founder-Led Coordination</strong>
                  <span>Work directly with practising doctors who value clinical standards.</span>
                </div>
              </div>
              <div className="perk-item">
                <Stethoscope size={20} className="icon-teal shrink-0" />
                <div>
                  <strong>Flexible Duty Patterns</strong>
                  <span>Morning, evening, night, 12-hr, and 24-hr shifts across 4 cities.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Registration Form */}
          <form className="doctor-enroll-card card-3d" onSubmit={handleSubmit}>
            <div className="doctor-enroll-header">
              <UserPlus size={20} className="icon-teal" />
              <div>
                <h3>Doctor Registration Form</h3>
                <p>Instantly syncs with NexCop Central Admin Console</p>
              </div>
            </div>

            <div className="enroll-form-row">
              <div className="enroll-field">
                <label htmlFor="doc-name">Doctor Full Name *</label>
                <input
                  id="doc-name"
                  type="text"
                  required
                  placeholder="e.g. Dr. Siddharth Joshi"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="enroll-field">
                <label htmlFor="doc-phone">Mobile Number *</label>
                <input
                  id="doc-phone"
                  type="tel"
                  required
                  placeholder="+91 98XXXXXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="enroll-form-row">
              <div className="enroll-field">
                <label htmlFor="doc-qual">Qualification *</label>
                <select
                  id="doc-qual"
                  value={form.qualification}
                  onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                >
                  {QUALIFICATIONS.map((q) => (
                    <option key={q} value={q}>
                      {q}
                    </option>
                  ))}
                </select>
              </div>
              <div className="enroll-field">
                <label htmlFor="doc-role">Preferred Clinical Role *</label>
                <select
                  id="doc-role"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="enroll-form-row">
              <div className="enroll-field">
                <label htmlFor="doc-city">Preferred City *</label>
                <select
                  id="doc-city"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                >
                  {COMPANY_INFO.cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="enroll-field">
                <label htmlFor="doc-shift">Shift Preference</label>
                <select
                  id="doc-shift"
                  value={form.shiftPreference}
                  onChange={(e) => setForm({ ...form, shiftPreference: e.target.value })}
                >
                  {SHIFTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="enroll-form-row">
              <div className="enroll-field">
                <label htmlFor="doc-exp">Clinical Experience</label>
                <input
                  id="doc-exp"
                  type="text"
                  placeholder="e.g. 3 years"
                  value={form.experience}
                  onChange={(e) => setForm({ ...form, experience: e.target.value })}
                />
              </div>
              <div className="enroll-field">
                <label htmlFor="doc-reg">Medical Council Reg. No. (Optional)</label>
                <input
                  id="doc-reg"
                  type="text"
                  placeholder="e.g. MMC-2021/04/1234"
                  value={form.regNo}
                  onChange={(e) => setForm({ ...form, regNo: e.target.value })}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" disabled={submitting} style={{ width: '100%' }}>
              <UserPlus size={18} />
              {submitting ? 'Submitting Registration...' : 'Enroll as NexCop Doctor'}
            </button>

            {enrolledRecord && (
              <div className="enroll-success-banner" role="status">
                <CheckCircle2 size={20} className="icon-teal shrink-0" />
                <div>
                  <strong>Registration Received ({enrolledRecord.id})!</strong>
                  <p>
                    {enrolledRecord.name} ({enrolledRecord.qualification}) is now visible in the Central Admin Console
                    for verification by Dr. Anuraag Suradkar &amp; Dr. Pavan Maske.
                  </p>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
