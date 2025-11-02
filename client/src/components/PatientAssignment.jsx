import React, { useState, useEffect } from 'react';
import { patientAPI, doctorAPI } from '../services/api';
import { StyledCard, StyledButton, FormField, FormSelect } from './ui';

const PatientAssignment = ({ onAssignmentUpdate }) => {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [department, setDepartment] = useState('');
  const [loading, setLoading] = useState(false);

  const departments = [
    'General Medicine', 'Cardiology', 'Dermatology', 'Orthopedics', 
    'Pediatrics', 'Gynecology', 'Neurology', 'ENT'
  ];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [patientsRes, doctorsRes] = await Promise.all([
        patientAPI.getAll(),
        doctorAPI.getAll()
      ]);
      
      setPatients(patientsRes.data.patients || patientsRes.data || []);
      setDoctors(doctorsRes.data.doctors || doctorsRes.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleAssignment = async () => {
    if (!selectedPatient || !selectedDoctor || !department) {
      alert('Please select patient, doctor, and department');
      return;
    }

    setLoading(true);
    try {
      // Here you would call an API to create the assignment
      // For now, we'll just update local state
      const newAssignment = {
        patientId: selectedPatient,
        doctorId: selectedDoctor,
        department,
        status: 'Scheduled',
        date: new Date().toISOString()
      };

      setAssignments([...assignments, newAssignment]);
      
      // Clear form
      setSelectedPatient('');
      setSelectedDoctor('');
      setDepartment('');

      if (onAssignmentUpdate) {
        onAssignmentUpdate(newAssignment);
      }

      alert('Patient assigned successfully!');
    } catch (error) {
      console.error('Error creating assignment:', error);
      alert('Failed to assign patient');
    } finally {
      setLoading(false);
    }
  };

  return (
    <StyledCard>
      <h3 className="text-lg font-semibold mb-4">Assign Patient to Doctor</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <FormField label="Select Patient">
          <FormSelect 
            value={selectedPatient} 
            onChange={(e) => setSelectedPatient(e.target.value)}
          >
            <option value="">Choose Patient</option>
            {patients.map(patient => (
              <option key={patient._id || patient.id} value={patient._id || patient.id}>
                {patient.name} (Age: {patient.age})
              </option>
            ))}
          </FormSelect>
        </FormField>

        <FormField label="Select Doctor">
          <FormSelect 
            value={selectedDoctor} 
            onChange={(e) => setSelectedDoctor(e.target.value)}
          >
            <option value="">Choose Doctor</option>
            {doctors.map(doctor => (
              <option key={doctor._id || doctor.id} value={doctor._id || doctor.id}>
                Dr. {doctor.name} ({doctor.specialization})
              </option>
            ))}
          </FormSelect>
        </FormField>

        <FormField label="Department">
          <FormSelect 
            value={department} 
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="">Choose Department</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </FormSelect>
        </FormField>
      </div>

      <StyledButton 
        onClick={handleAssignment} 
        disabled={loading || !selectedPatient || !selectedDoctor || !department}
        className="w-full"
      >
        {loading ? 'Assigning...' : 'Assign Patient'}
      </StyledButton>

      {/* Display current assignments */}
      {assignments.length > 0 && (
        <div className="mt-6">
          <h4 className="text-md font-semibold mb-2">Recent Assignments</h4>
          <div className="space-y-2">
            {assignments.slice(-5).map((assignment, index) => (
              <div key={index} className="p-2 bg-gray-100 dark:bg-gray-700 rounded text-sm">
                Patient ID: {assignment.patientId} → Doctor ID: {assignment.doctorId} ({assignment.department})
              </div>
            ))}
          </div>
        </div>
      )}
    </StyledCard>
  );
};

export default PatientAssignment;
