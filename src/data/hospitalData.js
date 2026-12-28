export const HOSPITAL_INFO = {
  name: 'Aarogya Care',
  fullName: 'Aarogya Care Multi-Specialty Hospital',
  tagline: 'Advanced Medicine. Compassionate Care.',
  emergencyNumber: '1066',
  appointmentDesk: '+91 80 4568 9000',
  email: 'care@aarogyacare.in',
  address: '42, Outer Ring Road, Bellandur, Bengaluru, Karnataka 560103',
  hours: {
    emergency: '24 Hours / 7 Days',
    opd: 'Mon – Sat: 8:00 AM – 8:00 PM',
    sunday: 'Sun: 9:00 AM – 2:00 PM (Select OPDs)',
  },
};

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=85';

export const ACHIEVEMENT_STATS = [
  {
    id: 'surgeries',
    value: 50000,
    suffix: '+',
    decimals: 0,
    label: 'Successful Surgeries',
    sublabel: 'Complex & Minimally Invasive',
  },
  {
    id: 'doctors',
    value: 250,
    suffix: '+',
    decimals: 0,
    label: 'Specialist Doctors',
    sublabel: 'Internationally Trained',
  },
  {
    id: 'recovery',
    value: 98.4,
    suffix: '%',
    decimals: 1,
    label: 'Patient Recovery & Satisfaction',
    sublabel: 'Verified Clinical Outcomes',
  },
  {
    id: 'years',
    value: 25,
    suffix: '+',
    decimals: 0,
    label: 'Years of Medical Excellence',
    sublabel: 'Serving Bengaluru Since 2001',
  },
  {
    id: 'centers',
    value: 15,
    suffix: '+',
    decimals: 0,
    label: 'Centers of Excellence',
    sublabel: 'Integrated Super-Specialties',
  },
];

export const ACCREDITATIONS = [
  {
    title: 'NABH Accredited',
    subtitle: 'National Accreditation Board for Hospitals',
    badge: 'GOLD',
  },
  {
    title: 'JCI Certified',
    subtitle: 'Joint Commission International Quality',
    badge: 'GLOBAL',
  },
  {
    title: 'Best Multi-Specialty Hospital 2026',
    subtitle: 'South India Healthcare Excellence Awards',
    badge: 'AWARD',
  },
  {
    title: 'NABL Accredited Labs',
    subtitle: 'ISO 15189 Precision Diagnostics',
    badge: 'LABS',
  },
];

