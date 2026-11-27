import React, { useState, useEffect, useCallback } from 'react';
import {
  LayoutDashboard,
  ClipboardList,
  Stethoscope,
  Building2,
  HardHat,
  Ambulance,
  Search,
  Plus,
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Phone,
  RotateCcw,
  X,
  ShieldCheck,
  AlertCircle,
  Lock,
  LogOut,
  RefreshCw,
  Mail,
} from 'lucide-react';
import {
  AUTHORIZED_FOUNDERS,
  INITIAL_ADMIN_STATE,
  fetchAdminState,
  createDutyRequest,
  updateDutyRequest,
  createDoctor,
  updateDoctor,
  createEntity,
  resetAdminStore,
} from '../data/adminData';
import { COMPANY_INFO, SERVICES } from '../data/nexcopData';
import { NexCopLogo } from './NexCopLogo';

const CITIES = ['All', ...COMPANY_INFO.cities];
const REQUEST_STATUSES = ['Pending', 'Matched', 'Deployed', 'Completed'];
const DOCTOR_STATUSES = ['Pending Verification', 'Available', 'On Duty', 'Off Shift'];
const SESSION_KEY = 'nexcop_founder_session';

export function AdminConsole({ onBackToSite }) {
  const [founderSession, setFounderSession] = useState(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  if (!founderSession) {
    return (
      <FounderLoginGate
        onLogin={(founder) => {
          sessionStorage.setItem(SESSION_KEY, JSON.stringify(founder));
          setFounderSession(founder);
        }}
        onBackToSite={onBackToSite}
      />
    );
  }

  return (
    <AdminDashboard
      founder={founderSession}
      onLogout={() => {
        sessionStorage.removeItem(SESSION_KEY);
        setFounderSession(null);
      }}
      onBackToSite={onBackToSite}
    />
  );
}

function FounderLoginGate({ onLogin, onBackToSite }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const normalized = email.trim().toLowerCase();
    const founder = AUTHORIZED_FOUNDERS[normalized];
    if (!founder) {
      setError(
        'Access Denied: Only authorized Founder Members (anuragsuradkar@gmail.com or dr.pavanmaske@gmail.com) can access the Central Admin Console.'
      );
      return;
    }
    setError('');
    onLogin(founder);
  };

  return (
    <div className="login-gate-shell">
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="login-gate-card">
        <div className="login-logo-wrap">
          <NexCopLogo variant="stacked" size="lg" />
        </div>

        <div className="login-badge">
          <Lock size={14} />
          <span>RESTRICTED FOUNDER ACCESS</span>
        </div>

        <h1>Central Admin Console</h1>
        <p className="login-sub">
          Sign in with your authorized Founder Member email address to manage live duty requests, enrolled doctors,
          hospitals, construction sites, and ambulances.
        </p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="login-field">
            <label htmlFor="founder-email">Founder Email Address</label>
            <div className="login-input-wrap">
              <Mail size={17} />
              <input
                id="founder-email"
                type="email"
                required
                placeholder="Enter your authorized Gmail ID..."
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
              />
            </div>
          </div>

          {error && (
            <div className="login-error" role="alert">
              <AlertCircle size={16} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className="btn btn-teal btn-lg btn-3d" style={{ width: '100%' }}>
            <ShieldCheck size={18} />
            Access Central Admin Console
          </button>
        </form>

        <div className="login-footer">
          <button type="button" className="btn-link-light" onClick={onBackToSite}>
            ← Return to Main Public Website
          </button>
        </div>
      </div>
    </div>
  );
}

function AdminDashboard({ founder, onLogout, onBackToSite }) {
  const [adminState, setAdminState] = useState(INITIAL_ADMIN_STATE);
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [modalType, setModalType] = useState(null);
  const [syncing, setSyncing] = useState(false);

  const syncFromServer = useCallback(async () => {
    setSyncing(true);
    const latest = await fetchAdminState();
    setAdminState(latest);
    setSyncing(false);
  }, []);

  useEffect(() => {
    syncFromServer();
    const timer = setInterval(() => {
      fetchAdminState().then(setAdminState);
    }, 3000);
    return () => clearInterval(timer);
  }, [syncFromServer]);

  const pendingCount = adminState.dutyRequests.filter((r) => r.status === 'Pending').length;
  const unverifiedDoctors = adminState.doctors.filter((d) => !d.verified).length;

  const matchesSearchAndCity = (item, fields) => {
    const cityOk = cityFilter === 'All' || item.city === cityFilter;
    if (!cityOk) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return fields.some((f) => String(item[f] || '').toLowerCase().includes(q));
  };

  const filteredRequests = adminState.dutyRequests.filter((r) => {
    const statusOk = statusFilter === 'All' || r.status === statusFilter;
    return (
      statusOk &&
      matchesSearchAndCity(r, ['id', 'serviceTitle', 'organisation', 'city', 'assignedDoctor', 'notes'])
    );
  });

  const filteredDoctors = adminState.doctors.filter((d) =>
    matchesSearchAndCity(d, ['id', 'name', 'qualification', 'role', 'city', 'phone'])
  );

  const filteredHospitals = adminState.hospitals.filter((h) =>
    matchesSearchAndCity(h, ['id', 'name', 'type', 'city', 'departments', 'contactPerson'])
  );

  const filteredSites = adminState.constructionSites.filter((s) =>
    matchesSearchAndCity(s, ['id', 'siteName', 'builder', 'city', 'staffing'])
  );

  const filteredAmbulances = adminState.ambulances.filter((a) =>
    matchesSearchAndCity(a, ['id', 'fleetName', 'vehicleType', 'city', 'assignedDoctor'])
  );

  const handleRequestStatusChange = async (reqId, newStatus) => {
    setAdminState((prev) => ({
      ...prev,
      dutyRequests: prev.dutyRequests.map((r) =>
        r.id === reqId ? { ...r, status: newStatus } : r
      ),
    }));
    await updateDutyRequest(reqId, { status: newStatus });
  };

  const handleAssignDoctor = async (reqId, doctorLabel) => {
    const currentReq = adminState.dutyRequests.find((r) => r.id === reqId);
    const nextStatus = doctorLabel && currentReq?.status === 'Pending' ? 'Matched' : currentReq?.status;
    setAdminState((prev) => ({
      ...prev,
      dutyRequests: prev.dutyRequests.map((r) =>
        r.id === reqId ? { ...r, assignedDoctor: doctorLabel, status: nextStatus } : r
      ),
    }));
    await updateDutyRequest(reqId, { assignedDoctor: doctorLabel, status: nextStatus });
  };

  const handleVerifyDoctor = async (docId) => {
    setAdminState((prev) => ({
      ...prev,
      doctors: prev.doctors.map((d) =>
        d.id === docId ? { ...d, verified: true, status: 'Available' } : d
      ),
    }));
    await updateDoctor(docId, { verified: true, status: 'Available' });
  };

  const handleDoctorStatusChange = async (docId, newStatus) => {
    setAdminState((prev) => ({
      ...prev,
      doctors: prev.doctors.map((d) => (d.id === docId ? { ...d, status: newStatus } : d)),
    }));
    await updateDoctor(docId, { status: newStatus });
  };

  const handleResetDemo = async () => {
    const fresh = await resetAdminStore();
    setAdminState(fresh);
  };

  const getStatusClass = (status) => {
    const s = String(status || '').toLowerCase();
    if (s.includes('pending') || s.includes('urgent')) return 'status-pill status-pending';
    if (s.includes('matched') || s.includes('onboarding') || s.includes('scheduled'))
      return 'status-pill status-matched';
    if (
      s.includes('deployed') ||
      s.includes('active') ||
      s.includes('operational') ||
      s.includes('available') ||
      s.includes('standby') ||
      s.includes('on duty')
    )
      return 'status-pill status-active';
    return 'status-pill status-completed';
  };

  const openAddModalForTab = () => {
    if (activeTab === 'doctors') setModalType('doctor');
    else if (activeTab === 'hospitals') setModalType('hospital');
    else if (activeTab === 'sites') setModalType('site');
    else if (activeTab === 'ambulances') setModalType('ambulance');
    else setModalType('request');
  };

  return (
    <div className="admin-shell">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div>
          <div className="admin-sidebar-top">
            <div className="admin-logo-box">
              <NexCopLogo variant="horizontal" size="sm" />
            </div>
            <div className="admin-console-badge">
              <ShieldCheck size={14} />
              <span>CENTRAL ADMIN CONSOLE</span>
            </div>
            <div className="admin-founder-chip">
              <strong>{founder.name}</strong>
              <span>{founder.email}</span>
            </div>
          </div>

          <nav className="admin-nav" aria-label="Admin Navigation">
            <button
              type="button"
              className={`admin-nav-item ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <LayoutDashboard size={18} />
              <span>Command Overview</span>
            </button>

            <button
              type="button"
              className={`admin-nav-item ${activeTab === 'requests' ? 'active' : ''}`}
              onClick={() => setActiveTab('requests')}
            >
              <ClipboardList size={18} />
              <span>Duty Requests</span>
              {pendingCount > 0 && <span className="admin-nav-count warn">{pendingCount}</span>}
            </button>

            <button
              type="button"
              className={`admin-nav-item ${activeTab === 'doctors' ? 'active' : ''}`}
              onClick={() => setActiveTab('doctors')}
            >
              <Stethoscope size={18} />
              <span>Enrolled Doctors</span>
              <span className={`admin-nav-count ${unverifiedDoctors > 0 ? 'warn' : ''}`}>
                {adminState.doctors.length}
              </span>
            </button>

            <button
              type="button"
              className={`admin-nav-item ${activeTab === 'hospitals' ? 'active' : ''}`}
              onClick={() => setActiveTab('hospitals')}
            >
              <Building2 size={18} />
              <span>Enrolled Hospitals</span>
              <span className="admin-nav-count">{adminState.hospitals.length}</span>
            </button>

            <button
              type="button"
              className={`admin-nav-item ${activeTab === 'sites' ? 'active' : ''}`}
              onClick={() => setActiveTab('sites')}
            >
              <HardHat size={18} />
              <span>Construction Sites</span>
              <span className="admin-nav-count">{adminState.constructionSites.length}</span>
            </button>

            <button
              type="button"
              className={`admin-nav-item ${activeTab === 'ambulances' ? 'active' : ''}`}
              onClick={() => setActiveTab('ambulances')}
            >
              <Ambulance size={18} />
              <span>Ambulances</span>
              <span className="admin-nav-count">{adminState.ambulances.length}</span>
            </button>
          </nav>
        </div>

        <div className="admin-sidebar-footer">
          <button type="button" className="admin-back-btn" onClick={onBackToSite}>
            <ArrowLeft size={16} />
            Open Main Website
          </button>
          <button type="button" className="admin-back-btn" onClick={onLogout}>
            <LogOut size={16} />
            Sign Out
          </button>
          <button type="button" className="admin-reset-btn" onClick={handleResetDemo}>
            <RotateCcw size={14} />
            Reset Sample Data
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <h1>
              {activeTab === 'overview' && 'Central Operations Overview'}
              {activeTab === 'requests' && 'Duty Requests & Deployments'}
              {activeTab === 'doctors' && 'Enrolled Doctors Roster'}
              {activeTab === 'hospitals' && 'Enrolled Hospitals & Nursing Homes'}
              {activeTab === 'sites' && 'Enrolled Construction Sites (OHC)'}
              {activeTab === 'ambulances' && 'Enrolled Ambulances & Fleet Partners'}
            </h1>
            <p>Live-synced with Main Website • Pune • PCMC • Mumbai • Nashik</p>
          </div>

          <div className="admin-topbar-actions">
            <button type="button" className="btn btn-sm btn-outline" onClick={syncFromServer}>
              <RefreshCw size={14} className={syncing ? 'spin' : ''} />
              Live Sync
            </button>

            <div className="admin-search-wrap">
              <Search size={16} />
              <input
                type="search"
                placeholder="Search ID, name, city, role..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              className="admin-city-select"
              aria-label="Filter by City"
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Cities' : c}
                </option>
              ))}
            </select>

            <button type="button" className="btn btn-teal btn-sm btn-3d" onClick={openAddModalForTab}>
              <Plus size={16} />
              {activeTab === 'doctors'
                ? 'Enroll Doctor'
                : activeTab === 'hospitals'
                ? 'Enroll Hospital'
                : activeTab === 'sites'
                ? 'Enroll Site'
                : activeTab === 'ambulances'
                ? 'Enroll Ambulance'
                : 'New Duty Request'}
            </button>
          </div>
        </header>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="admin-content">
            <div className="admin-kpi-grid">
              <button type="button" className="admin-kpi-card" onClick={() => setActiveTab('requests')}>
                <div className="kpi-icon kpi-blue">
                  <ClipboardList size={22} />
                </div>
                <div className="kpi-value">{adminState.dutyRequests.length}</div>
                <div className="kpi-label">Total Duty Requests</div>
                <div className="kpi-sub warn-text">{pendingCount} Pending Assignment</div>
              </button>

              <button type="button" className="admin-kpi-card" onClick={() => setActiveTab('doctors')}>
                <div className="kpi-icon kpi-teal">
                  <Stethoscope size={22} />
                </div>
                <div className="kpi-value">{adminState.doctors.length}</div>
                <div className="kpi-label">Enrolled Doctors</div>
                <div className="kpi-sub">
                  {unverifiedDoctors > 0
                    ? `${unverifiedDoctors} Pending Verification`
                    : `${adminState.doctors.filter((d) => d.status === 'Available').length} Available Now`}
                </div>
              </button>

              <button type="button" className="admin-kpi-card" onClick={() => setActiveTab('hospitals')}>
                <div className="kpi-icon kpi-indigo">
                  <Building2 size={22} />
                </div>
                <div className="kpi-value">{adminState.hospitals.length}</div>
                <div className="kpi-label">Enrolled Hospitals</div>
                <div className="kpi-sub">Wards, ICU &amp; Casualty</div>
              </button>

              <button type="button" className="admin-kpi-card" onClick={() => setActiveTab('sites')}>
                <div className="kpi-icon kpi-amber">
                  <HardHat size={22} />
                </div>
                <div className="kpi-value">{adminState.constructionSites.length}</div>
                <div className="kpi-label">OHC Construction Sites</div>
                <div className="kpi-sub">
                  {adminState.constructionSites.reduce((acc, s) => acc + Number(s.workersCount || 0), 0)} Workers Covered
                </div>
              </button>

              <button type="button" className="admin-kpi-card" onClick={() => setActiveTab('ambulances')}>
                <div className="kpi-icon kpi-rose">
                  <Ambulance size={22} />
                </div>
                <div className="kpi-value">{adminState.ambulances.length}</div>
                <div className="kpi-label">Enrolled Ambulances</div>
                <div className="kpi-sub">
                  {adminState.ambulances.filter((a) => a.status === 'Active Transfer').length} Active Transfer
                </div>
              </button>
            </div>

            {/* City Operations Summary */}
            <div className="admin-panel">
              <div className="admin-panel-header">
                <h3>Regional Command Coverage</h3>
                <span>Live distribution across operating cities</span>
              </div>
              <div className="admin-city-grid">
                {COMPANY_INFO.cities.map((city) => {
                  const reqs = adminState.dutyRequests.filter((r) => r.city === city).length;
                  const docs = adminState.doctors.filter((d) => d.city === city).length;
                  const hosps = adminState.hospitals.filter((h) => h.city === city).length;
                  const sites = adminState.constructionSites.filter((s) => s.city === city).length;
                  const ambs = adminState.ambulances.filter((a) => a.city === city).length;
                  return (
                    <div key={city} className="admin-city-card">
                      <div className="admin-city-card-top">
                        <MapPin size={16} className="icon-teal" />
                        <strong>{city}</strong>
                      </div>
                      <div className="admin-city-stats">
                        <span>Requests: <b>{reqs}</b></span>
                        <span>Doctors: <b>{docs}</b></span>
                        <span>Hospitals: <b>{hosps}</b></span>
                        <span>OHC Sites: <b>{sites}</b></span>
                        <span>Ambulances: <b>{ambs}</b></span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recent Duty Requests */}
            <div className="admin-panel">
              <div className="admin-panel-header">
                <h3>Recent Duty Requests</h3>
                <button type="button" className="btn-link" onClick={() => setActiveTab('requests')}>
                  Manage all requests →
                </button>
              </div>
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Service &amp; Organisation</th>
                      <th>City</th>
                      <th>Shift / Pattern</th>
                      <th>Assigned Doctor</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {adminState.dutyRequests.slice(0, 5).map((req) => (
                      <tr key={req.id}>
                        <td className="mono-id">{req.id}</td>
                        <td>
                          <strong>{req.organisation}</strong>
                          <div className="cell-sub">{req.serviceTitle}</div>
                        </td>
                        <td>{req.city}</td>
                        <td>{req.shiftPattern}</td>
                        <td>{req.assignedDoctor || <span className="unassigned">Unassigned</span>}</td>
                        <td>
                          <span className={getStatusClass(req.status)}>{req.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* DUTY REQUESTS TAB */}
        {activeTab === 'requests' && (
          <div className="admin-content">
            <div className="admin-filter-bar">
              {['All', ...REQUEST_STATUSES].map((st) => (
                <button
                  key={st}
                  type="button"
                  className={`filter-pill ${statusFilter === st ? 'active' : ''}`}
                  onClick={() => setStatusFilter(st)}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="admin-panel">
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Request ID</th>
                      <th>Organisation / Patient</th>
                      <th>Service Line</th>
                      <th>City &amp; Shift</th>
                      <th>Assign Doctor</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRequests.map((req) => (
                      <tr key={req.id}>
                        <td>
                          <span className="mono-id">{req.id}</span>
                          <div className="cell-sub">{req.createdAt}</div>
                        </td>
                        <td>
                          <strong>{req.organisation}</strong>
                          <div className="cell-sub">
                            <Phone size={12} /> {req.contactPhone}
                          </div>
                          {req.notes && <div className="cell-notes">{req.notes}</div>}
                        </td>
                        <td>{req.serviceTitle}</td>
                        <td>
                          <strong>{req.city}</strong>
                          <div className="cell-sub">{req.shiftPattern}</div>
                        </td>
                        <td>
                          <select
                            className="inline-select"
                            aria-label={`Assign doctor to ${req.id}`}
                            value={req.assignedDoctor}
                            onChange={(e) => handleAssignDoctor(req.id, e.target.value)}
                          >
                            <option value="">-- Select Doctor --</option>
                            {adminState.doctors.map((doc) => {
                              const label = `${doc.name} (${doc.qualification})`;
                              return (
                                <option key={doc.id} value={label}>
                                  {label} • {doc.city}
                                </option>
                              );
                            })}
                          </select>
                        </td>
                        <td>
                          <select
                            className={`inline-status ${getStatusClass(req.status)}`}
                            aria-label={`Status for ${req.id}`}
                            value={req.status}
                            onChange={(e) => handleRequestStatusChange(req.id, e.target.value)}
                          >
                            {REQUEST_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredRequests.length === 0 && (
                  <div className="admin-empty">
                    <AlertCircle size={20} />
                    <span>No duty requests match the current filters.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ENROLLED DOCTORS TAB */}
        {activeTab === 'doctors' && (
          <div className="admin-content">
            <div className="admin-panel">
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Doctor Name</th>
                      <th>Qualification &amp; Role</th>
                      <th>City</th>
                      <th>Shift Preference</th>
                      <th>Contact</th>
                      <th>Status &amp; Verification</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDoctors.map((doc) => (
                      <tr key={doc.id}>
                        <td className="mono-id">{doc.id}</td>
                        <td>
                          <strong>{doc.name}</strong>
                          {doc.verified ? (
                            <div className="cell-sub verified-tag">
                              <CheckCircle2 size={12} /> Credential Verified
                            </div>
                          ) : (
                            <button
                              type="button"
                              className="verify-action-btn"
                              onClick={() => handleVerifyDoctor(doc.id)}
                            >
                              Verify &amp; Approve
                            </button>
                          )}
                        </td>
                        <td>
                          <strong>{doc.qualification}</strong>
                          <div className="cell-sub">{doc.role} • {doc.experience}</div>
                        </td>
                        <td>{doc.city}</td>
                        <td>{doc.shiftPreference}</td>
                        <td>{doc.phone}</td>
                        <td>
                          <select
                            className={`inline-status ${getStatusClass(doc.status)}`}
                            aria-label={`Status for ${doc.name}`}
                            value={doc.status}
                            onChange={(e) => handleDoctorStatusChange(doc.id, e.target.value)}
                          >
                            {DOCTOR_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ENROLLED HOSPITALS TAB */}
        {activeTab === 'hospitals' && (
          <div className="admin-content">
            <div className="admin-panel">
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Hospital / Institution</th>
                      <th>City</th>
                      <th>Departments Covered</th>
                      <th>Shift Pattern</th>
                      <th>Active Doctors</th>
                      <th>Contact Person</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredHospitals.map((h) => (
                      <tr key={h.id}>
                        <td className="mono-id">{h.id}</td>
                        <td>
                          <strong>{h.name}</strong>
                          <div className="cell-sub">{h.type}</div>
                        </td>
                        <td>{h.city}</td>
                        <td>{h.departments}</td>
                        <td>{h.shiftPattern}</td>
                        <td>
                          <strong>{h.activeDoctors}</strong>
                        </td>
                        <td>
                          {h.contactPerson}
                          <div className="cell-sub">{h.phone}</div>
                        </td>
                        <td>
                          <span className={getStatusClass(h.status)}>{h.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* CONSTRUCTION SITES (OHC) TAB */}
        {activeTab === 'sites' && (
          <div className="admin-content">
            <div className="admin-panel">
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Project Site &amp; Builder</th>
                      <th>City</th>
                      <th>Workers</th>
                      <th>OHC Staffing</th>
                      <th>Active OHC Scope</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSites.map((s) => (
                      <tr key={s.id}>
                        <td className="mono-id">{s.id}</td>
                        <td>
                          <strong>{s.siteName}</strong>
                          <div className="cell-sub">{s.builder}</div>
                        </td>
                        <td>{s.city}</td>
                        <td>
                          <strong>{s.workersCount}</strong>
                        </td>
                        <td>{s.staffing}</td>
                        <td>{s.servicesActive}</td>
                        <td>
                          <span className={getStatusClass(s.status)}>{s.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* AMBULANCES TAB */}
        {activeTab === 'ambulances' && (
          <div className="admin-content">
            <div className="admin-panel">
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Fleet / Vehicle</th>
                      <th>Ambulance Type</th>
                      <th>City</th>
                      <th>Assigned Doctor</th>
                      <th>Transfer Scope</th>
                      <th>Contact</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAmbulances.map((a) => (
                      <tr key={a.id}>
                        <td className="mono-id">{a.id}</td>
                        <td>
                          <strong>{a.fleetName}</strong>
                        </td>
                        <td>{a.vehicleType}</td>
                        <td>{a.city}</td>
                        <td>{a.assignedDoctor}</td>
                        <td>{a.transferScope}</td>
                        <td>{a.contactPhone}</td>
                        <td>
                          <span className={getStatusClass(a.status)}>{a.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ENROLL / ADD MODAL */}
      {modalType && (
        <EnrollModal
          type={modalType}
          onClose={() => setModalType(null)}
          onSave={async (record) => {
            if (modalType === 'doctor') {
              const saved = await createDoctor(record);
              setAdminState((prev) => ({ ...prev, doctors: [saved, ...prev.doctors] }));
            } else if (modalType === 'hospital') {
              await createEntity('hospitals', record);
              setAdminState((prev) => ({ ...prev, hospitals: [record, ...prev.hospitals] }));
            } else if (modalType === 'site') {
              await createEntity('sites', record);
              setAdminState((prev) => ({ ...prev, constructionSites: [record, ...prev.constructionSites] }));
            } else if (modalType === 'ambulance') {
              await createEntity('ambulances', record);
              setAdminState((prev) => ({ ...prev, ambulances: [record, ...prev.ambulances] }));
            } else {
              const saved = await createDutyRequest(record);
              setAdminState((prev) => ({ ...prev, dutyRequests: [saved, ...prev.dutyRequests] }));
            }
            setModalType(null);
          }}
        />
      )}
    </div>
  );
}

function EnrollModal({ type, onClose, onSave }) {
  const [form, setForm] = useState({
    name: '',
    sub: '',
    city: 'Pune',
    extra1: '',
    extra2: '',
    phone: '',
    serviceId: SERVICES[0].id,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const rand = Math.floor(600 + Math.random() * 350);

    if (type === 'doctor') {
      onSave({
        name: form.name || 'Dr. New Clinician',
        qualification: form.sub || 'MBBS',
        role: form.extra1 || 'RMO / Duty Doctor',
        city: form.city,
        experience: form.extra2 || '3 yrs',
        shiftPreference: 'Rotational',
        phone: form.phone || '+91 98000 00000',
        status: 'Available',
        verified: true,
      });
    } else if (type === 'hospital') {
      onSave({
        id: `HSP-${rand}`,
        name: form.name || 'New Partner Hospital',
        type: form.sub || 'Multi-Department Hospital',
        city: form.city,
        departments: form.extra1 || 'General Wards, Casualty',
        shiftPattern: form.extra2 || '12-Hour Rotational',
        activeDoctors: 1,
        contactPerson: 'Medical Superintendent',
        phone: form.phone || '+91 98000 00000',
        status: 'Active Partner',
      });
    } else if (type === 'site') {
      onSave({
        id: `OHC-${rand}`,
        siteName: form.name || 'New Construction Site',
        builder: form.sub || 'Partner Developer',
        city: form.city,
        workersCount: Number(form.extra1) || 250,
        staffing: form.extra2 || '1 Full-Time OHC Doctor',
        servicesActive: 'On-site injury response & worker check-ups',
        status: 'Operational',
      });
    } else if (type === 'ambulance') {
      onSave({
        id: `AMB-${rand}`,
        fleetName: form.name || 'New Fleet Unit',
        vehicleType: form.sub || 'ALS Cardiac Ambulance',
        city: form.city,
        assignedDoctor: form.extra1 || 'On-Call Pool',
        transferScope: form.extra2 || 'Emergency & Inter-hospital Transfers',
        contactPhone: form.phone || '+91 98000 00000',
        status: 'Standby Ready',
      });
    } else {
      const svc = SERVICES.find((s) => s.id === form.serviceId) || SERVICES[0];
      onSave({
        serviceId: svc.id,
        serviceTitle: svc.title,
        city: form.city,
        shiftPattern: form.extra1 || '12-Hour Rotational',
        organisation: form.name || 'Hospital Requirement',
        contactPhone: form.phone || '+91 98000 00000',
        notes: form.extra2 || 'Added from Central Admin Console',
      });
    }
  };

  const titles = {
    doctor: 'Enroll New Doctor',
    hospital: 'Enroll New Hospital',
    site: 'Enroll Construction Site (OHC)',
    ambulance: 'Enroll Ambulance Unit',
    request: 'Create New Duty Request',
  };

  return (
    <div className="admin-modal-backdrop" role="dialog" aria-modal="true" aria-label={titles[type]}>
      <div className="admin-modal">
        <div className="admin-modal-header">
          <h3>{titles[type]}</h3>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="admin-modal-form">
          {type === 'request' && (
            <div className="admin-form-group">
              <label>Service Line</label>
              <select
                value={form.serviceId}
                onChange={(e) => setForm({ ...form, serviceId: e.target.value })}
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="admin-form-group">
            <label>
              {type === 'doctor'
                ? 'Doctor Full Name'
                : type === 'hospital'
                ? 'Hospital / Nursing Home Name'
                : type === 'site'
                ? 'Construction Project Site Name'
                : type === 'ambulance'
                ? 'Fleet Name & Vehicle Number'
                : 'Hospital / Organisation / Patient Name'}
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter name..."
            />
          </div>

          {type !== 'request' && (
            <div className="admin-form-group">
              <label>
                {type === 'doctor'
                  ? 'Qualification (e.g. MBBS, BAMS, IDCCM)'
                  : type === 'hospital'
                  ? 'Institution Type'
                  : type === 'site'
                  ? 'Builder / Developer Name'
                  : 'Ambulance Type (ALS / BLS / Cardiac)'}
              </label>
              <input
                type="text"
                required
                value={form.sub}
                onChange={(e) => setForm({ ...form, sub: e.target.value })}
                placeholder="Enter details..."
              />
            </div>
          )}

          <div className="admin-form-row">
            <div className="admin-form-group">
              <label>Operating City</label>
              <select value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })}>
                {COMPANY_INFO.cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-form-group">
              <label>{type === 'site' ? 'Worker Headcount' : 'Contact Phone'}</label>
              <input
                type="text"
                value={type === 'site' ? form.extra1 : form.phone}
                onChange={(e) =>
                  type === 'site'
                    ? setForm({ ...form, extra1: e.target.value })
                    : setForm({ ...form, phone: e.target.value })
                }
                placeholder={type === 'site' ? 'e.g. 350' : '+91 98XXXXXXXX'}
              />
            </div>
          </div>

          <div className="admin-form-group">
            <label>
              {type === 'doctor'
                ? 'Primary Role (e.g. ICU Duty, RMO)'
                : type === 'hospital'
                ? 'Departments Covered'
                : type === 'site'
                ? 'OHC Staffing Setup'
                : type === 'ambulance'
                ? 'Assigned Doctor / Pool'
                : 'Shift Pattern'}
            </label>
            <input
              type="text"
              value={type === 'site' ? form.extra2 : form.extra1}
              onChange={(e) =>
                type === 'site'
                  ? setForm({ ...form, extra2: e.target.value })
                  : setForm({ ...form, extra1: e.target.value })
              }
              placeholder="Enter details..."
            />
          </div>

          <div className="admin-modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save &amp; Enroll
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
