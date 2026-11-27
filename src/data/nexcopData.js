export const COMPANY_INFO = {
  name: 'NexCop Healthcare Services',
  tagline: 'Care. Expertise. Excellence.',
  subTagline: 'Reliable Medical Manpower & On-Ground Healthcare Solutions',
  address:
    'Sujata Elegance, Samarth Nagari, Sector Number 23, Siddhivinayak Nagari, Nigdi, PCMC, Dehu Road, Maharashtra – 411044',
  cities: ['Pune', 'PCMC', 'Mumbai', 'Nashik'],
  founders: [
    {
      name: 'Dr. Anuraag Suradkar',
      role: 'Founder Member',
      bio: 'Practising doctor leading quality and client relationships',
      phone: '+91 9130120890',
      phoneRaw: '919130120890',
    },
    {
      name: 'Dr. Pavan Maske',
      role: 'Founder Member',
      bio: 'Practising doctor leading quality and client relationships',
      phone: '+91 9145569510',
      phoneRaw: '919145569510',
    },
  ],
};

export const KEY_METRICS = [
  {
    value: '4',
    label: 'Operating Cities',
    detail: 'Pune • PCMC • Mumbai • Nashik',
  },
  {
    value: '5',
    label: 'Service Lines',
    detail: 'Hospital duty, Locum RMO, Ambulance, OHC, Home Visit',
  },
  {
    value: 'Founder-Led',
    label: 'Quality Oversight',
    detail: 'Run by practising doctors',
  },
  {
    value: 'Flexible',
    label: 'Duty Patterns',
    detail: 'Morning, evening and night shifts',
  },
];

export const APPROACH_PILLARS = [
  {
    title: 'Hospitals & Healthcare Institutions',
    description:
      'We work as an extension of your clinical team – understanding duty patterns, protocols and escalation structures before a doctor joins.',
  },
  {
    title: 'Industries & Corporate Organisations',
    description:
      'From construction sites to corporate premises, we set up and run on-site healthcare support that keeps people safe and workplaces prepared.',
  },
  {
    title: 'Reliable Professionals & Services',
    description:
      'Credential-verified, experienced doctors and allied staff, matched to each requirement and backed by ongoing coordination.',
  },
];

export const VISION_MISSION = {
  vision: {
    title: 'To be a trusted and recognised healthcare service partner',
    description:
      'We envision a healthcare ecosystem in which hospitals, institutions, industries and families can always rely on NexCop Healthcare Services for dependable medical professionals, responsive on-ground support and consistently high standards of care.',
  },
  mission: {
    title: 'Reliable, accessible and professional healthcare services',
    description:
      'Our mission is to provide reliable, accessible, professional and quality healthcare services – placing qualified doctors and clinical support exactly where they are needed, supporting the institutions that care for patients and the communities that depend on them.',
  },
};

export const CORE_VALUES = [
  {
    title: 'Professionalism',
    description: 'Courteous, disciplined and ethical conduct in every institution we serve.',
  },
  {
    title: 'Clinical Excellence',
    description: 'Doctors who work to hospital protocols and accepted clinical standards.',
  },
  {
    title: 'Reliability',
    description: 'Dependable duty coverage, with replacement backup when it matters.',
  },
  {
    title: 'Integrity',
    description: 'Honest communication and transparent terms agreed up-front.',
  },
  {
    title: 'Patient-Centred Care',
    description: 'Every deployment is guided by patient safety, dignity and comfort.',
  },
  {
    title: 'Commitment',
    description: 'Long-term accountability to our partners, doctors and patients.',
  },
  {
    title: 'Operational Efficiency',
    description: 'Prompt coordination and clear processes with minimal disruption.',
  },
];