export const SPECIALTIES = [
  {
    id: 'cardiology',
    name: 'Cardiology',
    fullTitle: 'Heart & Vascular Institute',
    icon: 'HeartPulse',
    shortDesc:
      '24/7 primary angioplasty, complex bypass surgery, electrophysiology, and preventive cardiac care.',
    overview:
      'Our Heart & Vascular Institute combines bi-plane hybrid cath labs with senior interventional cardiologists and cardiothoracic surgeons delivering rapid door-to-balloon times under 30 minutes.',
    leadDoctorId: 'doc-1',
    leadDoctorName: 'Dr. Arvind Subramanian',
    statHighlight: '14,200+ Cardiac Interventions',
    image:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80',
    procedures: [
      'Complex Coronary Angioplasty & Stenting',
      'Beating-Heart CABG Bypass Surgery',
      'TAVR / Transcatheter Valve Replacement',
      '3D Mapping & Pacemaker Implantation',
      'Pediatric & Structural Heart Repair',
    ],
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics',
    fullTitle: 'Bone, Joint & Spine Care',
    icon: 'Bone',
    shortDesc:
      'Robotic knee and hip replacements, sports injury arthroscopy, and minimally invasive spine surgery.',
    overview:
      'Equipped with sub-millimeter robotic alignment systems and dedicated sports rehabilitation suites, our orthopedic center helps patients walk within 24 hours of joint replacement.',
    leadDoctorId: 'doc-2',
    leadDoctorName: 'Dr. Vikramaditya Rao',
    statHighlight: '9,800+ Joint Replacements',
    image:
      'https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=1000&q=80',
    procedures: [
      'Robotic-Assisted Total Knee Replacement',
      'Minimally Invasive Hip Arthroplasty',
      'ACL / PCL Sports Ligament Reconstruction',
      'Micro-Endoscopic Spine Decompression',
      'Complex Trauma & Limb Salvage',
    ],
  },
  {
    id: 'neurology',
    name: 'Neurology',
    fullTitle: 'Brain, Spine & Stroke Center',
    icon: 'Brain',
    shortDesc:
      'Comprehensive stroke unit, neuro-navigation brain surgery, epilepsy clinic, and movement disorder care.',
    overview:
      'Aarogya Care operates a dedicated 24/7 Code Stroke rapid-response team backed by 3 Tesla MRI, intra-operative neuromonitoring, and specialized Neuro-ICU care.',
    leadDoctorId: 'doc-3',
    leadDoctorName: 'Dr. Meenakshi Sundaram',
    statHighlight: '24/7 Rapid Stroke Unit',
    image:
      'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=1000&q=80',
    procedures: [
      'Mechanical Thrombectomy for Acute Stroke',
      'Awake Craniotomy & Tumor Resection',
      'Deep Brain Stimulation (DBS) for Parkinson’s',
      'Comprehensive Epilepsy Monitoring',
      'Skull Base & Vascular Neurosurgery',
    ],
  },
  {
    id: 'oncology',
    name: 'Oncology',
    fullTitle: 'Comprehensive Cancer Care',
    icon: 'Ribbon',
    shortDesc:
      'Precision medical oncology, immunotherapy, organ-preserving surgical oncology, and targeted radiation.',
    overview:
      'Every cancer case is reviewed by a multidisciplinary Tumor Board integrating molecular diagnostics, precision chemotherapy, and compassionate palliative support.',
    leadDoctorId: 'doc-4',
    leadDoctorName: 'Dr. Ananya Deshmukh',
    statHighlight: 'Multidisciplinary Tumor Board',
    image:
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1000&q=80',
    procedures: [
      'Targeted Immunotherapy & Precision Medicine',
      'Organ-Preserving Robotic Onco-Surgery',
      'TrueBeam Stereotactic Radiotherapy',
      'Bone Marrow & Stem Cell Transplantation',
      'Genetic Screening & Early Detection',
    ],
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    fullTitle: 'Women, Child & Neonatal Care',
    icon: 'Baby',
    shortDesc:
      'Level-III NICU, pediatric super-specialties, developmental care, and gentle child-friendly wards.',
    overview:
      'Designed to put children and parents at ease, our pediatric wing offers round-the-clock neonatologists, pediatric intensivists, and immunization clinics.',
    leadDoctorId: 'doc-5',
    leadDoctorName: 'Dr. Kavitha Nair',
    statHighlight: 'Level-III NICU & PICU',
    image:
      'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1000&q=80',
    procedures: [
      'Level-III Neonatal Intensive Care (NICU)',
      'Pediatric Pulmonology & Allergy Care',
      'Childhood Vaccination & Growth Clinics',
      'Pediatric Minimally Invasive Surgery',
      'Adolescent & Developmental Wellness',
    ],
  },
  {
    id: 'robotic-surgery',
    name: 'Robotic Surgery',
    fullTitle: 'Da Vinci Xi Robotic Institute',
    icon: 'Cpu',
    shortDesc:
      'Next-generation robotic-assisted procedures across urology, GI, gynecology, and thoracic surgery.',
    overview:
      'With 10x magnified 3D HD vision and wristed robotic instruments, our surgeons perform complex operations through keyhole incisions—resulting in minimal pain and faster discharge.',
    leadDoctorId: 'doc-6',
    leadDoctorName: 'Dr. Rohan Kulkarni',
    statHighlight: '3,500+ Robotic Procedures',
    image:
      'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1000&q=80',
    procedures: [
      'Robotic Radical Prostatectomy & Nephrectomy',
      'Robotic Colorectal & Bariatric Surgery',
      'Robotic Hysterectomy & Myomectomy',
      'Robotic Hernia & Gallbladder Repair',
      'Robotic Thoracic & Lung Resection',
    ],
  },
];

