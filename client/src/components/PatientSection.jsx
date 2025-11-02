import React, {useState } from 'react';
import { DataTable } from './ui';

const StyledCard = ({ children, className = '' }) => (
  <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 ${className}`}>
    {children}
  </div>
);

const StyledButton = ({ children, onClick, className = '', variant = 'primary', disabled = false }) => {
  const baseClasses = 'px-4 py-2 rounded-md font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-900 transition-colors duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed';
  const variantClasses = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    secondary: 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 focus:ring-gray-500',
    ghost: 'bg-transparent text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
  };
  return (
    <button onClick={onClick} disabled={disabled} className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </button>
  );
};



// Patient Registration Form Component
const PatientRegistrationForm = ({ formData, onChange, onSubmit, departments = [] }) => {
  const FormField = ({ label, children, className = '' }) => (
    <div className={className}>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
      {children}
    </div>
  );

  const FormInput = (props) => (
    <input {...props} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500" />
  );

  const FormSelect = ({ children, ...props }) => (
    <select {...props} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
      {children}
    </select>
  );

  return (
    <StyledCard>
      <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">Patient Registration</h3>
      <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="Name">
          <FormInput 
            name="name" 
            value={formData.name || ''} 
            onChange={onChange} 
            required 
          />
        </FormField>
        <FormField label="Age">
          <FormInput 
            name="age" 
            type="number" 
            value={formData.age || ''} 
            onChange={onChange} 
            required 
          />
        </FormField>
        <FormField label="Gender">
          <FormSelect name="gender" value={formData.gender || ''} onChange={onChange} required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </FormSelect>
        </FormField>
        <FormField label="Phone">
          <FormInput 
            name="phone" 
            value={formData.phone || ''} 
            onChange={onChange} 
            required 
          />
        </FormField>
        <FormField label="Address" className="md:col-span-2">
          <FormInput 
            name="address" 
            value={formData.address || ''} 
            onChange={onChange} 
          />
        </FormField>
        <FormField label="Department">
          <FormSelect name="department" value={formData.department || ''} onChange={onChange} required>
            <option value="">Select Department</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </FormSelect>
        </FormField>
        <FormField label="Aadhar Number">
          <FormInput 
            name="aadhar" 
            value={formData.aadhar || ''} 
            onChange={onChange} 
          />
        </FormField>
        <div className="md:col-span-2">
          <StyledButton type="submit">Register Patient</StyledButton>
        </div>
      </form>
    </StyledCard>
  );
};

// Main Patient Section Component
const PatientSection = ({ patients = [], setPatients, filterTerm, handleOpenModal, handleDelete, showRegistrationForm = false, onRegisterPatient }) => {
  const columns = [
    { Header: 'Name', accessor: 'name' }, 
    { Header: 'Age', accessor: 'age' }, 
    { Header: 'Gender', accessor: 'gender' }, 
    { Header: 'Contact', accessor: 'contact' }, 
    { Header: 'Address', accessor: 'address' },
    { Header: 'Barcode', accessor: 'barcode' },
  ];

  const [registrationForm, setRegistrationForm] = useState({
    name: '', age: '', gender: '', phone: '', address: '', department: '', aadhar: ''
  });

  const handleRegistrationChange = (e) => {
    setRegistrationForm({ ...registrationForm, [e.target.name]: e.target.value });
  };

  const handleRegistrationSubmit = (e) => {
    e.preventDefault();
    if (onRegisterPatient) {
      onRegisterPatient(registrationForm);
      setRegistrationForm({ name: '', age: '', gender: '', phone: '', address: '', department: '', aadhar: '' });
    }
  };
  
  return (
    <div className="space-y-6">
      {showRegistrationForm && (
        <PatientRegistrationForm 
          formData={registrationForm}
          onChange={handleRegistrationChange}
          onSubmit={handleRegistrationSubmit}
          departments={['General Medicine', 'Cardiology', 'Dermatology', 'Orthopedics', 'Pediatrics']}
        />
      )}
      <StyledCard>
        <DataTable 
          columns={columns} 
          data={patients} 
          onEdit={(item) => handleOpenModal('patient', item)} 
          onDelete={(id) => setPatients(p => p.filter(i => i.id !== id))} 
          filterTerm={filterTerm} 
        />
      </StyledCard>
    </div>
  );
};

export default PatientSection;