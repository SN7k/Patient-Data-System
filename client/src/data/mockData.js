// Indian Mock data for Hospital Management System
export const Patients = [
  {
    id: 1,
    name: "Rajesh Kumar",
    age: 42,
    gender: "Male",
    phone: "9123456780",
    address: "12 B, Park Street, Kolkata, West Bengal",
    aadhar: "4567 1234 8912",
    status: "Active",
    department: "Cardiology",
    lastVisit: "2024-01-15",
    condition: "Hypertension",
    ration: "APLWB123456"
  },
  {
    id: 2,
    name: "Priya Sharma",
    age: 29,
    gender: "Female",
    phone: "9123456781",
    address: "Sector 15, Noida, Uttar Pradesh",
    aadhar: "5678 2345 9012",
    status: "Active",
    department: "Neurology",
    lastVisit: "2024-01-12",
    condition: "Diabetes",
    ration: "BPLUP789012"
  },
  {
    id: 3,
    name: "Sandeep Singh",
    age: 47,
    gender: "Male",
    phone: "9123456782",
    address: "Model Town, Ludhiana, Punjab",
    aadhar: "6789 3456 0123",
    status: "Recovered",
    department: "Pediatrics",
    lastVisit: "2024-01-08",
    condition: "Migraine",
    ration: "APLPB345678"
  },
  {
    id: 4,
    name: "Anjali Verma",
    age: 34,
    gender: "Female",
    phone: "9123456783",
    address: "Anna Nagar, Chennai, Tamil Nadu",
    aadhar: "7890 4567 1234",
    status: "Follow-up",
    department: "Dermatology",
    lastVisit: "2024-01-10",
    condition: "Skin Allergy",
    ration: "BPLTN456789"
  },
  {
    id: 5,
    name: "Arun Nair",
    age: 56,
    gender: "Male",
    phone: "9123456784",
    address: "MG Road, Kochi, Kerala",
    aadhar: "8901 5678 2345",
    status: "Active",
    department: "Orthopedics",
    lastVisit: "2024-01-14",
    condition: "Arthritis",
    ration: "APLKL567890"
  }
];

export const Doctors = [
  {
    id: 1,
    name: "Dr. Meena Iyer",
    specialization: "Cardiology",
    phone: "9123456790",
    email: "meena.iyer@apollohospital.in",
    status: "Active",
    experience: "18 years",
    qualification: "MBBS, MD, DM Cardiology"
  },
  {
    id: 2,
    name: "Dr. Rakesh Gupta",
    specialization: "Neurology",
    phone: "9123456791",
    email: "rakesh.gupta@fortishospital.in",
    status: "Active",
    experience: "14 years",
    qualification: "MBBS, MD, DM Neurology"
  },
  {
    id: 3,
    name: "Dr. Kavita Joshi",
    specialization: "Pediatrics",
    phone: "9123456792",
    email: "kavita.joshi@maxhealthcare.in",
    status: "Active",
    experience: "12 years",
    qualification: "MBBS, MD Pediatrics"
  },
  {
    id: 4,
    name: "Dr. Vivek Menon",
    specialization: "Dermatology",
    phone: "9123456793",
    email: "vivek.menon@kimshealth.in",
    status: "Active",
    experience: "9 years",
    qualification: "MBBS, MD Dermatology"
  },
  {
    id: 5,
    name: "Dr. Sunita Reddy",
    specialization: "Orthopedics",
    phone: "9123456794",
    email: "sunita.reddy@manipalhospital.in",
    status: "Active",
    experience: "20 years",
    qualification: "MBBS, MS Orthopedics"
  }
];

