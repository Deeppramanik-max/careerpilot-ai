import React from 'react';
import { 
  LayoutDashboard, 
  UserCircle2, 
  Compass, 
  BarChart3, 
  Milestone, 
  FolderGit2, 
  Bot, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Overview Dashboard', icon: LayoutDashboard, badge: null },
  { id: 'onboarding', label: 'Student Profile', icon: UserCircle2, badge: null },
  { id: 'careers', label: 'Career Paths', icon: Compass, badge: 'AI Match' },
  { id: 'skills', label: 'Skill Gap Analysis', icon: BarChart3, badge: null },
  { id: 'roadmap', label: 'Learning Roadmap', icon: Milestone, badge: 'Phased' },
  { id: 'projects', label: 'Portfolio Projects', icon: FolderGit2, badge: 'Practical' },
  { id: 'mentor', label: 'PilotBot Mentor', icon: Bot, badge: 'AI' },
];

export function Sidebar({ isMobileOpen, onCloseMobile }) {
  const { activeView, setActiveView, hasOnboarded, selectedCareer, getProgressMetrics } = useCareer();
  const metrics = getProgressMetrics();

  const handleNavClick = (viewId) => {
    setActiveView(viewId);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-16 bottom-0 left-0 z-40 w-64 border-r border-navy-700/60 bg-navy-900/95 flex flex-col justify-between transition-transform duration-300 ease-in-out md:translate-x-0
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Navigation Links */}
        <div className="p-4 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-slateText-muted uppercase">
            Platform Navigation
          </div>

          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            const isLocked = !hasOnboarded && item.id !== 'onboarding';

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                disabled={isLocked}
                className={`
                  w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all group
                  ${isActive 
                    ? 'bg-gradient-to-r from-brand-blue/20 to-brand-violet/15 text-white border border-brand-blue/30 shadow-sm' 
                    : isLocked
                    ? 'text-slateText-muted/50 cursor-not-allowed'
                    : 'text-slateText-secondary hover:text-white hover:bg-navy-800/80'}
                `}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 transition-colors ${
                    isActive ? 'text-brand-blue' : isLocked ? 'text-slateText-muted/40' : 'text-slateText-secondary group-hover:text-white'
                  }`} />
                  <span>{item.label}</span>
                </div>

                <div className="flex items-center space-x-1.5">
                  {item.badge && (
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-semibold ${
                      isActive 
                        ? 'bg-brand-blue/30 text-brand-blue border border-brand-blue/40' 
                        : 'bg-navy-800 text-slateText-muted'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-brand-blue" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Readiness Card at Sidebar Footer */}
        {hasOnboarded && (
          <div className="p-4 m-3 rounded-2xl bg-gradient-to-br from-navy-850 to-navy-800 border border-navy-700/80">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slateText-secondary flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-brand-cyan" />
                Readiness Score
              </span>
              <span className="text-xs font-mono font-bold text-brand-cyan">
                {metrics.readinessScore}%
              </span>
            </div>

            {/* Visual Bar */}
            <div className="w-full h-2 rounded-full bg-navy-950 overflow-hidden border border-navy-700">
              <div 
                className="h-full bg-gradient-to-r from-brand-blue via-brand-violet to-brand-cyan rounded-full transition-all duration-700"
                style={{ width: `${metrics.readinessScore}%` }}
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between text-[11px] text-slateText-muted">
              <span>{metrics.completedMilestonesCount} / {metrics.totalMilestones} Milestones</span>
              <span>{selectedCareer ? selectedCareer.title.split(' ')[0] : 'Role'}</span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
