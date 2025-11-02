import React from 'react';
import { LogOut, Sun, Moon } from 'lucide-react';

const StyledButton = ({ children, onClick, className = '', variant = 'secondary' }) => {
  const baseClasses = 'px-4 py-2 rounded-md font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-900 transition-colors duration-200 flex items-center justify-center gap-2';
  const variantClasses = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    secondary: 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 focus:ring-gray-500',
    ghost: 'bg-transparent text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
  };
  return (
    <button onClick={onClick} className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </button>
  );
};

const FooterActions = ({ 
  onLogout, 
  onNavigateToPanel, 
  onNavigateToCounter, 
  onToggleDarkMode, 
  isDarkMode = false,
  showThemeToggle = true,
  showNavigation = true 
}) => {
  return (
    <div className="flex items-center gap-4">
      {showThemeToggle && (
        <StyledButton variant="ghost" onClick={onToggleDarkMode}>
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </StyledButton>
      )}
      {showNavigation && onNavigateToPanel && (
        <StyledButton variant="secondary" onClick={onNavigateToPanel}>
          Doctor Panel
        </StyledButton>
      )}
      {showNavigation && onNavigateToCounter && (
        <StyledButton variant="secondary" onClick={onNavigateToCounter}>
          OPD Counter
        </StyledButton>
      )}
      <StyledButton variant="secondary" onClick={onLogout}>
        <LogOut size={16} /> Logout
      </StyledButton>
    </div>
  );
};

export default FooterActions;