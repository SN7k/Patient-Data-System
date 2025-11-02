import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { StyledCard, Badge, DataTable } from './ui';

const MedicineStockChart = ({ medicines = [] }) => {
  const medicineStockData = useMemo(() => {
    if (!medicines || !Array.isArray(medicines)) return [];
    return medicines.map(med => ({
      name: med?.name || 'Unknown',
      stock: med?.stock || 0
    }));
  }, [medicines]);

  return (
    <StyledCard>
      <h3 className="font-semibold text-lg mb-4 text-gray-800 dark:text-gray-200">Medicine Stock Levels</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={medicineStockData}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(200, 200, 200, 0.2)" />
          <XAxis dataKey="name" tick={{ fill: '#a0a0a0', fontSize: 12 }} />
          <YAxis tick={{ fill: '#a0a0a0', fontSize: 12 }} />
          <Tooltip contentStyle={{ backgroundColor: '#333', border: 'none' }} labelStyle={{ color: '#fff' }} />
          <Legend />
          <Bar dataKey="stock" fill="#8b5cf6" />
        </BarChart>
      </ResponsiveContainer>
    </StyledCard>
  );
};

const MedicationSection = ({ medicines = [], setMedicines, filterTerm = '', handleOpenModal, showChart = true }) => {
  const columns = [
    { Header: 'Name', accessor: 'name' }, 
    { Header: 'Category', accessor: 'category' }, 
    { Header: 'Stock', accessor: 'stock', Cell: ({ value }) => <Badge color={value < 100 ? 'red' : 'green'}>{value}</Badge> },
    { Header: 'Price', accessor: 'price', Cell: ({ value }) => `₹${value}` }, 
    { Header: 'Manufacturer', accessor: 'manufacturer' }, 
    { Header: 'Batch No', accessor: 'batchNo' },
  ];
  
  return (
    <div className="space-y-6">
      {showChart && <MedicineStockChart medicines={medicines} />}
      <StyledCard>
        <DataTable 
          columns={columns} 
          data={medicines} 
          onEdit={(item) => handleOpenModal && handleOpenModal('medicine', item)} 
          onDelete={(id) => setMedicines && setMedicines(m => m.filter(i => i.id !== id))} 
          filterTerm={filterTerm} 
        />
      </StyledCard>
    </div>
  );
};

export default MedicationSection;