import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INITIAL_ADMIN_STATE } from './src/data/adminData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');
const PORT = 5175;

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(INITIAL_ADMIN_STATE, null, 2), 'utf8');
  }
}

function readStore() {
  ensureStore();
  try {
    return JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
  } catch {
    return INITIAL_ADMIN_STATE;
  }
}

function writeStore(data) {
  ensureStore();
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function formatNow() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    sendJson(res, 204, {});
    return;
  }

  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = url.pathname;

  try {
    if (req.method === 'GET' && pathname === '/api/state') {
      sendJson(res, 200, readStore());
      return;
    }

    if (req.method === 'POST' && pathname === '/api/requests') {
      const body = await readBody(req);
      const state = readStore();
      const nextId = `REQ-${1042 + state.dutyRequests.length}`;
      const record = {
        id: nextId,
        serviceId: body.serviceId || 'hospital-duty',
        serviceTitle: body.serviceTitle || 'Regular Hospital Duty Doctor Services',
        city: body.city || 'Pune',
        shiftPattern: body.shiftPattern || '12-Hour Rotational',
        organisation: body.organisation || 'Direct Website Inquiry',
        contactPhone: body.contactPhone || 'Not provided',
        notes: body.notes || 'Submitted via public website.',
        status: 'Pending',
        assignedDoctor: '',
        createdAt: formatNow(),
        priority: String(body.shiftPattern || '').includes('Urgent') ? 'Urgent' : 'Standard',
      };
      state.dutyRequests = [record, ...state.dutyRequests];
      writeStore(state);
      sendJson(res, 201, record);
      return;
    }

    if (req.method === 'PATCH' && pathname.startsWith('/api/requests/')) {
      const id = decodeURIComponent(pathname.replace('/api/requests/', ''));
      const body = await readBody(req);
      const state = readStore();
      state.dutyRequests = state.dutyRequests.map((r) => (r.id === id ? { ...r, ...body } : r));
      writeStore(state);
      sendJson(res, 200, { ok: true });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/doctors') {
      const body = await readBody(req);
      const state = readStore();
      const nextId = `DOC-${201 + state.doctors.length}`;
      const record = {
        id: nextId,
        name: body.name || 'Dr. New Clinician',
        qualification: body.qualification || 'MBBS',
        role: body.role || 'RMO / Duty Doctor',
        city: body.city || 'Pune',
        experience: body.experience || '2 yrs',
        shiftPreference: body.shiftPreference || 'Rotational',
        phone: body.phone || 'Not provided',
        regNo: body.regNo || '',
        status: body.status || 'Pending Verification',
        verified: Boolean(body.verified),
        enrolledAt: formatNow(),
      };
      state.doctors = [record, ...state.doctors];
      writeStore(state);
      sendJson(res, 201, record);
      return;
    }

    if (req.method === 'PATCH' && pathname.startsWith('/api/doctors/')) {
      const id = decodeURIComponent(pathname.replace('/api/doctors/', ''));
      const body = await readBody(req);
      const state = readStore();
      state.doctors = state.doctors.map((d) => (d.id === id ? { ...d, ...body } : d));
      writeStore(state);
      sendJson(res, 200, { ok: true });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/hospitals') {
      const body = await readBody(req);
      const state = readStore();
      state.hospitals = [body, ...state.hospitals];
      writeStore(state);
      sendJson(res, 201, body);
      return;
    }

    if (req.method === 'POST' && pathname === '/api/sites') {
      const body = await readBody(req);
      const state = readStore();
      state.constructionSites = [body, ...state.constructionSites];
      writeStore(state);
      sendJson(res, 201, body);
      return;
    }

    if (req.method === 'POST' && pathname === '/api/ambulances') {
      const body = await readBody(req);
      const state = readStore();
      state.ambulances = [body, ...state.ambulances];
      writeStore(state);
      sendJson(res, 201, body);
      return;
    }

    if (req.method === 'POST' && pathname === '/api/reset') {
      writeStore(INITIAL_ADMIN_STATE);
      sendJson(res, 200, INITIAL_ADMIN_STATE);
      return;
    }

    sendJson(res, 404, { error: 'Not found' });
  } catch (err) {
    sendJson(res, 500, { error: err.message });
  }
});

ensureStore();
server.listen(PORT, () => {
  console.log(`NexCop Live Sync API running at http://localhost:${PORT}`);
});
