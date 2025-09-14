// src/components/sections/Header.tsx
'use client'

import { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function Header() {
  const [isEmailDropdownOpen, setIsEmailDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const navItems = [
    { id: 'home', label: 'Home', icon: 'fas fa-home' },
    { id: 'gallery', label: 'Gallery', icon: 'fas fa-images' },
    { id: 'video', label: 'Video', icon: 'fas fa-video' },
    { id: 'magic', label: 'Magic', icon: 'fas fa-magic' },
    { id: 'tools', label: 'Tools', icon: 'fas fa-tools' },
    { id: 'settings', label: 'Settings', icon: 'fas fa-cog' },
    { id: 'files', label: 'Files', icon: 'fas fa-folder' }
  ];

  return (
    <header className="fixed top-0 w-full bg-slate-200 dark:bg-gray-900 z-50 border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        {/* Left section with logo and hamburger menu */}
        <div className="flex items-center space-x-4">
          {/* Mobile menu button - hidden on desktop */}
          <button 
            className="lg:hidden text-gray-700 dark:text-gray-300 mr-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <i className="fas fa-bars text-xl"></i>
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-blue-500 rounded-full flex items-center justify-center">
              <i className="fas fa-cube text-white text-sm"></i>
            </div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white hidden sm:block">WAN 2.2</h1>
          </div>
          
          {/* Email dropdown - hidden on mobile, visible on medium screens and up */}
          <div className="relative hidden md:block">
            <button 
              onClick={() => setIsEmailDropdownOpen(!isEmailDropdownOpen)}
              className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
            >
              <span className="text-sm">user@example.com</span>
              <i className={`fas fa-chevron-down text-xs transition-transform ${isEmailDropdownOpen ? 'rotate-180' : ''}`}></i>
            </button>
            
            {isEmailDropdownOpen && (
              <div className="absolute top-full left-0 mt-1 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-10">
                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center">
                  <i className="fas fa-user-circle mr-2"></i>
                  Switch Account
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center">
                  <i className="fas fa-sign-out-alt mr-2"></i>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Center navigation - hidden on mobile, visible on desktop */}
        <div className="hidden lg:flex items-center rounded-full px-2 py-1 dark:bg-gray-800" style={{ backgroundColor: '#f6f6f6' }}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`p-2 rounded-full mx-1 transition-colors ${
                activeNav === item.id 
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' 
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
              title={item.label}
            >
              <i className={`${item.icon} text-lg`}></i>
            </button>
          ))}
        </div>

        {/* Right section with gallery, notifications, and theme toggle */}
        <div className="flex items-center space-x-4">
          {/* Gallery button - hidden on mobile, visible on medium screens and up */}
          <div className='rounded-full hidden md:block dark:bg-gray-800' style={{ backgroundColor: '#f6f6f6', padding: '5px' }}>
            <button className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              <i className="fas fa-images"></i>
              <span className="text-sm hidden lg:inline">Gallery</span>
            </button>
          </div>
          
          {/* Support button - hidden on mobile, visible on medium screens and up */}
          <div className='rounded-full hidden md:block dark:bg-gray-800' style={{ backgroundColor: '#f6f6f6', padding: '5px' }}>
            <button className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              <i className="fas fa-headset"></i>
              <span className="text-sm hidden lg:inline">Support</span>
            </button>
          </div>
          
          {/* Notifications - always visible */}
          <button className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white relative">
            <i className="fas fa-bell"></i>
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </button>
          
          {/* Theme toggle */}
          <ThemeToggle />
          
          {/* User avatar - hidden on mobile, visible on small screens and up */}
          <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-blue-500 rounded-full flex items-center justify-center hidden sm:flex">
            <i className="fas fa-user text-white text-sm"></i>
          </div>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40 mt-16" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="bg-white dark:bg-gray-800 rounded-b-xl shadow-lg" onClick={(e) => e.stopPropagation()}>
            {/* User info and email */}
            <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-blue-500 rounded-full flex items-center justify-center">
                  <i className="fas fa-user text-white"></i>
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">user@example.com</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="text-sm text-blue-600 dark:text-blue-400 flex items-center">
                  <i className="fas fa-user-circle mr-1"></i>
                  Switch Account
                </button>
                <button className="text-sm text-red-600 dark:text-red-400 flex items-center">
                  <i className="fas fa-sign-out-alt mr-1"></i>
                  Logout
                </button>
              </div>
            </div>

            {/* Mobile navigation */}
            <div className="px-4 py-3 grid grid-cols-4 gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveNav(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                    activeNav === item.id 
                      ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <i className={`${item.icon} text-lg mb-1`}></i>
                  <span className="text-xs">{item.label}</span>
                </button>
              ))}
            </div>

            {/* Mobile gallery and support buttons */}
            <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700 grid grid-cols-2 gap-2">
              <button className="flex items-center justify-center py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-700 dark:text-gray-300">
                <i className="fas fa-images mr-2"></i>
                Gallery
              </button>
              <button className="flex items-center justify-center py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-700 dark:text-gray-300">
                <i className="fas fa-headset mr-2"></i>
                Support
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

