import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const DiagnosisSection = ({ patients = [] }) => {
  const genderData = useMemo(() => {
    const maleCount = patients.filter(p => p.gender === 'Male').length;
    const femaleCount = patients.filter(p => p.gender === 'Female').length;
    return [
      { name: 'Male', value: maleCount, color: '#3b82f6' },
      { name: 'Female', value: femaleCount, color: '#ec4899' }
    ];
  }, [patients]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6">
      <h3 className="font-semibold text-lg mb-4 text-gray-800 dark:text-gray-200">Patient Gender Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie 
            data={genderData} 
            dataKey="value" 
            nameKey="name" 
            cx="50%" 
            cy="50%" 
            outerRadius={80} 
            label={({ name, value }) => `${name}: ${value}`}
          >
            {genderData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DiagnosisSection;