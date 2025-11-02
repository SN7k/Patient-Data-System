import React, { useState } from 'react';
import { patientAPI } from '../services/api';

const OPDIntegration = () => {
  const [patients, setPatients] = useState([]);

  const handlePatientRegistration = async (patientData) => {
    try {
      // Register patient in the system
      const response = await patientAPI.create({
        name: patientData.name,
        age: parseInt(patientData.age),
        gender: patientData.gender,
        contact: patientData.aadhar, // Using aadhar as contact for now
        address: patientData.place,
        department: patientData.department,
        barcode: `PAT${Date.now()}` // Generate unique barcode
      });

      const newPatient = response.data.patient || response.data;
      setPatients(prev => [...prev, newPatient]);
      
      return newPatient;
    } catch (error) {
      console.error('Error registering patient:', error);
      throw error;
    }
  };

  const assignPatientToDoctor = async (patientId, doctorId, department) => {
    try {
      // This would call a visit history API when created
      const visitData = {
        patientId,
        doctorId,
        department,
        reason: 'OPD Consultation',
        status: 'Scheduled'
      };
      
      // For now, just log the assignment
      console.log('Patient assigned:', visitData);
      return visitData;
    } catch (error) {
      console.error('Error assigning patient:', error);
      throw error;
    }
  };

  return {
    handlePatientRegistration,
    assignPatientToDoctor,
    patients
  };
};

export default OPDIntegration;