export const Medicines = [
  {
    id: 1,
    name: "Crocin 500",
    category: "Analgesic",
    stock: 600,
    price: 12,
    manufacturer: "GlaxoSmithKline India",
    expiryDate: "2025-12-31",
    batchNo: "GSK001"
  },
  {
    id: 2,
    name: "Amoxycillin 500",
    category: "Antibiotic",
    stock: 220,
    price: 28,
    manufacturer: "Cipla Ltd",
    expiryDate: "2025-08-15",
    batchNo: "CIP002"
  },
  {
    id: 3,
    name: "Brufen 400",
    category: "Anti-inflammatory",
    stock: 320,
    price: 18,
    manufacturer: "Abbott India",
    expiryDate: "2025-10-20",
    batchNo: "ABT003"
  },
  {
    id: 4,
    name: "Glycomet 500",
    category: "Antidiabetic",
    stock: 180,
    price: 32,
    manufacturer: "USV Pharma",
    expiryDate: "2025-06-30",
    batchNo: "USV004"
  },
  {
    id: 5,
    name: "Amlodac 5",
    category: "Antihypertensive",
    stock: 90,
    price: 38,
    manufacturer: "Zydus Cadila",
    expiryDate: "2025-09-15",
    batchNo: "ZC005"
  },
  {
    id: 6,
    name: "Omez 20",
    category: "Proton Pump Inhibitor",
    stock: 270,
    price: 22,
    manufacturer: "Dr. Reddy’s Laboratories",
    expiryDate: "2025-11-10",
    batchNo: "DRL006"
  }
];

export const Prescriptions = [
  {
    id: 1,
    patientId: 1,
    patientName: "Rajesh Kumar",
    doctorId: 1,
    doctorName: "Dr. Meena Iyer",
    date: "2024-01-15",
    diagnosis: "Hypertension",
    medicines: [
      { name: "Amlodac 5", dosage: "5mg", frequency: "Once daily", duration: "30 days" },
      { name: "Glycomet 500", dosage: "500mg", frequency: "Twice daily", duration: "30 days" }
    ],
    notes: "BP stable. Continue same medicines. Follow-up after 1 month.",
    status: "Completed"
  },
  {
    id: 2,
    patientId: 2,
    patientName: "Priya Sharma",
    doctorId: 2,
    doctorName: "Dr. Rakesh Gupta",
    date: "2024-01-12",
    diagnosis: "Type 2 Diabetes",
    medicines: [
      { name: "Glycomet 500", dosage: "500mg", frequency: "Twice daily", duration: "30 days" }
    ],
    notes: "Sugar level improved. Continue same treatment.",
    status: "Completed"
  },
  {
    id: 3,
    patientId: 3,
    patientName: "Sandeep Singh",
    doctorId: 3,
    doctorName: "Dr. Kavita Joshi",
    date: "2024-01-08",
    diagnosis: "Migraine",
    medicines: [
      { name: "Brufen 400", dosage: "400mg", frequency: "As needed", duration: "7 days" }
    ],
    notes: "Headache episodes reduced. Take medicine only when required.",
    status: "Completed"
  },
  {
    id: 4,
    patientId: 4,
    patientName: "Anjali Verma",
    doctorId: 4,
    doctorName: "Dr. Vivek Menon",
    date: "2024-01-10",
    diagnosis: "Skin Allergy",
    medicines: [
      { name: "Crocin 500", dosage: "500mg", frequency: "Three times daily", duration: "5 days" }
    ],
    notes: "Allergy subsiding. Complete course.",
    status: "Pending"
  }
];

export const Reports = [
  { id: 'REP001', patientName: 'Rajesh Kumar', doctorName: 'Dr. Meena Iyer', date: '2024-01-15', title: 'Annual Health Checkup', status: 'Completed' },
  { id: 'REP002', patientName: 'Priya Sharma', doctorName: 'Dr. Rakesh Gupta', date: '2024-01-12', title: 'Neurology Consultation', status: 'Pending' },
  { id: 'REP003', patientName: 'Anjali Verma', doctorName: 'Dr. Vivek Menon', date: '2024-01-10', title: 'Dermatology Report', status: 'Completed' },
  { id: 'REP004', patientName: 'Sandeep Singh', doctorName: 'Dr. Kavita Joshi', date: '2024-01-08', title: 'Blood Test Report', status: 'Pending' },
  { id: 'REP005', patientName: 'Arun Nair', doctorName: 'Dr. Sunita Reddy', date: '2024-01-14', title: 'Orthopedic Evaluation', status: 'Completed' },
];