export const DOCTORS = [
  {
    id: 'doc-1',
    name: 'Dr. Arvind Subramanian',
    specialtyId: 'cardiology',
    specialty: 'Cardiology',
    role: 'Chief Interventional Cardiologist',
    qualifications: 'MBBS, MD (Med), DM (Cardiology), FACC',
    experience: 22,
    languages: ['English', 'Tamil', 'Kannada', 'Hindi'],
    rating: 4.9,
    reviews: 418,
    fee: 1200,
    nextAvailable: 'Today, 11:00 AM',
    image:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80',
    highlights: 'Ex-Senior Fellow, Cleveland Clinic • 6,000+ Angioplasties',
  },
  {
    id: 'doc-2',
    name: 'Dr. Vikramaditya Rao',
    specialtyId: 'orthopedics',
    specialty: 'Orthopedics',
    role: 'Director – Joint Replacement & Sports Medicine',
    qualifications: 'MBBS, MS (Ortho), MCh (UK), Fellowship in Robotic Arthroplasty',
    experience: 19,
    languages: ['English', 'Kannada', 'Telugu', 'Hindi'],
    rating: 4.9,
    reviews: 352,
    fee: 1000,
    nextAvailable: 'Today, 02:30 PM',
    image:
      'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
    highlights: 'Pioneer in Robotic Knee Surgery • 4,500+ Joint Replacements',
  },
  {
    id: 'doc-3',
    name: 'Dr. Meenakshi Sundaram',
    specialtyId: 'neurology',
    specialty: 'Neurology',
    role: 'Senior Consultant – Neurology & Stroke Care',
    qualifications: 'MBBS, MD, DM (Neurology), Fellowship in Stroke (Canada)',
    experience: 16,
    languages: ['English', 'Tamil', 'Kannada', 'Malayalam'],
    rating: 4.8,
    reviews: 289,
    fee: 1100,
    nextAvailable: 'Today, 04:00 PM',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    highlights: 'Stroke Rapid-Response Lead • Movement Disorders Specialist',
  },
  {
    id: 'doc-4',
    name: 'Dr. Ananya Deshmukh',
    specialtyId: 'oncology',
    specialty: 'Oncology',
    role: 'Head of Medical Oncology & Immunotherapy',
    qualifications: 'MBBS, MD (Med), DM (Medical Oncology), ESMO Certified',
    experience: 15,
    languages: ['English', 'Hindi', 'Marathi', 'Kannada'],
    rating: 5.0,
    reviews: 314,
    fee: 1200,
    nextAvailable: 'Tomorrow, 09:30 AM',
    image:
      'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80',
    highlights: 'Precision Oncology & Breast Cancer Specialist',
  },
  {
    id: 'doc-5',
    name: 'Dr. Kavitha Nair',
    specialtyId: 'pediatrics',
    specialty: 'Pediatrics',
    role: 'Senior Consultant – Pediatrics & Neonatology',
    qualifications: 'MBBS, MD (Pediatrics), Fellowship in Neonatology (RCPCH)',
    experience: 14,
    languages: ['English', 'Malayalam', 'Kannada', 'Hindi'],
    rating: 4.9,
    reviews: 476,
    fee: 800,
    nextAvailable: 'Today, 11:00 AM',
    image:
      'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=600&q=80',
    highlights: 'Level-III NICU Director • Newborn & Child Wellness Expert',
  },
  {
    id: 'doc-6',
    name: 'Dr. Rohan Kulkarni',
    specialtyId: 'robotic-surgery',
    specialty: 'Robotic Surgery',
    role: 'Lead Surgeon – Robotic GI & Urology',
    qualifications: 'MBBS, MS (Gen Surgery), MCh, Da Vinci Certified Console Surgeon',
    experience: 17,
    languages: ['English', 'Kannada', 'Hindi', 'Marathi'],
    rating: 4.9,
    reviews: 264,
    fee: 1100,
    nextAvailable: 'Today, 05:00 PM',
    image:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
    highlights: '1,800+ Robotic Keyhole Surgeries • Rapid Recovery Protocols',
  },
  {
    id: 'doc-7',
    name: 'Dr. Priya Venkataraman',
    specialtyId: 'cardiology',
    specialty: 'Cardiology',
    role: 'Consultant – Electrophysiology & Heart Failure',
    qualifications: 'MBBS, MD, DM (Cardiology), Fellowship in Electrophysiology',
    experience: 12,
    languages: ['English', 'Tamil', 'Hindi', 'Kannada'],
    rating: 4.8,
    reviews: 198,
    fee: 1000,
    nextAvailable: 'Tomorrow, 11:00 AM',
    image:
      'https://images.unsplash.com/photo-1623854767648-e7bb8009f0db?auto=format&fit=crop&w=600&q=80',
    highlights: 'Arrhythmia & Preventive Women’s Heart Care',
  },
  {
    id: 'doc-8',
    name: 'Dr. Siddharth Menon',
    specialtyId: 'neurology',
    specialty: 'Neurology',
    role: 'Senior Consultant – Brain & Spine Neurosurgery',
    qualifications: 'MBBS, MS, MCh (Neurosurgery), WFNS Fellow',
    experience: 18,
    languages: ['English', 'Malayalam', 'Kannada', 'Hindi'],
    rating: 4.9,
    reviews: 241,
    fee: 1200,
    nextAvailable: 'Today, 05:00 PM',
    image:
      'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=600&q=80',
    imagePosition: 'object-center',
    highlights: 'Minimally Invasive Skull Base & Spine Specialist',
  },
];

