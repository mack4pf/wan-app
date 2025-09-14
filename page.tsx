// src/app/page.tsx
import ClientWrapper from '@/components/ClientWrapper';
import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import Gallery from '@/components/sections/Gallery';

export default function Home() {
  return (
    <>
      <ClientWrapper />
      <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white pt-16">
        <Hero />
        <Features />
        <Gallery />
      </main>
    </>
  );
}