import React, { useMemo, useState } from 'react';
import {  ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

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
    gray: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
  };
  return <span className={`px-2 py-1 text-xs font-medium rounded-full ${colorClasses[color]}`}>{children}</span>;
};

const DataTable = ({ columns, data, onEdit, onDelete, filterTerm }) => {
  const [page, setPage] = useState(0);
  const rowsPerPage = 5;

  const filteredData = useMemo(() =>
    data.filter(item =>
      Object.values(item).some(value =>
        String(value).toLowerCase().includes(filterTerm.toLowerCase())
      )
    ), [data, filterTerm]);

  const paginatedData = useMemo(() =>
    filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [filteredData, page, rowsPerPage]
  );
  
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  return (
    <div className="w-full overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr>
            {columns.map((col) => (
              <th key={col.accessor} className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                {col.Header}
              </th>
            ))}
            {(onEdit || onDelete) && <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>}
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {paginatedData.map((row) => (
            <tr key={row.id}>
              {columns.map((col) => (
                <td key={col.accessor} className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                  {col.Cell ? col.Cell({ value: row[col.accessor] }) : row[col.accessor]}
                </td>
              ))}
              {(onEdit || onDelete) && (
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-right">
                  <button onClick={() => onEdit?.(row)} className="text-indigo-600 hover:text-indigo-900 mr-2">Edit</button>
                  <button onClick={() => onDelete?.(row.id)} className="text-red-600 hover:text-red-900">Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center justify-between py-4 px-2">
        <span className="text-sm text-gray-600 dark:text-gray-400">
          Page {page + 1} of {totalPages || 1}
        </span>
        <div className="flex items-center gap-2">
          <StyledButton variant="ghost" onClick={() => setPage(0)} disabled={page === 0}><ChevronsLeft size={16} /></StyledButton>
          <StyledButton variant="ghost" onClick={() => setPage(p => p - 1)} disabled={page === 0}><ChevronLeft size={16} /></StyledButton>
          <StyledButton variant="ghost" onClick={() => setPage(p => p + 1)} disabled={page >= totalPages - 1}><ChevronRight size={16} /></StyledButton>
          <StyledButton variant="ghost" onClick={() => setPage(totalPages - 1)} disabled={page >= totalPages - 1}><ChevronsRight size={16} /></StyledButton>
        </div>
      </div>
    </div>
  );
};

// Visit History Detail Component
const VisitHistoryDetail = ({ visitHistory, patientName }) => {
  if (!visitHistory || visitHistory.length === 0) {
    return <p className="text-gray-500 dark:text-gray-400">No visit history found for this patient.</p>;
  }

  return (
    <div className="space-y-4">
      <h4 className="font-semibold text-lg text-gray-800 dark:text-gray-200">Visit History for {patientName}</h4>
      <ul className="space-y-4">
        {visitHistory.map((visit, index) => (
          <li key={index} className="p-4 border rounded-md dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
            <div className="flex justify-between items-baseline">
              <h5 className="font-semibold text-lg text-gray-800 dark:text-gray-200">{visit.diagnosis}</h5>
              <p className="text-sm text-gray-500">{visit.date}</p>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">by {visit.doctor}</p>
            <div className="mt-2 text-sm space-y-1">
              {visit.vitals && (
                <p><strong>Vitals:</strong> BP: {visit.vitals.bp}, Pulse: {visit.vitals.pulse}, Temp: {visit.vitals.temp}</p>
              )}
              <p><strong>Medicines:</strong> {visit.medicines}</p>
              <p><strong>Notes:</strong> {visit.notes}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Main Visit Records Component
const VisitRecords = ({ reports, filterTerm, visitHistory, showDetailedHistory = false, selectedPatient }) => {
  const columns = [
    { Header: 'Patient', accessor: 'patientName' }, 
    { Header: 'Doctor', accessor: 'doctorName' }, 
    { Header: 'Date', accessor: 'date' }, 
    { Header: 'Diagnosis', accessor: 'diagnosis' },
    { Header: 'Status', accessor: 'status', Cell: ({ value }) => <Badge color={value === 'Completed' ? 'green' : 'yellow'}>{value}</Badge> },
  ];

  return (
    <div className="space-y-6">
      {showDetailedHistory && selectedPatient && visitHistory && (
        <StyledCard>
          <VisitHistoryDetail 
            visitHistory={visitHistory[selectedPatient.id]} 
            patientName={selectedPatient.name}
          />
        </StyledCard>
      )}
      <StyledCard>
        <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">Visit Records</h3>
        <DataTable columns={columns} data={reports} filterTerm={filterTerm} />
      </StyledCard>
    </div>
  );
};

export default VisitRecords;