import React, { } from 'react';
import { Users, Stethoscope, Pill, FileText, PlusCircle, History } from 'lucide-react';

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

const Badge = ({ children, color }) => {
  const colorClasses = {
    green: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    red: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    yellow: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    blue: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
  };
  return <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${colorClasses[color]}`}>{children}</span>;
};

const DoctorPanel = ({ 
  assignedPatients = [], 
  onAddPrescription, 
  onViewHistory, 
  prescriptions = [] 
}) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return 'green';
      case 'Follow-up': return 'yellow';
      case 'Completed': return 'blue';
      default: return 'gray';
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StyledCard className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-white bg-opacity-20 mr-4"><Users size={24} /></div>
            <div><p className="text-sm opacity-90">Assigned Patients</p><p className="text-2xl font-bold">{assignedPatients.length}</p></div>
          </div>
        </StyledCard>
        <StyledCard className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-white bg-opacity-20 mr-4"><Stethoscope size={24} /></div>
            <div><p className="text-sm opacity-90">Active Cases</p><p className="text-2xl font-bold">{assignedPatients.filter(p => p.status === 'Active').length}</p></div>
          </div>
        </StyledCard>
        <StyledCard className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-white bg-opacity-20 mr-4"><Pill size={24} /></div>
            <div><p className="text-sm opacity-90">Prescriptions</p><p className="text-2xl font-bold">{prescriptions.length}</p></div>
          </div>
        </StyledCard>
        <StyledCard className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-white bg-opacity-20 mr-4"><FileText size={24} /></div>
            <div><p className="text-sm opacity-90">Follow-ups</p><p className="text-2xl font-bold">{assignedPatients.filter(p => p.status === 'Follow-up').length}</p></div>
          </div>
        </StyledCard>
      </div>

      {/* Assigned Patients */}
      <StyledCard>
        <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">Assigned Patients</h3>
        <div className="w-full overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Patient</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Last Visit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {assignedPatients.map(patient => (
                <tr key={patient.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{patient.name}</div>
                    <div className="text-sm text-gray-500">{patient.condition || `${patient.age} years, ${patient.gender}`}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{patient.lastVisit || 'No previous visit'}</td>
                  <td className="px-6 py-4 whitespace-nowrap"><Badge color={getStatusColor(patient.status)}>{patient.status}</Badge></td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                    <StyledButton variant="ghost" onClick={() => onAddPrescription?.(patient)}>
                      <PlusCircle size={16}/> Prescription
                    </StyledButton>
                    <StyledButton variant="ghost" onClick={() => onViewHistory?.(patient)}>
                      <History size={16}/> History
                    </StyledButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </StyledCard>
    </div>
  );
};

export default DoctorPanel;
