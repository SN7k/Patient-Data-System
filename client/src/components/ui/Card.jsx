import React from 'react';

const StyledCard = ({ children, className = '' }) => (
  <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 ${className}`}>
    {children}
  </div>
);

export default StyledCard;
