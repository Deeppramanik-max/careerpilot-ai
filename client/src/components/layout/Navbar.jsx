import React from 'react';
import { 
  Compass, 
  Sparkles, 
  RefreshCw, 
  UserCheck, 
  Menu, 
  X,
  Target,
  Zap,
  Cpu
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';

export function Navbar({ onToggleMobileMenu, isMobileMenuOpen }) {
  const { 
    selectedCareer, 
    aiStatus, 
    hasOnboarded, 
    loadSampleProfile, 
    resetAllData,
    loading
  } = useCareer();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-navy-700/60 bg-navy-900/80 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Left: Mobile Toggle & Brand Logo */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onToggleMobileMenu}
            className="md:hidden p-2 rounded-lg text-slateText-secondary hover:text-white hover:bg-navy-800 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="flex items-center space-x-3 cursor-pointer">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue/20 via-brand-violet/20 to-brand-cyan/20 border border-brand-blue/30 shadow-glow-blue">
              <Compass className="w-5 h-5 text-brand-blue" />
              <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                  CareerPilot
                </span>
                <span className="text-xs px-1.5 py-0.5 rounded font-mono font-semibold bg-brand-blue/20 text-brand-blue border border-brand-blue/30">
                  AI
                </span>
              </div>
              <p className="hidden sm:block text-[11px] text-slateText-secondary font-medium tracking-wide">
                From Career Confusion to Career Clarity
              </p>
            </div>
          </div>
        </div>

        {/* Center: Active Career Track Indicator */}
        <div className="hidden lg:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-navy-850 border border-navy-700">
          <Target className="w-4 h-4 text-brand-violet" />
          <span className="text-xs text-slateText-muted">Active Track:</span>
          <span className="text-xs font-semibold text-white">
            {selectedCareer ? selectedCareer.title : 'No Career Selected'}
          </span>
        </div>

        {/* Right: AI Engine Status & Quick Actions */}
        <div className="flex items-center space-x-3">
          {/* AI Status Badge */}
          <div className={`hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
            aiStatus.isLiveAI 
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
              : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
          }`}>
            <span className={`w-2 h-2 rounded-full ${aiStatus.isLiveAI ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'}`} />
            <Cpu className="w-3.5 h-3.5" />
            <span>
              {aiStatus.isLiveAI 
                ? `AI: ${aiStatus.provider.toUpperCase()} (${aiStatus.model})`
                : 'Demo Mode: Benchmark Engine'}
            </span>
          </div>

          {/* Quick Demo Preload Button */}
          {!hasOnboarded && (
            <button
              onClick={loadSampleProfile}
              disabled={loading.recommendations}
              className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-brand-blue/15 hover:bg-brand-blue/25 text-brand-blue border border-brand-blue/30 transition-all hover:shadow-glow-blue"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{loading.recommendations ? 'Loading Demo...' : 'Load Demo Profile'}</span>
            </button>
          )}

          {/* Reset / Fresh Profile Button */}
          {hasOnboarded && (
            <button
              onClick={() => {
                if (window.confirm('Reset all profile data and restart from onboarding?')) {
                  resetAllData();
                }
              }}
              title="Reset profile and restart onboarding"
              className="flex items-center space-x-1 px-2.5 py-1.5 text-xs font-medium rounded-lg text-slateText-secondary hover:text-white bg-navy-800/80 hover:bg-navy-750 border border-navy-700 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}
        </div>

      </div>
    </header>
  );
}