export const TECHNOLOGIES = [
  {
    id: 'davinci',
    title: 'Da Vinci Xi Robotic Surgery',
    tag: 'Surgical Precision',
    description:
      'Fourth-generation surgical robotics providing 10x 3D HD visualization and tremor-free micro-movements for smaller incisions, minimal blood loss, and 50% faster recovery.',
    metrics: ['Sub-mm Accuracy', 'Minimal Scarring', 'Faster Discharge'],
    image:
      'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'mri-3t',
    title: '3 Tesla Wide-Bore Silent MRI',
    tag: 'Ultra-HD Diagnostics',
    description:
      'Ultra-high-field 3T MRI scanner with ambient lighting and quiet-scan acoustics, delivering crystal-clear neuro, cardiac, and musculoskeletal imaging without claustrophobia.',
    metrics: ['2x Faster Scans', 'Whisper-Quiet Bore', 'AI Image Clarity'],
    image:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cath-lab',
    title: 'Bi-Plane Hybrid Cath Labs',
    tag: 'Cardiac & Neuro',
    description:
      'Dual-plane digital catheterization suites combining real-time 3D vascular imaging with sterile operating room capabilities for life-saving cardiac and stroke interventions.',
    metrics: ['Low Radiation Dose', '3D Stent Boost', '24/7 Ready'],
    image:
      'https://images.unsplash.com/photo-1579684453423-f84349ef60b0?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'trauma',
    title: '24/7 Level-1 Trauma & Critical Care',
    tag: 'Emergency Response',
    description:
      'Dedicated triage bays, GPS-tracked ACLS ambulances, point-of-care CT/ultrasound, and 120 smart ICU beds monitored round-the-clock by board-certified intensivists.',
    metrics: ['< 5 Min Triage', '120 Smart ICU Beds', 'ACLS Fleet'],
    image:
      'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=80',
  },
];