export const SERVICES = [
  {
    id: 'hospital-duty',
    number: '01',
    isNew: true,
    title: 'Regular Hospital Duty Doctor Services',
    shortTitle: 'Hospital Duty Doctors',
    summary:
      'Qualified, experienced doctors for regular hospital duties – wards, emergency, ICU and IPD – on day, night and rotational shifts.',
    description:
      'NexCop Healthcare Services provides hospitals with qualified, experienced and dependable doctors for regular hospital duties and day-to-day clinical requirements – so that wards, emergency and critical-care teams are covered shift after shift.',
    offers: [
      'MBBS, BAMS, RMO and DMO doctors',
      'Ward, emergency and ICU duty doctors (ICU subject to qualifications and experience)',
      'Casualty and IPD patient management',
      'Day, night and rotational duties',
      '12-hour and 24-hour duty arrangements, as per hospital requirements',
      'Other specialist doctors as per hospital requirements',
    ],
    idealFor:
      'Hospitals, nursing homes and healthcare institutions needing regular duty doctor cover.',
  },
  {
    id: 'locum-rmo',
    number: '02',
    isNew: false,
    title: 'Locum RMO Services',
    shortTitle: 'Locum RMO',
    summary:
      'Temporary & flexible Resident Medical Officers for hospitals, nursing homes and clinics.',
    description:
      'Our Locum Resident Medical Officer (RMO) service gives hospitals, nursing homes and clinics qualified doctors on a temporary or flexible basis. Whether you need to cover leave, fill a vacancy or manage a surge in patient load, we arrange a dependable RMO so that patient care continues without interruption, round the clock.',
    offers: [
      'Ward and casualty (emergency) duty coverage',
      'Short-term, long-term and urgent replacements',
      "Duty pattern tailored to your hospital's needs",
      'Morning, evening and night shift duties',
      'Credential-verified, experienced doctors',
      'Additional locum doctors arranged on request',
    ],
    idealFor:
      'Hospitals, nursing homes, maternity homes, polyclinics and day-care centres.',
  },
  {
    id: 'ambulance-doctor',
    number: '03',
    isNew: false,
    title: 'Ambulance Doctor Services',
    shortTitle: 'Ambulance Doctor',
    summary:
      'Trained emergency doctors on board for critical patient transfers and emergency response.',
    description:
      'Every minute matters in an emergency. We provide trained doctors who travel on board ambulances to deliver pre-hospital care, stabilise patients and ensure safe, monitored transfers between homes, hospitals and cities – giving patients the benefit of a doctor from the very first moment.',
    offers: [
      'On-board doctor for emergency and critical transfers',
      'Pre-hospital stabilisation and life-support protocols',
      'Hand-over coordination with the receiving hospital',
      'Inter-hospital and inter-city patient transfers',
      'Doctors for ambulance operators and fleet partners',
      'Availability for planned and urgent requirements',
    ],
    idealFor:
      'Ambulance service providers, hospitals, corporate emergency response teams and event medical cover.',
  },
  {
    id: 'ohc-services',
    number: '04',
    isNew: false,
    title: 'OHC Doctor & Allied Services',
    shortTitle: 'OHC Construction Sites',
    summary:
      'On-site Occupational Health Centre doctors and support staff for builders and construction sites.',
    description:
      'We set up and run Occupational Health Centre (OHC) support for builders, developers and construction sites. Our on-site doctors and allied staff look after worker health, handle first-aid and emergencies, and help your project maintain a safe, healthy and well-documented work environment. A dedicated OHC brochure is available on request.',
    offers: [
      'Full-time or part-time OHC doctors at site',
      'Emergency response for on-site injuries',
      'Health, hygiene and safety awareness sessions',
      'Nurses, paramedics and first-aid support staff',
      'Pre-employment and periodic worker check-ups',
      'Medical records and hospital referral tie-ups',
    ],
    idealFor:
      'Builders, developers, contractors, infrastructure and industrial project sites.',
  },
  {
    id: 'home-visit',
    number: '05',
    isNew: false,
    title: 'Home Visit Services',
    shortTitle: 'Home Visit Care',
    summary:
      "Doctor consultations and basic medical care delivered at the patient's home.",
    description:
      'Quality medical care at the comfort of home. Our doctors visit patients who find it difficult to travel, including senior citizens, bedridden and post-operative patients – offering examination, treatment and guidance in a familiar, safe and stress-free environment.',
    offers: [
      'General physician home consultations',
      'Post-operative and follow-up check-ups',
      'Prescription and health guidance',
      'Care for elderly and bedridden patients',
      'Nursing support: injections, IV and dressings',
      'Flexible appointment timings',
    ],
    idealFor:
      'Senior citizens, post-surgery and chronic-care patients, and families needing care at home.',
  },
];

