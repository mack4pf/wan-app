// src/components/ui/ThemeToggle.tsx
'use client'

import { useTheme } from '@/contexts/ThemeContext';

// Fallback component for when theme context is not available
function FallbackThemeToggle() {
  return (
    <button
      className="relative inline-flex h-7 w-14 items-center rounded-full bg-gray-300"
      aria-label="Toggle theme"
    >
      <span className="sr-only">Toggle theme</span>
      <div className="absolute inset-0 flex items-center justify-between px-2">
        <i className="fas fa-sun text-xs text-yellow-500"></i>
        <i className="fas fa-moon text-xs text-gray-500"></i>
      </div>
      <span className="translate-x-0 inline-block h-6 w-6 transform rounded-full bg-white shadow-md" />
    </button>
  );
}

export default function ThemeToggle() {
  try {
    const { darkMode, toggleDarkMode } = useTheme();
    
    return (
      <button
        onClick={toggleDarkMode}
        className="relative inline-flex h-7 w-14 items-center rounded-full bg-gray-300 dark:bg-gray-700 transition-colors duration-300"
        aria-label="Toggle theme"
      >
        <span className="sr-only">Toggle theme</span>
        <div className="absolute inset-0 flex items-center justify-between px-2">
          <i className={`fas fa-sun text-xs ${darkMode ? 'text-gray-500' : 'text-yellow-500'}`}></i>
          <i className={`fas fa-moon text-xs ${darkMode ? 'text-blue-400' : 'text-gray-500'}`}></i>
        </div>
        <span
          className={`${
            darkMode ? 'translate-x-7' : 'translate-x-0'
          } inline-block h-6 w-6 transform rounded-full bg-white shadow-md transition-transform duration-300`}
        />
      </button>
    );
  } catch (error) {
    // If useTheme throws an error, use the fallback component
    return <FallbackThemeToggle />;
  }
}