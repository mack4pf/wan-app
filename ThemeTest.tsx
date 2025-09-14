// src/components/ThemeTest.tsx
'use client'

import { useTheme } from '@/contexts/ThemeContext';

export default function ThemeTest() {
  const { darkMode } = useTheme();
  
  return (
    <div className="fixed bottom-4 right-4 p-2 bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100 rounded">
      Theme: {darkMode ? 'Dark' : 'Light'}
    </div>
  );
}