export const HOSPITAL_DUTY_DEEP_DIVE = {
  roles: [
    {
      title: 'MBBS Doctors',
      desc: 'General clinical duties across hospital departments.',
    },
    {
      title: 'BAMS Doctors',
      desc: "Deployed within the scope appropriate to the role and the hospital's requirements.",
    },
    {
      title: 'Resident Medical Officers (RMOs)',
      desc: 'In-house resident cover for patient care and ward coordination.',
    },
    {
      title: 'Duty Medical Officers (DMOs)',
      desc: 'Shift-based duty medical officers for clinical supervision.',
    },
    {
      title: 'Ward Duty Doctors',
      desc: 'Dedicated doctors for ward rounds, monitoring and patient management.',
    },
    {
      title: 'Emergency Duty Doctors',
      desc: 'Doctors for emergency and casualty response.',
    },
    {
      title: 'ICU Duty Doctors',
      desc: 'Subject to appropriate qualifications and experience.',
    },
    {
      title: 'Other Specialist Doctors',
      desc: 'Arranged as per hospital requirements.',
    },
  ],
  coverage: [
    'General wards',
    'Emergency departments',
    'ICU and critical care units',
    'Casualty departments',
    'IPD patient management',
    'Night duties',
    'Day and rotational duties',
    "12-hour and 24-hour duty arrangements, depending on the hospital's requirements",
  ],
  responsibilities: [
    { step: '1', title: 'Patient Assessment', desc: 'Daily patient assessment and monitoring.' },
    { step: '2', title: 'Clinical Documentation', desc: 'Clinical documentation and case-sheet maintenance.' },
    { step: '3', title: 'Vital Parameters', desc: 'Monitoring of vital parameters.' },
    { step: '4', title: 'Specialist Coordination', desc: 'Coordination with consultants and specialists.' },
    { step: '5', title: 'Routine Clinical Care', desc: "Routine clinical responsibilities within the doctor's competence." },
    { step: '6', title: 'Emergency Response', desc: 'Emergency response and escalation.' },
    { step: '7', title: 'Shift Handover', desc: 'Proper patient handover between shifts.' },
    { step: '8', title: 'Team Coordination', desc: 'Coordination with nursing and hospital administration teams.' },
    { step: '9', title: 'Protocol Adherence', desc: 'Adherence to hospital protocols and clinical standards.' },
  ],
  benefits: [
    { title: 'Fewer Staffing Shortages', desc: 'Reduced doctor staffing shortages.' },
    { title: 'Reliable Duty Coverage', desc: 'Dependable cover across shifts.' },
    { title: 'Flexible Deployment', desc: 'Arrangements to suit your hospital.' },
    { title: 'Better Workforce Management', desc: 'Simpler planning of clinical manpower.' },
    { title: 'Operational Continuity', desc: 'Care continues without disruption.' },
    { title: 'Pool of Professionals', desc: 'Access to a pool of healthcare professionals.' },
  ],
};

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Requirement',
    subtitle: 'Understand',
    desc: 'We understand your duty type, hospital needs, departments, shifts, duty hours and location.',
  },
  {
    step: '02',
    title: 'Doctor Matching',
    subtitle: 'Screen & Verify',
    desc: 'Candidates are screened for suitability, and qualifications & experience are verified before shortlisting.',
  },
  {
    step: '03',
    title: 'Deployment',
    subtitle: 'Prompt Joining',
    desc: 'Suitable doctor deployment coordinated with you with prompt joining and confirmed duty details.',
  },
  {
    step: '04',
    title: 'Ongoing Support',
    subtitle: 'Continuous Backup',
    desc: 'Continuous coordination and replacement backup so clinical operations run smoothly.',
  },
];

export const STAFFING_SOLUTIONS = [
  {
    title: 'Medical Manpower Recruitment',
    desc: 'Identification and screening of qualified doctors and healthcare professionals against your specific requirement.',
    bullets: ['Role-based candidate screening', 'Qualification and experience checks'],
  },
  {
    title: 'Doctor Placement',
    desc: 'Placement of doctors on temporary, flexible or longer-term duties in hospitals, clinics and institutions.',
    bullets: ['Short-term and long-term cover', 'Urgent replacements'],
  },
  {
    title: 'Healthcare Workforce Management',
    desc: 'Continuous coordination to keep duty rosters filled and handle changes without disruption.',
    bullets: ['Duty coordination', 'Replacement backup'],
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Qualified Doctors',
    desc: 'Qualified, experienced and credential-verified medical professionals.',
  },
  {
    title: 'Quick Deployment',
    desc: 'Prompt staffing for planned requirements and urgent replacements.',
  },
  {
    title: 'Flexible Duty Patterns',
    desc: 'Morning, evening and night shifts as per your operational needs.',
  },
  {
    title: 'Founder-Led Quality',
    desc: 'Run by practising doctors who personally oversee quality.',
  },
  {
    title: 'Transparent Terms',
    desc: 'Clear commercials, discussed and agreed up-front with you.',
  },
  {
    title: 'Multi-City Presence',
    desc: 'Serving Pune, PCMC, Mumbai and Nashik with local support.',
  },
  {
    title: 'Professional Coordination',
    desc: 'Responsive, organised coordination between your team, our doctors and our founders.',
  },
  {
    title: 'Long-Term Partnerships',
    desc: 'We aim to be a lasting healthcare partner to every institution we serve.',
  },
];

export const SECTORS_SERVED = [
  {
    title: 'Hospitals',
    desc: 'Multi-department hospitals needing regular duty doctors.',
    category: 'Clinical',
  },
  {
    title: 'Nursing & Maternity Homes',
    desc: 'Nursing homes, maternity homes, polyclinics and day-care centres.',
    category: 'Clinical',
  },
  {
    title: 'Ambulance Operators',
    desc: 'Ambulance service providers and fleet partners.',
    category: 'Emergency',
  },
  {
    title: 'Builders & Developers',
    desc: 'Builders, developers and contractors.',
    category: 'Industrial & OHC',
  },
  {
    title: 'Construction & Infrastructure',
    desc: 'Infrastructure and industrial project sites.',
    category: 'Industrial & OHC',
  },
  {
    title: 'Corporate Organisations',
    desc: 'Corporate emergency response teams and HR departments.',
    category: 'Industrial & OHC',
  },
  {
    title: 'Event Medical Cover',
    desc: 'Events needing a doctor and emergency readiness.',
    category: 'Emergency',
  },
  {
    title: 'Industrial Establishments',
    desc: 'Factories, warehouses and workplaces needing OHC support.',
    category: 'Industrial & OHC',
  },
  {
    title: 'Families & Senior Citizens',
    desc: 'Home care for senior citizens and post-surgery patients.',
    category: 'Home Care',
  },
];
