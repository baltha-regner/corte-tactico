import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BreakdownsSection } from './components/BreakdownsSection';
import { AboutSection } from './components/AboutSection';
import { WorkflowSection } from './components/WorkflowSection';
import { ServicesContactSection } from './components/ServicesContactSection';
import { Footer } from './components/Footer';
import { SHOW_BREAKDOWNS } from './config/features';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-blueprint-grid text-[#0A192F] dark:text-[#F1F5F9] flex flex-col transition-colors duration-200">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        {SHOW_BREAKDOWNS && <BreakdownsSection />}
        <AboutSection />
        <WorkflowSection />
        <ServicesContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
