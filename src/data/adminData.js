import { supabase } from '../lib/supabaseClient';

export const ADMIN_STORAGE_KEY = 'nexcop_central_admin_v1';

export const AUTHORIZED_FOUNDERS = {
  'anuragsuradkar@gmail.com': {
    name: 'Dr. Anuraag Suradkar',
    email: 'anuragsuradkar@gmail.com',
    role: 'Founder Member',
  },
  'dr.pavanmaske@gmail.com': {
    name: 'Dr. Pavan Maske',
    email: 'dr.pavanmaske@gmail.com',
    role: 'Founder Member',
  },
};

export const INITIAL_ADMIN_STATE = {
  dutyRequests: [],
  doctors: [],
  hospitals: [],
  constructionSites: [],
  ambulances: [],
};

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function mapDutyRequestFromDb(row) {
  return {
    id: row.id,
    serviceId: row.service_id,
    serviceTitle: row.service_title,
    city: row.city,
    shiftPattern: row.shift_pattern,
    organisation: row.organisation,
    contactPhone: row.contact_phone,
    notes: row.notes || '',
    status: row.status,
    assignedDoctor: row.assigned_doctor || '',
    priority: row.priority || 'Standard',
    createdAt: formatDate(row.created_at),
  };
}

function mapDoctorFromDb(row) {
  return {
    id: row.id,
    name: row.name,
    qualification: row.qualification,
    role: row.role,
    city: row.city,
    experience: row.experience || '',
    shiftPreference: row.shift_preference || 'Rotational',
    phone: row.phone,
    regNo: row.reg_no || '',
    status: row.status,
    verified: Boolean(row.verified),
  };
}

function mapHospitalFromDb(row) {
  return {
    id: row.id,
    name: row.name,
    type: row.type,
    city: row.city,
    departments: row.departments,
    shiftPattern: row.shift_pattern,
    activeDoctors: row.active_doctors ?? 1,
    contactPerson: row.contact_person || '',
    phone: row.phone || '',
    status: row.status,
  };
}

function mapSiteFromDb(row) {
  return {
    id: row.id,
    siteName: row.site_name,
    builder: row.builder,
    city: row.city,
    workersCount: row.workers_count ?? 0,
    staffing: row.staffing,
    servicesActive: row.services_active || '',
    status: row.status,
  };
}

function mapAmbulanceFromDb(row) {
  return {
    id: row.id,
    fleetName: row.fleet_name,
    vehicleType: row.vehicle_type,
    city: row.city,
    assignedDoctor: row.assigned_doctor || 'On-Call Pool',
    transferScope: row.transfer_scope || '',
    contactPhone: row.contact_phone || '',
    status: row.status,
  };
}

export function loadAdminState() {
  try {
    const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
    return raw ? JSON.parse(raw) : INITIAL_ADMIN_STATE;
  } catch {
    return INITIAL_ADMIN_STATE;
  }
}

export function saveAdminState(state) {
  try {
    localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore
  }
}

export async function fetchAdminState() {
  const [reqsRes, docsRes, hospsRes, sitesRes, ambsRes] = await Promise.all([
    supabase.from('duty_requests').select('*').order('created_at', { ascending: false }),
    supabase.from('enrolled_doctors').select('*').order('created_at', { ascending: false }),
    supabase.from('enrolled_hospitals').select('*').order('created_at', { ascending: false }),
    supabase.from('construction_sites').select('*').order('created_at', { ascending: false }),
    supabase.from('enrolled_ambulances').select('*').order('created_at', { ascending: false }),
  ]);

  if (reqsRes.error || docsRes.error || hospsRes.error || sitesRes.error || ambsRes.error) {
    console.error('Supabase fetch error:', {
      reqs: reqsRes.error,
      docs: docsRes.error,
      hosps: hospsRes.error,
      sites: sitesRes.error,
      ambs: ambsRes.error,
    });
    return loadAdminState();
  }

  const nextState = {
    dutyRequests: (reqsRes.data || []).map(mapDutyRequestFromDb),
    doctors: (docsRes.data || []).map(mapDoctorFromDb),
    hospitals: (hospsRes.data || []).map(mapHospitalFromDb),
    constructionSites: (sitesRes.data || []).map(mapSiteFromDb),
    ambulances: (ambsRes.data || []).map(mapAmbulanceFromDb),
  };
  saveAdminState(nextState);
  return nextState;
}

