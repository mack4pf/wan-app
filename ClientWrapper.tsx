// src/components/ClientWrapper.tsx
'use client'

import { useEffect, useState } from 'react';
import Header from './sections/Header';

export default function ClientWrapper() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    // Return a simple header during SSR
    return (
      <header className="fixed top-0 w-full bg-slate-200 z-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-blue-500 rounded-full flex items-center justify-center">
              <i className="fas fa-cube text-white text-sm"></i>
            </div>
            <h1 className="text-lg font-bold text-gray-900">WAN 2.2</h1>
          </div>
          <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-blue-500 rounded-full flex items-center justify-center">
            <i className="fas fa-user text-white text-sm"></i>
          </div>
        </div>
      </header>
    );
  }

  return <Header />;
}