export const TESTIMONIALS = [
  {
    id: 'test-1',
    patientName: 'Rajeshwari Krishnamurthy',
    age: 64,
    city: 'Indiranagar, Bengaluru',
    treatment: 'Robotic Total Knee Replacement',
    doctor: 'Dr. Vikramaditya Rao',
    rating: 5,
    date: 'February 2026',
    quote:
      'After five years of unbearable knee pain, I walked with support the very next morning after my robotic surgery. The nurses, physiotherapists, and Dr. Rao treated me like family.',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'test-2',
    patientName: 'Suresh Babu Gowda',
    age: 57,
    city: 'Whitefield, Bengaluru',
    treatment: 'Emergency Primary Angioplasty',
    doctor: 'Dr. Arvind Subramanian',
    rating: 5,
    date: 'January 2026',
    quote:
      'When I suffered severe chest pain at 2 AM, calling 1066 brought an ambulance within 12 minutes. I was in the Cath Lab immediately. Aarogya Care gave me a second life.',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'test-3',
    patientName: 'Nandini & Karthik Shetty',
    age: 31,
    city: 'HSR Layout, Bengaluru',
    treatment: 'Level-III NICU Care',
    doctor: 'Dr. Kavitha Nair',
    rating: 5,
    date: 'December 2025',
    quote:
      'Our premature baby spent three weeks in the NICU. Dr. Kavitha and her team kept us informed every hour with warmth and transparency. Today our daughter is thriving and healthy.',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'test-4',
    patientName: 'Mohammed Farooq Ahmed',
    age: 49,
    city: 'Koramangala, Bengaluru',
    treatment: 'Minimally Invasive Spine Surgery',
    doctor: 'Dr. Siddharth Menon',
    rating: 5,
    date: 'November 2025',
    quote:
      'I was terrified of spine surgery, but Dr. Menon explained every MRI slice patiently. The endoscopic procedure had barely a 1 cm incision and I was back at work in three weeks.',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
];

export const TIME_SLOTS = [
  { label: '09:30 AM', period: 'Morning' },
  { label: '11:00 AM', period: 'Morning' },
  { label: '12:15 PM', period: 'Morning' },
  { label: '02:30 PM', period: 'Afternoon' },
  { label: '04:00 PM', period: 'Afternoon' },
  { label: '05:00 PM', period: 'Evening' },
  { label: '06:30 PM', period: 'Evening' },
];

export const HEALTH_PACKAGES = [
  {
    id: 'pkg-basic',
    name: 'Aarogya Essential Wellness',
    price: '₹2,499',
    originalPrice: '₹3,800',
    testsCount: '58 Parameters',
    badge: 'Popular',
    includes: [
      'Complete Blood Count & ESR',
      'Lipid Profile & Fasting Glucose',
      'Liver & Kidney Function Tests',
      'Thyroid Profile (T3, T4, TSH)',
      'Physician Consultation Included',
    ],
  },
  {
    id: 'pkg-cardiac',
    name: 'Comprehensive Heart Shield',
    price: '₹4,999',
    originalPrice: '₹7,500',
    testsCount: '74 Parameters',
    badge: 'Recommended',
    includes: [
      'ECG, 2D Echo & Treadmill Test (TMT)',
      'Hs-CRP & Homocysteine Markers',
      'Complete Lipid & HbA1c Panel',
      'Chest X-Ray & Renal Profile',
      'Senior Cardiologist Review',
    ],
  },
  {
    id: 'pkg-exec',
    name: 'Executive Full-Body Master Check',
    price: '₹7,999',
    originalPrice: '₹11,500',
    testsCount: '96 Parameters',
    badge: 'All-Inclusive',
    includes: [
      'Whole Abdomen Ultrasound & ECG',
      'Vitamin D, B12 & Iron Studies',
      'Cancer Screening Markers',
      'Pulmonary Function & Eye Check',
      'Personalized Diet & Specialist Consult',
    ],
  },
];

export const LAB_TESTS = [
  { id: 'lab-1', name: 'Complete Blood Count (CBC)', price: '₹350', tat: 'Same Day (4 hrs)', homeCollection: true },
  { id: 'lab-2', name: 'HbA1c (Glycated Hemoglobin)', price: '₹550', tat: 'Same Day (6 hrs)', homeCollection: true },
  { id: 'lab-3', name: 'Lipid Profile (Cholesterol Panel)', price: '₹690', tat: 'Same Day (6 hrs)', homeCollection: true },
  { id: 'lab-4', name: 'Thyroid Profile Total (T3, T4, TSH)', price: '₹600', tat: 'Same Day (6 hrs)', homeCollection: true },
  { id: 'lab-5', name: 'Vitamin D (25-OH) & Vitamin B12', price: '₹1,450', tat: 'Within 12 hrs', homeCollection: true },
  { id: 'lab-6', name: '3T MRI Brain / Spine (In-Hospital)', price: '₹7,500', tat: 'Report in 4 hrs', homeCollection: false },
];
