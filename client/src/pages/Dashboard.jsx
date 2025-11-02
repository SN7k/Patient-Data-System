import React, { useState, useEffect } from 'react';
import {
  Users, Stethoscope, PlusCircle, LogOut,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext'; 
import DoctorPanel from '../components/DoctorPanel';
import VisitRecords from '../components/VisitRecords';
import FooterActions from '../components/FooterActions';

import {
  StyledButton,
  StyledModal,
  FormField,
  FormInput,
  FormTextarea
} from '../components/ui';

import { 
  patientAPI,
  prescriptionAPI
} from '../services/api';


export function Dashboard() {
  const navigate = useNavigate();
  const { isDarkMode, toggleDarkMode } = useTheme(); 
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [openPrescriptionDialog, setOpenPrescriptionDialog] = useState(false);
  const [openHistoryDialog, setOpenHistoryDialog] = useState(false);
  const [prescriptionForm, setPrescriptionForm] = useState({
    diagnosis: '', medicines: [{ name: '', dosage: '', frequency: '', duration: '' }], notes: '',
  });

  // API-based state management
  const [assignedPatients, setAssignedPatients] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [visitHistory, setVisitHistory] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
  const doctorId = currentUser.id || 1;

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');

      const [patientsResponse, prescriptionsResponse] = await Promise.all([
        patientAPI.getAll(),
        prescriptionAPI.getByDoctor(doctorId)
      ]);

      const patients = patientsResponse.data.patients || patientsResponse.data || [];
      const allPrescriptions = prescriptionsResponse.data.prescriptions || prescriptionsResponse.data || [];
      
      setAssignedPatients(patients);
      setPrescriptions(allPrescriptions);

      const history = {};
      allPrescriptions.forEach(prescription => {
        if (!history[prescription.patientId]) {
          history[prescription.patientId] = [];
        }
        history[prescription.patientId].push({
          date: prescription.date,
          diagnosis: prescription.diagnosis,
          medicines: prescription.medicines.map(m => `${m.name} ${m.dosage}`).join(', '),
          notes: prescription.notes,
          doctor: prescription.doctorName,
          vitals: { bp: 'N/A', pulse: 'N/A', temp: 'N/A' }
        });
      });
      setVisitHistory(history);

    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddPrescription = (patient) => {
    setSelectedPatient(patient);
    setPrescriptionForm({ diagnosis: '', medicines: [{ name: '', dosage: '', frequency: '', duration: '' }], notes: '' });
    setOpenPrescriptionDialog(true);
  };

  const handleViewHistory = (patient) => {
    setSelectedPatient(patient);
    setOpenHistoryDialog(true);
  };

  const handleAddMedicine = () => {
    setPrescriptionForm(prev => ({ ...prev, medicines: [...prev.medicines, { name: '', dosage: '', frequency: '', duration: '' }] }));
  };

  const handleMedicineChange = (index, field, value) => {
    const updatedMedicines = prescriptionForm.medicines.map((med, i) => i === index ? { ...med, [field]: value } : med);
    setPrescriptionForm({ ...prescriptionForm, medicines: updatedMedicines });
  };

  const handleRemoveMedicine = (index) => {
    const updatedMedicines = prescriptionForm.medicines.filter((_, i) => i !== index);
    setPrescriptionForm({ ...prescriptionForm, medicines: updatedMedicines });
  };

  const handleSavePrescription = async () => {
    try {
      const prescriptionData = {
        patientId: selectedPatient.id,
        patientName: selectedPatient.name,
        doctorId: doctorId,
        doctorName: currentUser.name || 'Dr. Unknown',
        date: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
        diagnosis: prescriptionForm.diagnosis,
        medicines: prescriptionForm.medicines,
        notes: prescriptionForm.notes,
        status: 'Completed'
      };

      const response = await prescriptionAPI.create(prescriptionData);
      const newPrescription = response.data.prescription || response.data;
      
      setPrescriptions(prev => [...prev, newPrescription]);
      
      setVisitHistory(prev => ({
        ...prev,
        [selectedPatient.id]: [
          ...(prev[selectedPatient.id] || []),
          {
            date: prescriptionData.date,
            diagnosis: prescriptionData.diagnosis,
            medicines: prescriptionData.medicines.map(m => m.name).join(', '),
            notes: prescriptionData.notes,
            doctor: prescriptionData.doctorName,
            vitals: { bp: 'N/A', pulse: 'N/A', temp: 'N/A' }
          }
        ]
      }));

      setOpenPrescriptionDialog(false);
      
      setPrescriptionForm({
        diagnosis: '',
        medicines: [{ name: '', dosage: '', frequency: '', duration: '' }],
        notes: ''
      });
      
    } catch (err) {
      console.error('Error saving prescription:', err);
      setError('Failed to save prescription. Please try again.');
    }
  };


  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <aside className="w-64 flex-shrink-0 bg-white dark:bg-gray-800 border-r dark:border-gray-700 flex flex-col">
        <div className="h-16 flex items-center justify-center px-4 border-b dark:border-gray-700">
          <Stethoscope className="text-green-600" size={28} />
          <h1 className="text-xl font-bold ml-2 text-gray-900 dark:text-white">Doctor Panel</h1>
        </div>
        <nav className="flex-grow px-4 py-4">
          <p className="flex items-center px-4 py-2 my-1 rounded-md text-sm font-medium bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300">
            <Users size={20} /><span className="ml-3">Assigned Patients</span>
          </p>
        </nav>
        <div className="p-4 border-t dark:border-gray-700 space-y-2">
            <StyledButton variant="secondary" className="w-full" onClick={() => navigate('/')}><LogOut size={16} /> Logout</StyledButton>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white dark:bg-gray-800 border-b dark:border-gray-700 flex items-center justify-between px-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Doctor Dashboard</h2>
          <FooterActions 
            onLogout={() => navigate('/')}
            onToggleDarkMode={toggleDarkMode}
            isDarkMode={isDarkMode}
            showNavigation={false}
          />
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900 p-6 space-y-6">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-lg">Loading dashboard...</div>
            </div>
          ) : error ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-red-500 text-center">
                <p>{error}</p>
                <StyledButton 
                  variant="primary" 
                  onClick={fetchDashboardData}
                  className="mt-4"
                >
                  Retry
                </StyledButton>
              </div>
            </div>
          ) : (
            <DoctorPanel 
              assignedPatients={assignedPatients}
              onAddPrescription={handleAddPrescription}
              onViewHistory={handleViewHistory}
              prescriptions={prescriptions}
            />
          )}
        </main>
      </div>

      {/* Add Prescription Modal */}
      <StyledModal 
        isOpen={openPrescriptionDialog} 
        onClose={() => setOpenPrescriptionDialog(false)} 
        title={`New Prescription for ${selectedPatient?.name}`}
        maxWidth="max-w-2xl"
      >
        <div className="p-6 overflow-y-auto space-y-4">
            <FormField label="Diagnosis"><FormTextarea rows="2" value={prescriptionForm.diagnosis} onChange={e => setPrescriptionForm({...prescriptionForm, diagnosis: e.target.value})} /></FormField>
            <h4 className="font-semibold pt-2">Medicines</h4>
            {prescriptionForm.medicines.map((med, index) => (
                <div key={index} className="grid grid-cols-1 sm:grid-cols-10 gap-2 items-center">
                    <div className="sm:col-span-3"><FormField label="Name"><FormInput value={med.name} onChange={e => handleMedicineChange(index, 'name', e.target.value)} /></FormField></div>
                    <div className="sm:col-span-2"><FormField label="Dosage"><FormInput value={med.dosage} onChange={e => handleMedicineChange(index, 'dosage', e.target.value)} /></FormField></div>
                    <div className="sm:col-span-2"><FormField label="Frequency"><FormInput value={med.frequency} onChange={e => handleMedicineChange(index, 'frequency', e.target.value)} /></FormField></div>
                    <div className="sm:col-span-2"><FormField label="Duration"><FormInput value={med.duration} onChange={e => handleMedicineChange(index, 'duration', e.target.value)} /></FormField></div>
                    <div className="sm:col-span-1 pt-5"><StyledButton variant="danger" onClick={() => handleRemoveMedicine(index)} disabled={prescriptionForm.medicines.length === 1}>X</StyledButton></div>
                </div>
            ))}
            <StyledButton variant="secondary" onClick={handleAddMedicine}><PlusCircle size={16}/> Add Medicine</StyledButton>
            <FormField label="Additional Notes"><FormTextarea rows="3" value={prescriptionForm.notes} onChange={e => setPrescriptionForm({...prescriptionForm, notes: e.target.value})} /></FormField>
        </div>
        <div className="p-6 bg-gray-50 dark:bg-gray-700/50 border-t dark:border-gray-700 flex justify-end gap-3">
            <StyledButton variant="secondary" onClick={() => setOpenPrescriptionDialog(false)}>Cancel</StyledButton>
            <StyledButton variant="primary" onClick={handleSavePrescription}>Save Prescription</StyledButton>
        </div>
      </StyledModal>

      {/* View History Modal */}
      <StyledModal 
        isOpen={openHistoryDialog} 
        onClose={() => setOpenHistoryDialog(false)} 
        title={`Visit History for ${selectedPatient?.name}`}
        maxWidth="max-w-2xl"
      >
        <div className="p-6 overflow-y-auto">
            <VisitRecords 
              reports={[]} 
              filterTerm=""
              visitHistory={visitHistory}
              showDetailedHistory={true}
              selectedPatient={selectedPatient}
            />
        </div>
        <div className="p-6 bg-gray-50 dark:bg-gray-700/50 border-t dark:border-gray-700 flex justify-end">
            <StyledButton variant="secondary" onClick={() => setOpenHistoryDialog(false)}>Close</StyledButton>
        </div>
      </StyledModal>
    </div>
  );
}

export default Dashboard;