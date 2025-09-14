// src/components/sections/Hero.tsx
'use client'

import { useState, useEffect } from 'react';
import Image from 'next/image';

import aiart1 from '@/assets/aiart-1.png';
import aiart2 from '@/assets/aiart-2.jpeg';
import aiart3 from '@/assets/aiart-3.jpeg';
import aiart4 from '@/assets/aiart-4.jpeg';
import aiart5 from '@/assets/aiart-5.jpeg';
import aiart6 from '@/assets/aiart-6.jpeg';
import aiart7 from '@/assets/aiart-7.jpeg';
import aiart8 from '@/assets/aiart-8.jpeg';
import aiart9 from '@/assets/aiart-9.jpeg';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      title: "WAN 2.2",
      subtitle: "WAN 2.2 Image generation",
      description: "Generate complete images with the target image of generated WAN 2.2 model.",
      image: aiart1
    },
    {
      title: "Advanced",
      subtitle: "AI Technology",
      description: "Powered by cutting-edge neural networks for unparalleled quality.",
      image: aiart2
    },
    {
      title: "Creative",
      subtitle: "Freedom",
      description: "Unleash your creativity with unlimited possibilities.",
      image: aiart3
    },
    {
      title: "Realistic",
      subtitle: "Renderings",
      description: "Create stunningly realistic images with advanced technology.",
      image: aiart4
    },
    {
      title: "Style",
      subtitle: "Transfer",
      description: "Apply any artistic style to your generated images.",
      image: aiart5
    },
    {
      title: "High",
      subtitle: "Resolution",
      description: "Generate images in ultra-high resolution for professional use.",
      image: aiart6
    },
    {
      title: "Customizable",
      subtitle: "Output",
      description: "Tailor every aspect of your generated images.",
      image: aiart7
    },
    {
      title: "Rapid",
      subtitle: "Generation",
      description: "Create stunning images in seconds, not hours.",
      image: aiart8
    },
    {
      title: "Multi-Format",
      subtitle: "Export",
      description: "Export your creations in any format for any platform.",
      image: aiart9
    }
  ];

  const nextSlide = (currentSlide + 1) % slides.length;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="pt-16 pb-8 px-4 relative bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main image section (left) - with rounded borders */}
          <div className="lg:w-2/3 relative overflow-hidden h-80 rounded-xl">
            {/* Current slide image */}
            <div className="absolute inset-0 transition-opacity duration-1000">
              <div className="relative w-full h-full">
                {/* Actual image */}
                <Image
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].title}
                  fill
                  className="object-cover"
                  priority
                />
                
                {/* Gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                
                {/* OPEN SOURCE MODEL badge - top left */}
                <div className="absolute top-4 left-4 bg-black/30 text-white px-3 py-1 rounded-md text-xs font-medium backdrop-blur-sm">
                  OPEN SOURCE MODEL
                </div>
                
                {/* Only the title centered */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <h2 className="text-2xl md:text-3xl font-bold text-white text-center">
                    {slides[currentSlide].title}
                  </h2>
                </div>
                
                {/* Subtitle and description in original position (bottom left) */}
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="mb-1">
                    <span className="text-sm opacity-90">{slides[currentSlide].subtitle}</span>
                  </div>
                  <p className="text-gray-100 text-sm max-w-md">
                    {slides[currentSlide].description}
                  </p>
                </div>

                {/* Try Wan 2.2 button - bottom right */}
                <button className="absolute bottom-4 right-4 bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors shadow-md">
                  Try Wan 2.2
                </button>
              </div>
            </div>
          </div>

          {/* Next image preview section (right) - left rounded, right rectangular */}
          <div className="lg:w-1/3 relative overflow-hidden h-80 rounded-l-xl rounded-r-none">
            {/* Next slide preview */}
            <div className="absolute inset-0">
              <div className="relative w-full h-full">
                {/* Next image */}
                <Image
                  src={slides[nextSlide].image}
                  alt={slides[nextSlide].title}
                  fill
                  className="object-cover"
                />
                
                {/* Fading gradient from right to left */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/30 to-black/70"></div>
                
                {/* Next slide info - without "Next:" text */}
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-lg font-semibold mb-1">
                    {slides[nextSlide].title}
                  </h3>
                  <p className="text-xs opacity-90">
                    {slides[nextSlide].subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation controls - bottom right with thick buttons, no padding */}
        <div className="flex items-center justify-end mt-6">
          <div className="flex space-x-1">
            <button 
              onClick={() => setCurrentSlide((currentSlide - 1 + slides.length) % slides.length)}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-700 hover:bg-gray-100 transition-colors shadow-sm flex items-center justify-center"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button 
              onClick={() => setCurrentSlide((currentSlide + 1) % slides.length)}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-700 hover:bg-gray-100 transition-colors shadow-sm flex items-center justify-center"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>

        {/* Carousel indicators - centered */}
        <div className="flex justify-center mt-4">
          <div className="flex space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide 
                    ? 'bg-gray-900 scale-125' 
                    : 'bg-gray-400 hover:bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Mobile version - only 2 sections (main and preview) */}
        <div className="flex flex-col gap-4 mt-6 lg:hidden">
          {/* Main carousel for mobile */}
          <div className="relative overflow-hidden rounded-xl h-64">
            <div className="absolute inset-0">
              <div className="relative w-full h-full">
                <Image
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                
                {/* Only title centered */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <h2 className="text-xl font-bold text-white text-center">
                    {slides[currentSlide].title}
                  </h2>
                </div>
                
                {/* Subtitle and description in original position */}
                <div className="absolute bottom-3 left-3 text-white">
                  <div className="mb-1">
                    <span className="text-xs opacity-90">{slides[currentSlide].subtitle}</span>
                  </div>
                  <p className="text-gray-100 text-xs">
                    {slides[currentSlide].description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Preview for mobile */}
          <div className="relative overflow-hidden rounded-l-xl rounded-r-none h-32">
            <div className="absolute inset-0">
              <div className="relative w-full h-full">
                <Image
                  src={slides[nextSlide].image}
                  alt={slides[nextSlide].title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/30 to-black/70"></div>
                
                <div className="absolute bottom-2 left-2 text-white">
                  <h3 className="text-sm font-semibold">
                    {slides[nextSlide].title}
                  </h3>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile navigation - bottom right */}
          <div className="flex items-center justify-end">
            <div className="flex space-x-1">
              <button 
                onClick={() => setCurrentSlide((currentSlide - 1 + slides.length) % slides.length)}
                className="w-8 h-8 rounded-full bg-white border border-gray-200 text-gray-700 flex items-center justify-center"
              >
                <i className="fas fa-chevron-left text-sm"></i>
              </button>
              <button 
                onClick={() => setCurrentSlide((currentSlide + 1) % slides.length)}
                className="w-8 h-8 rounded-full bg-white border border-gray-200 text-gray-700 flex items-center justify-center"
              >
                <i className="fas fa-chevron-right text-sm"></i>
              </button>
            </div>
          </div>

          {/* Mobile indicators */}
          <div className="flex justify-center mt-2">
            <div className="flex space-x-1.5">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-1.5 h-1.5 rounded-full ${
                    index === currentSlide 
                      ? 'bg-gray-900' 
                      : 'bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}