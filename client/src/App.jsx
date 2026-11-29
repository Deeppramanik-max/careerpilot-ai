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
    <div className="min-h-screen bg-navy-900 text-slateText-primary flex flex-col font-sans selection:bg-brand-blue/30 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        onToggleMobileMenu={() => setIsMobileMenuOpen(prev => !prev)}
        isMobileMenuOpen={isMobileMenuOpen}
      />

      <div className="flex-1 flex">
        {/* Persistent Collapsible Sidebar */}
        <Sidebar
          isMobileOpen={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />

        {/* Main Content Pane */}
        <main className="flex-1 md:pl-64 transition-all duration-300">
          <div className="min-h-[calc(100vh-4rem)] p-4 sm:p-6 lg:p-8">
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
