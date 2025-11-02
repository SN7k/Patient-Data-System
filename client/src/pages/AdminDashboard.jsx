import React, { useState, useMemo, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import {
  Users, Stethoscope, Pill, FileText, Search, PlusCircle, LogOut, Sun, Moon, Hospital, UserCog
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

import { patientAPI, doctorAPI, medicineAPI } from '../services/api';

import DiagnosisSection from '../components/DiagnosisSection';
import PatientSection from '../components/PatientSection';
import MedicationSection from '../components/MedicationSection';
import VisitRecords from '../components/VisitRecords';
import UserSection from '../components/UserSection';
import FooterActions from '../components/FooterActions';

import {
  StyledCard,
  StyledButton,
  StyledInput,
  StyledModal,
  DataTable,
  StatsGrid,
  FormField,
  FormInput,
  FormSelect
} from '../components/ui';

const DashboardSection = ({ stats, medicines = [], patients = [] }) => {

  const medicineStockData = useMemo(() => {
    if (!medicines || !Array.isArray(medicines)) return [];
    return medicines.map(med => ({
      name: med?.name || 'Unknown',
      stock: med?.stock || 0
    }));
  }, [medicines]);

  return (
    <div className="space-y-6">
      <StatsGrid stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DiagnosisSection patients={patients} />
        <StyledCard>
          <h3 className="font-semibold text-lg mb-4 text-gray-800 dark:text-gray-200">Medicine Stock Levels</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={medicineStockData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(200, 200, 200, 0.2)" />
              <XAxis dataKey="name" tick={{ fill: '#a0a0a0', fontSize: 12 }} />
              <YAxis tick={{ fill: '#a0a0a0', fontSize: 12 }} />
              <Tooltip contentStyle={{ backgroundColor: '#333', border: 'none' }} labelStyle={{ color: '#fff' }} />
              <Legend /><Bar dataKey="stock" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </StyledCard>
      </div>
    </div>
  );
};

const DoctorSection = ({ doctors, filterTerm, handleOpenModal, handleDelete }) => {
  const columns = [
    { Header: 'Name', accessor: 'name' },
    { Header: 'Specialization', accessor: 'specialization' },
    { Header: 'Contact', accessor: 'contact' },
    { Header: 'Created At', accessor: 'createdAt', Cell: ({ value }) => new Date(value).toLocaleDateString() },
  ];
  return <DataTable
    columns={columns}
    data={doctors}
    onEdit={(item) => handleOpenModal('doctor', item)}
    onDelete={(id) => handleDelete(id, 'doctor')}
    filterTerm={filterTerm}
  />;
};

export function AdminDashboard() {
  const navigate = useNavigate();
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [reports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filterTerm, setFilterTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('');
  const [currentItem, setCurrentItem] = useState(null);
  const [formData, setFormData] = useState({});

  // Fetch data from backend
  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [patientsRes, doctorsRes, medicinesRes] = await Promise.all([
        patientAPI.getAll(),
        doctorAPI.getAll(),
        medicineAPI.getAll()
      ]);
      
      // Handle different response structures
      setPatients(patientsRes.data.patients || patientsRes.data || []);
      setDoctors(Array.isArray(doctorsRes.data) ? doctorsRes.data : doctorsRes.data.doctors || []);
      setMedicines(Array.isArray(medicinesRes.data) ? medicinesRes.data : medicinesRes.data.medicines || []);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to fetch data from server');
    } finally {
      setLoading(false);
    }
  };  const handleOpenModal = (type, item = null) => {
    setModalType(type);
    setCurrentItem(item);
    setFormData(item || {});
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentItem(null);
    setFormData({});
  };

  const handleSave = async () => {
    const isEdit = currentItem !== null;
    setLoading(true);

    try {
      switch (modalType) {
        case 'patient':
          if (isEdit) {
            await patientAPI.update(currentItem._id, formData);
            setPatients(patients.map(p => p._id === currentItem._id ? { ...formData, _id: currentItem._id } : p));
          } else {
            const response = await patientAPI.create(formData);
            setPatients([...patients, response.data.patient]);
          }
          break;
        case 'doctor':
          if (isEdit) {
            await doctorAPI.update(currentItem._id, formData);
            setDoctors(doctors.map(d => d._id === currentItem._id ? { ...formData, _id: currentItem._id } : d));
          } else {
            const response = await doctorAPI.create(formData);
            setDoctors([...doctors, response.data.doctor]);
          }
          break;
        case 'medicine':
          if (isEdit) {
            await medicineAPI.update(currentItem._id, formData);
            setMedicines(medicines.map(m => m._id === currentItem._id ? { ...formData, _id: currentItem._id } : m));
          } else {
            const response = await medicineAPI.create(formData);
            setMedicines([...medicines, response.data.medicine]);
          }
          break;
        default: break;
      }
      handleCloseModal();
    } catch (err) {
      console.error('Error saving:', err);
      setError(err.response?.data?.error || 'Failed to save data');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, type) => {
    setLoading(true);
    try {
      switch (type) {
        case 'patient':
          await patientAPI.delete(id);
          setPatients(patients.filter(p => p._id !== id));
          break;
        case 'doctor':
          await doctorAPI.delete(id);
          setDoctors(doctors.filter(d => d._id !== id));
          break;
        case 'medicine':
          await medicineAPI.delete(id);
          setMedicines(medicines.filter(m => m._id !== id));
          break;
        default: break;
      }
    } catch (err) {
      console.error('Error deleting:', err);
      setError(err.response?.data?.error || 'Failed to delete item');
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const TABS = [
    { id: 'dashboard', label: 'Dashboard', icon: <Hospital size={20} /> },
    { id: 'patients', label: 'Patients', icon: <Users size={20} /> },
    { id: 'doctors', label: 'Doctors', icon: <Stethoscope size={20} /> },
    { id: 'medicines', label: 'Medicines', icon: <Pill size={20} /> },
    { id: 'users', label: 'Users', icon: <UserCog size={20} /> },
    { id: 'reports', label: 'Reports', icon: <FileText size={20} /> },
  ];

  const renderActiveSection = () => {
    if (loading) {
      return <div className="flex justify-center items-center h-64">
        <div className="text-lg">Loading...</div>
      </div>;
    }

    if (error) {
      return <div className="flex justify-center items-center h-64">
        <div className="text-red-500">Error: {error}</div>
      </div>;
    }

    switch (activeSection) {
      case 'dashboard': return <DashboardSection
        stats={{
          patients: patients.length,
          doctors: doctors.length,
          medicines: medicines.length,
          reports: reports.length
        }}
        medicines={medicines}
        patients={patients}
      />;
      case 'patients': return <PatientSection patients={patients} setPatients={setPatients} filterTerm={filterTerm} handleOpenModal={handleOpenModal} handleDelete={handleDelete} />;
      case 'doctors': return <DoctorSection doctors={doctors} filterTerm={filterTerm} handleOpenModal={handleOpenModal} handleDelete={handleDelete} />;
      case 'medicines': return <MedicationSection medicines={medicines} setMedicines={setMedicines} filterTerm={filterTerm} handleOpenModal={handleOpenModal} handleDelete={handleDelete} showChart={false} />;
      case 'users': return <UserSection filterTerm={filterTerm} handleOpenModal={handleOpenModal} />;
      case 'reports': return <VisitRecords reports={reports} filterTerm={filterTerm} />;
      default: return null;
    }
  };

  const renderModalContent = () => {
    switch (modalType) {
      case 'patient':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Name"><FormInput name="name" value={formData.name || ''} onChange={handleFormChange} required /></FormField>
            <FormField label="Age"><FormInput name="age" type="number" value={formData.age || ''} onChange={handleFormChange} required /></FormField>
            <FormField label="Gender">
              <FormSelect name="gender" value={formData.gender || ''} onChange={handleFormChange} required>
                <option value="">Select Gender</option><option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option>
              </FormSelect>
            </FormField>
            <FormField label="Contact"><FormInput name="contact" value={formData.contact || ''} onChange={handleFormChange} placeholder="10-digit phone number" required /></FormField>
            <FormField label="Address" className="md:col-span-2"><FormInput name="address" value={formData.address || ''} onChange={handleFormChange} /></FormField>
            {!currentItem && <FormField label="Barcode"><FormInput name="barcode" value={formData.barcode || ''} onChange={handleFormChange} placeholder="Unique barcode" required /></FormField>}
          </div>
        );
      case 'doctor':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Name"><FormInput name="name" value={formData.name || ''} onChange={handleFormChange} required /></FormField>
            <FormField label="Specialization"><FormInput name="specialization" value={formData.specialization || ''} onChange={handleFormChange} required /></FormField>
            <FormField label="Contact"><FormInput name="contact" value={formData.contact || ''} onChange={handleFormChange} placeholder="10-digit phone number" required /></FormField>
          </div>
        );
      case 'medicine':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Name"><FormInput name="name" value={formData.name || ''} onChange={handleFormChange} required /></FormField>
            <FormField label="Brand"><FormInput name="brand" value={formData.brand || ''} onChange={handleFormChange} required /></FormField>
            <FormField label="Stock"><FormInput name="stock" type="number" value={formData.stock || ''} onChange={handleFormChange} required /></FormField>
            <FormField label="Price (₹)"><FormInput name="price" type="number" step="0.01" value={formData.price || ''} onChange={handleFormChange} required /></FormField>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <aside className="w-64 flex-shrink-0 bg-white dark:bg-gray-800 border-r dark:border-gray-700 flex flex-col">
        <div className="h-16 flex items-center justify-center px-4 border-b dark:border-gray-700">
          <Hospital className="text-blue-600" size={28} />
          <h1 className="text-xl font-bold ml-2 text-gray-900 dark:text-white">Manmed Dynamics.</h1>
        </div>
        <nav className="flex-grow px-4 py-4">
          <ul>
            {TABS.map((tab) => (
              <li key={tab.id}>
                <button
                  onClick={() => setActiveSection(tab.id)}
                  className={`w-full flex items-center px-4 py-2 my-1 rounded-md text-sm font-medium transition-colors duration-200 ${activeSection === tab.id ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                >
                  {tab.icon}
                  <span className="ml-3">{tab.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="p-4 border-t dark:border-gray-700">
          <StyledButton variant="secondary" className="w-full" onClick={() => navigate('/')}>
            <LogOut size={16} /> Logout
          </StyledButton>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white dark:bg-gray-800 border-b dark:border-gray-700 flex items-center justify-between px-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">{TABS.find(t => t.id === activeSection)?.label}</h2>
          <div className="flex items-center gap-4">
            {activeSection !== 'dashboard' && (
              <StyledInput
                value={filterTerm}
                onChange={(e) => setFilterTerm(e.target.value)}
                placeholder={`Search in ${TABS.find(t => t.id === activeSection)?.label}...`}
                icon={<Search size={20} className="text-gray-400" />}
                className="w-64"
              />
            )}
            {activeSection !== 'dashboard' && activeSection !== 'reports' && activeSection !== 'users' && (
              <StyledButton onClick={() => handleOpenModal(activeSection.slice(0, -1))}>
                <PlusCircle size={16} /> Add New
              </StyledButton>
            )}
            <StyledButton variant="ghost" onClick={toggleDarkMode}>
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </StyledButton>
            <FooterActions
              onNavigateToPanel={() => navigate('/dashboard')}
              onNavigateToCounter={() => navigate('/opd-counter')}
              onLogout={() => navigate('/')}
              showThemeToggle={false}
            />
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900 p-6">
          {error && (
            <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
              <button
                onClick={() => setError('')}
                className="float-right text-red-900 hover:text-red-700"
              >
                ×
              </button>
            </div>
          )}
          {activeSection === 'dashboard' ? renderActiveSection() : (<StyledCard className="w-full">{renderActiveSection()}</StyledCard>)}
        </main>
      </div>

      <StyledModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={`${currentItem ? 'Edit' : 'Add'} ${modalType.charAt(0).toUpperCase() + modalType.slice(1)}`}
        maxWidth="max-w-2xl"
      >
        <div className="p-6">{renderModalContent()}</div>
        <div className="p-6 bg-gray-50 dark:bg-gray-700/50 border-t dark:border-gray-700 flex justify-end gap-3">
          <StyledButton variant="secondary" onClick={handleCloseModal} disabled={loading}>Cancel</StyledButton>
          <StyledButton variant="primary" onClick={handleSave} disabled={loading}>
            {loading ? 'Saving...' : (currentItem ? 'Update' : 'Save')}
          </StyledButton>
        </div>
      </StyledModal>
    </div>
  );
}

export default AdminDashboard;