export async function createDutyRequest(payload) {
  const uniqueId = `REQ-${Math.floor(1100 + (Date.now() % 8800))}`;
  const row = {
    id: uniqueId,
    service_id: payload.serviceId || 'hospital-duty',
    service_title: payload.serviceTitle || 'Regular Hospital Duty Doctor Services',
    city: payload.city || 'Pune',
    shift_pattern: payload.shiftPattern || '12-Hour Rotational',
    organisation: payload.organisation || 'Direct Website Inquiry',
    contact_phone: payload.contactPhone || 'Not provided',
    notes: payload.notes || 'Submitted via public website.',
    status: 'Pending',
    assigned_doctor: '',
    priority: String(payload.shiftPattern || '').includes('Urgent') ? 'Urgent' : 'Standard',
  };

  const { data, error } = await supabase.from('duty_requests').insert(row).select().single();
  if (error) {
    console.error('Supabase insert duty_requests error:', error);
    return mapDutyRequestFromDb({ ...row, created_at: new Date().toISOString() });
  }
  return mapDutyRequestFromDb(data);
}

export async function updateDutyRequest(id, patch) {
  const dbPatch = {};
  if (patch.status !== undefined) dbPatch.status = patch.status;
  if (patch.assignedDoctor !== undefined) dbPatch.assigned_doctor = patch.assignedDoctor;

  const { error } = await supabase.from('duty_requests').update(dbPatch).eq('id', id);
  if (error) {
    console.error('Supabase update duty_requests error:', error);
  }
}

export async function createDoctor(payload) {
  const uniqueId = `DOC-${Math.floor(210 + (Date.now() % 780))}`;
  const row = {
    id: uniqueId,
    name: payload.name || 'Dr. New Clinician',
    qualification: payload.qualification || 'MBBS',
    role: payload.role || 'RMO / Duty Doctor',
    city: payload.city || 'Pune',
    experience: payload.experience || '2 yrs',
    shift_preference: payload.shiftPreference || 'Rotational',
    phone: payload.phone || 'Not provided',
    reg_no: payload.regNo || '',
    status: payload.status || 'Pending Verification',
    verified: Boolean(payload.verified),
  };

  const { data, error } = await supabase.from('enrolled_doctors').insert(row).select().single();
  if (error) {
    console.error('Supabase insert enrolled_doctors error:', error);
    return mapDoctorFromDb(row);
  }
  return mapDoctorFromDb(data);
}

export async function updateDoctor(id, patch) {
  const dbPatch = {};
  if (patch.status !== undefined) dbPatch.status = patch.status;
  if (patch.verified !== undefined) dbPatch.verified = patch.verified;

  const { error } = await supabase.from('enrolled_doctors').update(dbPatch).eq('id', id);
  if (error) {
    console.error('Supabase update enrolled_doctors error:', error);
  }
}

export async function createEntity(endpoint, record) {
  if (endpoint === 'hospitals') {
    const row = {
      id: record.id,
      name: record.name,
      type: record.type,
      city: record.city,
      departments: record.departments,
      shift_pattern: record.shiftPattern,
      active_doctors: record.activeDoctors ?? 1,
      contact_person: record.contactPerson || '',
      phone: record.phone || '',
      status: record.status || 'Active Partner',
    };
    const { error } = await supabase.from('enrolled_hospitals').insert(row);
    if (error) console.error('Supabase insert enrolled_hospitals error:', error);
  } else if (endpoint === 'sites') {
    const row = {
      id: record.id,
      site_name: record.siteName,
      builder: record.builder,
      city: record.city,
      workers_count: Number(record.workersCount) || 0,
      staffing: record.staffing,
      services_active: record.servicesActive || '',
      status: record.status || 'Operational',
    };
    const { error } = await supabase.from('construction_sites').insert(row);
    if (error) console.error('Supabase insert construction_sites error:', error);
  } else if (endpoint === 'ambulances') {
    const row = {
      id: record.id,
      fleet_name: record.fleetName,
      vehicle_type: record.vehicleType,
      city: record.city,
      assigned_doctor: record.assignedDoctor || 'On-Call Pool',
      transfer_scope: record.transferScope || '',
      contact_phone: record.contactPhone || '',
      status: record.status || 'Standby Ready',
    };
    const { error } = await supabase.from('enrolled_ambulances').insert(row);
    if (error) console.error('Supabase insert enrolled_ambulances error:', error);
  }
}

export async function resetAdminStore() {
  return await fetchAdminState();
}
