import React, { useState, useMemo } from 'react';
import { MoreHorizontal, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import StyledButton from './Button';
import { DropdownMenu, DropdownMenuItem } from './Dropdown';

const DataTable = ({ columns, data = [], onEdit, onDelete, filterTerm = '' }) => {
  const [page, setPage] = useState(0);
  const rowsPerPage = 5;

  const filteredData = useMemo(() => {
    if (!data || !Array.isArray(data)) return [];
    
    return data.filter(item => {
      if (!item || typeof item !== 'object') return false;
      
      return Object.values(item).some(value =>
        value !== null && value !== undefined && 
        String(value).toLowerCase().includes(filterTerm.toLowerCase())
      );
    });
  }, [data, filterTerm]);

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
                  <DropdownMenu trigger={<MoreHorizontal size={20} />}>
                    {onEdit && <DropdownMenuItem onClick={() => onEdit(row)}>Edit</DropdownMenuItem>}
                    {onDelete && <DropdownMenuItem onClick={() => onDelete(row.id)}>Delete</DropdownMenuItem>}
                  </DropdownMenu>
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
          <StyledButton variant="ghost" onClick={() => setPage(0)} disabled={page === 0}>
            <ChevronsLeft size={16} />
          </StyledButton>
          <StyledButton variant="ghost" onClick={() => setPage(p => p - 1)} disabled={page === 0}>
            <ChevronLeft size={16} />
          </StyledButton>
          <StyledButton variant="ghost" onClick={() => setPage(p => p + 1)} disabled={page >= totalPages - 1}>
            <ChevronRight size={16} />
          </StyledButton>
          <StyledButton variant="ghost" onClick={() => setPage(totalPages - 1)} disabled={page >= totalPages - 1}>
            <ChevronsRight size={16} />
          </StyledButton>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
