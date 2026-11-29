import React, { useState } from 'react';
import {
  Search,
  Bell,
  Menu,
  X,
  Compass,
  Sparkles,
  Cpu,
  Zap,
  RefreshCw,
  User,
  ChevronDown,
  Check
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';

export function Navbar({ onToggleMobileMenu, isMobileMenuOpen }) {
  const {
    profile,
    selectedCareer,
    aiStatus,
    hasOnboarded,
    loadSampleProfile,
    resetAllData,
    loading,
    setActiveView
  } = useCareer();

  const [searchQuery, setSearchQuery] = useState('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const studentName = profile?.name ? profile.name.split(' ')[0] : 'Student';

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const q = searchQuery.toLowerCase();
    if (q.includes('skill') || q.includes('gap')) setActiveView('skills');
    else if (q.includes('road') || q.includes('plan')) setActiveView('roadmap');
    else if (q.includes('proj') || q.includes('build')) setActiveView('projects');
    else if (q.includes('chat') || q.includes('mentor') || q.includes('bot')) setActiveView('mentor');
    else if (q.includes('profile') || q.includes('onboard')) setActiveView('onboarding');
    else setActiveView('careers');
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-40 w-full h-16 border-b border-white/[0.06] bg-[#0A0D14]/90 backdrop-blur-xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">

      {/* Left: Mobile Toggle & Greeting */}
      <div className="flex items-center space-x-3 sm:space-x-4">
        <button
          onClick={onToggleMobileMenu}
          className="md:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.05] transition-colors"
          aria-label="Toggle Navigation"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <div>
          <div className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
            <span>Hi, {studentName}</span>
            <span className="inline-block animate-wave">👋</span>
          </div>
          <p className="text-[11px] text-slate-400 hidden sm:block">
            {selectedCareer ? `Track: ${selectedCareer.title}` : 'Welcome to CareerPilot AI'}
          </p>
        </div>
      </div>

      {/* Center: Search Bar Pill */}
      <form
        onSubmit={handleSearchSubmit}
        className="hidden md:flex items-center flex-1 max-w-md mx-6"
      >
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search skills, career tracks, roadmaps, projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-full bg-[#121724] border border-white/[0.08] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/60 focus:bg-[#161D2E] transition-all shadow-inner"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </form>

      {/* Right Controls: AI Badge, Notification Bell & User Avatar */}
      <div className="flex items-center space-x-3">

        {/* AI Engine Status Pill */}
        <div className={`hidden sm:flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium border ${
          aiStatus.isLiveAI
            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
            : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
        }`}>
          <span className={`w-2 h-2 rounded-full ${aiStatus.isLiveAI ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
          <span>{aiStatus.isLiveAI ? `Live AI: ${aiStatus.provider.toUpperCase()}` : 'Deterministic Engine'}</span>
        </div>

        {/* Demo Profile Load */}
        {!hasOnboarded && (
          <button
            onClick={loadSampleProfile}
            disabled={loading.recommendations}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 border border-blue-500/30 transition-all shadow-[0_0_15px_rgba(37,99,235,0.2)]"
          >
            <Zap className="w-3.5 h-3.5 text-blue-400" />
            <span>{loading.recommendations ? 'Loading...' : 'Demo Profile'}</span>
          </button>
        )}

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(prev => !prev)}
            className="relative p-2.5 rounded-full bg-[#121724] hover:bg-[#182030] text-slate-300 hover:text-white border border-white/[0.07] transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-[#111622] border border-white/[0.08] shadow-2xl p-3 z-50 animate-fadeIn">
              <div className="flex items-center justify-between pb-2 border-b border-white/[0.06] mb-2 text-xs font-bold text-white">
                <span>Notifications</span>
                <span className="text-[10px] text-emerald-400 font-mono">Live</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-2 rounded-xl bg-white/[0.03] text-slate-300">
                  🎯 New Milestone Unlocked: Complete Phase 1 foundational topics.
                </div>
                <div className="p-2 rounded-xl bg-white/[0.03] text-slate-300">
                  🤖 PilotBot AI Mentor is standing by with tailored feedback.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar with Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(prev => !prev)}
            className="flex items-center space-x-2 p-1 pl-1.5 pr-2 rounded-full bg-[#121724] hover:bg-[#182030] border border-white/[0.08] transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 flex items-center justify-center text-white font-bold text-xs shadow-sm">
              {profile?.name ? profile.name.charAt(0).toUpperCase() : 'S'}
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-[#111622] border border-white/[0.08] shadow-2xl p-2 z-50 animate-fadeIn">
              <div className="px-3 py-2 border-b border-white/[0.06] mb-1">
                <p className="text-xs font-bold text-white">{profile?.name || 'Student User'}</p>
                <p className="text-[10px] text-slate-400">{profile?.degree || 'Computer Science'}</p>
              </div>

              <button
                onClick={() => { setActiveView('onboarding'); setShowProfileMenu(false); }}
                className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-white/[0.05] transition-colors"
              >
                Edit Student Profile
              </button>

              <button
                onClick={() => {
                  setShowProfileMenu(false);
                  if (window.confirm('Reset all progress and restart onboarding?')) {
                    resetAllData();
                  }
                }}
                className="w-full text-left px-3 py-2 rounded-xl text-xs text-rose-400 hover:bg-rose-500/10 transition-colors"
              >
                Reset All Progress
              </button>
            </div>
          )}
        </div>

      </div>

    </header>
  );
}