export const VisitHistory = {
  1: [
    {
      date: "2024-01-15",
      diagnosis: "Hypertension",
      medicines: "Amlodac 5, Glycomet 500",
      notes: "BP stable. Continue same medicines.",
      doctor: "Dr. Meena Iyer",
      vitals: { bp: "130/80", pulse: "74", temp: "98.4°F" }
    },
    {
      date: "2023-12-15",
      diagnosis: "Hypertension - Initial",
      medicines: "Amlodac 5",
      notes: "New diagnosis. Advised diet and exercise.",
      doctor: "Dr. Meena Iyer",
      vitals: { bp: "150/95", pulse: "80", temp: "98.6°F" }
    }
  ],
  2: [
    {
      date: "2024-01-12",
      diagnosis: "Type 2 Diabetes",
      medicines: "Glycomet 500",
      notes: "Sugar improved. Continue medication.",
      doctor: "Dr. Rakesh Gupta",
      vitals: { bp: "122/76", pulse: "70", temp: "98.3°F", sugar: "145 mg/dl" }
    },
    {
      date: "2023-11-20",
      diagnosis: "Type 2 Diabetes - Initial",
      medicines: "Glycomet 500",
      notes: "Advised diet and exercise changes.",
      doctor: "Dr. Rakesh Gupta",
      vitals: { bp: "128/82", pulse: "72", temp: "98.5°F", sugar: "182 mg/dl" }
    }
  ],
  3: [
    {
      date: "2024-01-08",
      diagnosis: "Migraine",
      medicines: "Brufen 400",
      notes: "Episodes reduced. Take only when needed.",
      doctor: "Dr. Kavita Joshi",
      vitals: { bp: "116/72", pulse: "68", temp: "98.1°F" }
    }
  ],
  4: [
    {
      date: "2024-01-10",
      diagnosis: "Skin Allergy",
      medicines: "Crocin 500",
      notes: "Allergy improving. Complete course.",
      doctor: "Dr. Vivek Menon",
      vitals: { bp: "120/74", pulse: "72", temp: "98.2°F" }
    }
  ]
};

export const departments = [
  "General Medicine",
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Dermatology",
  "Orthopedics",
  "ENT",
  "Obstetrics and Gynaecology",
  "General Surgery",
  "Anesthesiology",
  "Pathology",
  "Biochemistry",
  "Dentistry",
  "Microbiology",
  "Pharmacology",
  "Physiology",
  "Psychiatry",
  "Radiology"
];

export const labTests = [
  "Blood Sugar",
  "CBC (Complete Blood Count)",
  "Liver Function Test",
  "Kidney Function Test",
  "Urine Routine",
  "ECG",
  "X-Ray Chest",
  "Lipid Profile",
  "Thyroid Function Test",
  "HbA1c"
];

export const otherTests = [
  "ECG Follow-up",
  "Specialist Consultation",
  "Nutrition Counseling",
  "Physiotherapy",
  "Health Checkup",
  "Vaccination",
  "Dressing",
  "Injection"
];

// Utility functions
export const getPatientById = (id) => Patients.find(patient => patient.id === parseInt(id));
export const getDoctorById = (id) => Doctors.find(doctor => doctor.id === parseInt(id));
export const getMedicineById = (id) => Medicines.find(medicine => medicine.id === parseInt(id));
export const getPrescriptionsByPatientId = (patientId) => Prescriptions.filter(prescription => prescription.patientId === parseInt(patientId));
export const getPrescriptionsByDoctorId = (doctorId) => Prescriptions.filter(prescription => prescription.doctorId === parseInt(doctorId));
