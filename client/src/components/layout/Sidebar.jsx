import React, { useRef } from 'react';
import {
  LayoutDashboard,
  Compass,
  BarChart3,
  Milestone,
  FolderGit2,
  Bot,
  UserCircle2,
  UploadCloud,
  Sparkles,
  ArrowRight,
  ChevronDown
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';

const NAV_MODULES = [
  { id: 'dashboard', label: 'Console Overview', icon: LayoutDashboard },
  { id: 'careers', label: 'Career Trajectories', icon: Compass },
  { id: 'skills', label: 'Skill Gap Matrix', icon: BarChart3 },
  { id: 'roadmap', label: 'Learning Roadmap', icon: Milestone },
  { id: 'projects', label: 'Project Blueprints', icon: FolderGit2 },
  { id: 'mentor', label: 'PilotBot AI Mentor', icon: Bot },
  { id: 'onboarding', label: 'Student Profile', icon: UserCircle2 },
];

export function Sidebar({ isMobileOpen, onCloseMobile }) {
  const { activeView, setActiveView, profile, hasOnboarded } = useCareer();
  const fileInputRef = useRef(null);

  const handleNavClick = (viewId) => {
    setActiveView(viewId);
    if (onCloseMobile) onCloseMobile();
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      alert(`Uploaded: "${file.name}"! PilotBot has parsed your resume/marksheet context.`);
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar Main Frame */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-40 w-64 border-r border-white/[0.06] bg-[#0A0D14] flex flex-col justify-between transition-transform duration-300 ease-in-out md:translate-x-0
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Top: Brand Header */}
        <div className="p-5 border-b border-white/[0.06]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-white block">
                CareerPilot AI
              </span>
              <span className="text-[11px] text-slate-400 font-medium">
                Welcome {profile?.name ? profile.name.split(' ')[0] : 'student User'}!
              </span>
            </div>
          </div>
        </div>

        {/* Center: Module Navigation Links */}
        <div className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 text-[10px] font-bold tracking-widest text-slate-500 uppercase">
            Modules
          </div>

          {NAV_MODULES.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`
                  w-full flex items-center justify-between px-3.5 py-2.5 rounded-full text-xs font-semibold transition-all duration-200 group
                  ${isActive
                    ? 'bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'}
                `}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                  }`} />
                  <span>{item.label}</span>
                </div>

                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse mr-1" />
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Widgets Matching Image 1 */}
        <div className="p-3 space-y-2.5 border-t border-white/[0.06] bg-[#0A0D14]/90">

          {/* Widget 1: Marksheet / Resume Upload Card */}
          <div className="p-3.5 rounded-2xl bg-[#111622] border border-white/[0.08] relative overflow-hidden group">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-xs font-bold text-white tracking-tight">Upload marksheet / resume</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Supported: JPG, PNG, PDF</p>
              </div>
              <UploadCloud className="w-4 h-4 text-emerald-400 opacity-80" />
            </div>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept=".pdf,.png,.jpg,.jpeg"
              className="hidden"
            />

            <button
              onClick={() => fileInputRef.current?.click()}
              className="mt-2.5 w-full py-1.5 px-3 rounded-lg text-xs font-bold bg-[#10B981] hover:bg-emerald-500 text-slate-950 transition-colors shadow-sm"
            >
              Upload
            </button>
          </div>

          {/* Widget 2: AIConsole Universal Assistant Card */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#121826] via-[#101420] to-[#141A29] border border-blue-500/20 relative overflow-hidden shadow-[0_0_20px_rgba(37,99,235,0.15)]">
            <div className="flex items-center space-x-2 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs font-bold text-white tracking-tight">AIConsole</span>
            </div>
            <p className="text-[10px] text-slate-400 leading-tight">Universal Student Assistant & Career Mentor</p>

            <button
              onClick={() => handleNavClick('mentor')}
              className="mt-2.5 w-full py-1.5 px-3 rounded-lg text-xs font-bold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white transition-all shadow-[0_0_12px_rgba(37,99,235,0.3)] flex items-center justify-center space-x-1"
            >
              <span>Ask anything</span>
              <ArrowRight className="w-3 h-3 text-cyan-300" />
            </button>
          </div>

        </div>

      </aside>
    </>
  );
}
