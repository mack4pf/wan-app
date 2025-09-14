
'use client'

import { useState } from 'react';
import Image from 'next/image';


import aiart1 from '@/assets/aiart-1.png';
import aiart2 from '@/assets/aiart-2.jpeg';
import aiart3 from '@/assets/aiart-3.jpeg';
import aiart4 from '@/assets/aiart-4.jpeg';
import aiart5 from '@/assets/aiart-5.jpeg';
import aiart6 from '@/assets/aiart-6.jpeg';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  
  const galleryItems = [
    { id: 1, image: aiart1, title: "AI Art 1", description: "Generated with WAN 2.2 image model" },
    { id: 2, image: aiart2, title: "AI Art 2", description: "Advanced neural network rendering" },
    { id: 3, image: aiart3, title: "AI Art 3", description: "Creative freedom expression" },
    { id: 4, image: aiart4, title: "AI Art 4", description: "Realistic rendering technology" },
    { id: 5, image: aiart5, title: "AI Art 5", description: "Style transfer application" },
    { id: 6, image: aiart6, title: "AI Art 6", description: "High resolution output" }
  ];

  return (
    <section className="py-12 px-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6">
          {/* Left: Gallery title */}
          <h2 className="text-xl font-bold text-[#1F1F1F] dark:text-white mb-4 lg:mb-0">Gallery</h2>
          
          {/* Right: Legal and Pricing links */}
          <div className="flex items-center space-x-6">
            <a href="#" className="flex items-center text-[#5F5F5F] dark:text-gray-400 hover:text-[#1F1F1F] dark:hover:text-white transition-colors text-sm">
              <i className="fas fa-scale-balanced mr-2 text-xs"></i>
              <span>Legal</span>
            </a>
            <a href="#" className="flex items-center text-[#5F5F5F] dark:text-gray-400 hover:text-[#1F1F1F] dark:hover:text-white transition-colors text-sm">
              <i className="fas fa-tag mr-2 text-xs"></i>
              <span>Pricing</span>
            </a>
          </div>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {galleryItems.map((item) => (
            <div 
              key={item.id} 
              className="aspect-square bg-white dark:bg-gray-800 rounded-lg overflow-hidden relative group cursor-pointer shadow-sm hover:shadow-md transition-shadow"
              onClick={() => setSelectedImage(item.id)}
            >
              {/* Image placeholder - replace with actual Image component */}
              <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
                <div className="text-center">
                  <i className="fas fa-image text-gray-400 dark:text-gray-500 text-xl mb-1"></i>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{item.title}</p>
                </div>
              </div>
              
              {/* This would be the actual image - uncomment when ready */}
              {/* <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
              /> */}
              
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-xs font-medium bg-black/50 px-2 py-1 rounded">
                  View Details
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Load More button */}
        <div className="text-center mt-6">
          <button className="px-4 py-2 bg-[#0078D4] text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
            Load More
          </button>
        </div>

        {/* Image Detail Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
              {galleryItems.filter(item => item.id === selectedImage).map((item) => (
                <div key={item.id}>
                  {/* Image */}
                  <div className="aspect-square bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-lg mb-3 flex items-center justify-center">
                    <i className="fas fa-image text-gray-400 dark:text-gray-500 text-2xl"></i>
                  </div>
                  
                  {/* Details */}
                  <h3 className="text-lg font-semibold text-[#1F1F1F] dark:text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-[#5F5F5F] dark:text-gray-400 mb-4">{item.description}</p>
                  
                  {/* Actions */}
                  <div className="flex space-x-2">
                    <button className="flex-1 bg-[#0078D4] text-white py-2 px-3 rounded text-sm hover:bg-blue-700 transition-colors">
                      Download
                    </button>
                    <button 
                      className="flex-1 bg-gray-200 dark:bg-gray-700 text-[#1F1F1F] dark:text-white py-2 px-3 rounded text-sm hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                      onClick={() => setSelectedImage(null)}
                    >
                      Close
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}