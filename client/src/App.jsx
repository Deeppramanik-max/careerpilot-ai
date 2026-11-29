import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { OverviewDashboard } from './components/dashboard/OverviewDashboard';
import { OnboardingWizard } from './components/onboarding/OnboardingWizard';
import { CareerRecommendations } from './components/careers/CareerRecommendations';
import { SkillGapAnalysis } from './components/skills/SkillGapAnalysis';
import { PersonalizedRoadmap } from './components/roadmap/PersonalizedRoadmap';
import { ProjectRecommendations } from './components/projects/ProjectRecommendations';
import { CareerMentorChat } from './components/mentor/CareerMentorChat';
import { useCareer } from './context/CareerContext';

export function AppContent() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { activeView } = useCareer();

  const renderActiveView = () => {
    switch (activeView) {
      case 'onboarding':
        return <OnboardingWizard />;
      case 'careers':
        return <CareerRecommendations />;
      case 'skills':
        return <SkillGapAnalysis />;
      case 'roadmap':
        return <PersonalizedRoadmap />;
      case 'projects':
        return <ProjectRecommendations />;
      case 'mentor':
        return <CareerMentorChat />;
      case 'dashboard':
      default:
        return <OverviewDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0D14] text-slate-100 flex flex-col font-sans selection:bg-blue-600/30 selection:text-white">
      {/* Top Header Navbar */}
      <div className="md:pl-64 transition-all duration-300">
        <Navbar
          onToggleMobileMenu={() => setIsMobileMenuOpen(prev => !prev)}
          isMobileMenuOpen={isMobileMenuOpen}
        />
      </div>

      <div className="flex-1 flex">
        {/* Left Modules Sidebar */}
        <Sidebar
          isMobileOpen={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />

        {/* Main Central Content Area */}
        <main className="flex-1 md:pl-64 transition-all duration-300">
          <div className="p-4 sm:p-6 lg:p-8 min-h-[calc(100vh-4rem)]">
            {renderActiveView()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
