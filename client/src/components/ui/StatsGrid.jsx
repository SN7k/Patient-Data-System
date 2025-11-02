import React from 'react';
import { Users, Stethoscope, Pill, FileText } from 'lucide-react';
import StyledCard from './Card';

const StatCard = ({ icon: Icon, title, value, gradient }) => (
  <StyledCard className={`${gradient} text-white`}>
    <div className="flex items-center">
      <div className="p-3 rounded-full bg-white bg-opacity-20 mr-4">
        <Icon size={24} />
      </div>
      <div>
        <p className="text-sm opacity-90">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  </StyledCard>
);

const StatsGrid = ({ stats }) => {
  const statItems = [
    { 
      icon: Users, 
      title: 'Patients', 
      value: stats.patients, 
      gradient: 'bg-gradient-to-r from-blue-500 to-blue-600' 
    },
    { 
      icon: Stethoscope, 
      title: 'Doctors', 
      value: stats.doctors, 
      gradient: 'bg-gradient-to-r from-green-500 to-green-600' 
    },
    { 
      icon: Pill, 
      title: 'Medicines', 
      value: stats.medicines, 
      gradient: 'bg-gradient-to-r from-orange-500 to-orange-600' 
    },
    { 
      icon: FileText, 
      title: 'Reports', 
      value: stats.reports, 
      gradient: 'bg-gradient-to-r from-purple-500 to-purple-600' 
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statItems.map((item, index) => (
        <StatCard key={index} {...item} />
      ))}
    </div>
  );
};

export default StatsGrid;
