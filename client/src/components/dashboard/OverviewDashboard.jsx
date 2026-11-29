import React from 'react';
import {
  Sparkles,
  Target,
  Clock,
  TrendingUp,
  Bot,
  FolderGit2,
  Layers,
  CheckCircle2,
  ArrowRight,
  Award,
  Video,
  FileCheck2,
  ChevronRight,
  RefreshCw,
  Compass,
  Star,
  Zap,
  Gem
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip
} from 'recharts';
import { useCareer } from '../../context/CareerContext';

export function OverviewDashboard() {
  const {
    profile,
    selectedCareer,
    skillGap,
    roadmap,
    completedMilestones,
    getProgressMetrics,
    setActiveView,
    hasOnboarded,
    loadSampleProfile,
    loading
  } = useCareer();

  const metrics = getProgressMetrics();
  const studentName = profile?.name ? profile.name.split(' ')[0] : 'Student';
  const targetCareerTitle = selectedCareer?.title || 'Frontend Developer';

  // Radar data matching Image 1's Micromodules radar
  const radarData = [
    { subject: 'Versioning / Git', student: 75, target: 85 },
    { subject: 'Architecture', student: 60, target: 90 },
    { subject: 'State Mgmt', student: 70, target: 80 },
    { subject: 'Sprint Pace', student: 85, target: 85 },
    { subject: 'API & Async', student: 65, target: 90 },
    { subject: 'Time Control', student: 80, target: 80 },
    { subject: 'Testing', student: 50, target: 75 },
    { subject: 'UI / UX Polish', student: 90, target: 90 },
  ];

  // Sparkline data for Portfolio Builder (Green wave)
  const greenSparkline = [
    { v: 10 }, { v: 18 }, { v: 14 }, { v: 22 }, { v: 12 }, { v: 28 },
    { v: 35 }, { v: 24 }, { v: 40 }, { v: 30 }, { v: 38 }, { v: 42 }
  ];

  // Sparkline data for Average Daily Duration (Blue wave)
  const blueSparkline = [
    { v: 15 }, { v: 22 }, { v: 18 }, { v: 30 }, { v: 25 }, { v: 38 },
    { v: 32 }, { v: 45 }, { v: 36 }, { v: 48 }, { v: 40 }, { v: 50 }
  ];

  // SVG Gauge calculations (semi-circle arc)
  const score = metrics.readinessScore || 72;
  // Needle angle from -90 to +90 degrees
  const needleAngle = -90 + (score / 100) * 180;

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12 animate-fadeIn">

      {/* Top Banner Tagline Matching Image 1 */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-400 bg-clip-text text-transparent">
          CareerPilot — An interactive universe of learning tracks, mentoring, and evolution.
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">
          Unlock a connected realm of learning, progress, and future-ready intelligence.
        </p>
      </div>

      {/* Career Path Strip Matching Image 2 */}
      <div className="p-4 rounded-2xl bg-[#111622] border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center justify-between text-xs font-bold text-white mb-2">
            <span className="text-slate-400 uppercase tracking-wider text-[11px]">Career Path</span>
            <button
              onClick={() => setActiveView('careers')}
              className="text-xs text-blue-400 hover:text-blue-300 transition-colors font-medium"
            >
              Change Track →
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-slate-300 shrink-0">
              Current: <strong className="text-white">{profile?.year || 'Junior Student'}</strong>
            </span>

            {/* Segmented Progress Line */}
            <div className="flex-1 flex items-center space-x-1.5 px-2">
              {[1, 2, 3, 4, 5, 6, 7].map((seg) => {
                const filled = seg <= Math.ceil((score / 100) * 7);
                return (
                  <div
                    key={seg}
                    className={`h-1.5 flex-1 rounded-full transition-all ${
                      filled
                        ? 'bg-gradient-to-r from-emerald-400 to-cyan-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]'
                        : 'bg-white/[0.08]'
                    }`}
                  />
                );
              })}
            </div>

            <span className="text-xs font-semibold text-slate-300 shrink-0">
              To be: <strong className="text-cyan-300">{targetCareerTitle}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main 6-Card Dashboard Grid Matching Image 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

        {/* CARD 1: Readiness Gauge Meter (styled like BMI in Image 1) */}
        <div className="p-5 rounded-3xl bg-[#111622] border border-white/[0.08] flex flex-col justify-between shadow-card relative overflow-hidden">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            <span>Career Readiness</span>
            <span className="text-emerald-400 font-mono">Live KPI</span>
          </div>

          <div className="relative flex flex-col items-center justify-center my-auto py-2">
            <svg viewBox="0 0 200 120" className="w-56 h-36">
              <defs>
                <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="35%" stopColor="#10B981" />
                  <stop offset="70%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#EF4444" />
                </linearGradient>
              </defs>
              {/* Background Arc */}
              <path
                d="M 25 105 A 75 75 0 0 1 175 105"
                fill="none"
                stroke="#1B2234"
                strokeWidth="14"
                strokeLinecap="round"
              />
              {/* Colored Gauge Arc */}
              <path
                d="M 25 105 A 75 75 0 0 1 175 105"
                fill="none"
                stroke="url(#gaugeGrad)"
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray="235"
                strokeDashoffset="0"
              />
              {/* Needle Indicator */}
              <g transform={`rotate(${needleAngle}, 100, 105)`}>
                <line x1="100" y1="105" x2="35" y2="105" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
                <circle cx="100" cy="105" r="6" fill="#0A0D14" stroke="#FFFFFF" strokeWidth="2.5" />
              </g>
            </svg>

            <div className="text-center -mt-6">
              <span className="text-3xl font-extrabold text-white font-mono tracking-tight block">
                {score}%
              </span>
              <span className="text-xs font-semibold text-emerald-400">
                {score >= 70 ? 'Optimal Readiness' : 'On Track'}
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-400">
            <span>Target: 100% Industry Ready</span>
            <button onClick={() => setActiveView('skills')} className="text-blue-400 hover:underline">
              Inspect gaps →
            </button>
          </div>
        </div>

        {/* CARD 2: Portfolio Builder (styled like Portfolio Builder in Image 1) */}
        <div className="p-5 rounded-3xl bg-[#111622] border border-white/[0.08] flex flex-col justify-between shadow-card relative overflow-hidden">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            <span>Portfolio Builder</span>
            <span className="text-slate-500">• • •</span>
          </div>

          <div className="my-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight block">
              {metrics.totalLearningHoursLogged || 11} hr 12 min
            </span>
            <span className="text-xs text-slate-400">Dedicated Project Execution</span>
          </div>

          {/* Glowing Green Area Chart */}
          <div className="h-28 w-full -mb-3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={greenSparkline} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="greenWave" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#10B981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="v"
                  stroke="#10B981"
                  strokeWidth={2.5}
                  fill="url(#greenWave)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-400">
            <span>3 Project Blueprints Available</span>
            <button onClick={() => setActiveView('projects')} className="text-emerald-400 hover:underline font-medium">
              View briefs →
            </button>
          </div>
        </div>

        {/* CARD 3: Today's Sparks (styled like Today's Sparks in Image 1) */}
        <div className="p-5 rounded-3xl bg-[#111622] border border-white/[0.08] flex flex-col justify-between shadow-card relative overflow-hidden">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            <span>Today's Sparks</span>
            <span className="text-slate-500">• • •</span>
          </div>

          <div>
            <span className="text-[11px] text-slate-400">Active Learning Track</span>
            <h3 className="text-lg font-bold text-white tracking-tight">{targetCareerTitle}</h3>

            <div className="flex items-center justify-between text-xs font-semibold mt-2 mb-1.5">
              <span className="text-slate-300">Milestone Velocity: <strong className="text-cyan-300">{metrics.roadmapPercentage}%</strong></span>
              <span className="text-slate-400 font-mono">{metrics.completedMilestonesCount} done</span>
            </div>

            {/* Segmented Color Bar Matching Image 1 */}
            <div className="w-full h-3 rounded-full overflow-hidden flex bg-[#161D2E] border border-white/[0.06] p-0.5 space-x-1">
              <div className="bg-[#1E40AF] h-full rounded-l-full" style={{ width: '38%' }} />
              <div className="bg-[#2563EB] h-full" style={{ width: '18%' }} />
              <div className="bg-[#06B6D4] h-full" style={{ width: '18%' }} />
              <div className="bg-[#10B981] h-full rounded-r-full" style={{ width: '26%' }} />
            </div>

            {/* Breakdown Legend */}
            <div className="grid grid-cols-2 gap-x-2 gap-y-1 mt-3 text-[11px] text-slate-400 font-medium">
              <div className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded bg-[#1E40AF]" />
                <span>Foundations</span>
                <span className="ml-auto font-mono text-slate-500">38%</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded bg-[#2563EB]" />
                <span>Core JS/React</span>
                <span className="ml-auto font-mono text-slate-500">18%</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded bg-[#06B6D4]" />
                <span>API & State</span>
                <span className="ml-auto font-mono text-slate-500">18%</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded bg-[#10B981]" />
                <span>Projects</span>
                <span className="ml-auto font-mono text-slate-500">26%</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-400 mt-2">
            <span>Updated with live roadmap</span>
            <button onClick={() => setActiveView('roadmap')} className="text-cyan-400 hover:underline">
              Open roadmap →
            </button>
          </div>
        </div>

        {/* CARD 4: Roadmap 3 Progress Rings (styled like Roadmap in Image 1) */}
        <div className="p-5 rounded-3xl bg-[#111622] border border-white/[0.08] flex flex-col justify-between shadow-card relative overflow-hidden">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            <span>Roadmap</span>
            <div className="flex items-center space-x-1.5">
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/[0.06] text-slate-300">Phase 1</span>
              <RefreshCw className="w-3.5 h-3.5 text-slate-500 cursor-pointer" />
            </div>
          </div>

          {/* 3 Rings: Silver, Diamond, Gold */}
          <div className="grid grid-cols-3 gap-2 py-4 text-center my-auto">
            {/* Ring 1: Silver */}
            <div className="flex flex-col items-center">
              <div className="relative w-16 h-16 rounded-full flex items-center justify-center border-4 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)] bg-[#121826]">
                <Star className="w-5 h-5 text-blue-400 fill-blue-400" />
              </div>
              <span className="text-xs font-bold text-white mt-2 block">Silver</span>
              <span className="text-[10px] text-slate-500 font-mono">30 Day</span>
            </div>

            {/* Ring 2: Diamond */}
            <div className="flex flex-col items-center">
              <div className="relative w-16 h-16 rounded-full flex items-center justify-center border-4 border-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.3)] bg-[#121826]">
                <Gem className="w-5 h-5 text-fuchsia-400" />
              </div>
              <span className="text-xs font-bold text-white mt-2 block">Diamond</span>
              <span className="text-[10px] text-slate-500 font-mono">60 Day</span>
            </div>

            {/* Ring 3: Gold */}
            <div className="flex flex-col items-center">
              <div className="relative w-16 h-16 rounded-full flex items-center justify-center border-4 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.3)] bg-[#121826]">
                <Award className="w-5 h-5 text-amber-400" />
              </div>
              <span className="text-xs font-bold text-white mt-2 block">Gold</span>
              <span className="text-[10px] text-slate-500 font-mono">90 Day</span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-400">
            <span>{metrics.completedMilestonesCount} milestones verified</span>
            <button onClick={() => setActiveView('roadmap')} className="text-blue-400 hover:underline">
              Track journey →
            </button>
          </div>
        </div>

        {/* CARD 5: Average Daily Duration (styled like Average Daily Duration in Image 1) */}
        <div className="p-5 rounded-3xl bg-[#111622] border border-white/[0.08] flex flex-col justify-between shadow-card relative overflow-hidden">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            <span>Average Daily Duration</span>
            <span className="text-slate-500">• • •</span>
          </div>

          <div className="my-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight block">
              2 hr 12 min
            </span>
            <span className="text-xs text-slate-400">Consistent Learning Velocity</span>
          </div>

          {/* Glowing Blue Area Chart */}
          <div className="h-28 w-full -mb-3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={blueSparkline} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="blueWave" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="v"
                  stroke="#3B82F6"
                  strokeWidth={2.5}
                  fill="url(#blueWave)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-400">
            <span>Calibrated at {metrics.weeklyHours} hrs/wk</span>
            <span className="text-cyan-400">Optimal Pace</span>
          </div>
        </div>

        {/* CARD 6: Micromodules Skill Matrix Radar (styled like Micromodules in Image 1) */}
        <div className="p-5 rounded-3xl bg-[#111622] border border-white/[0.08] flex flex-col justify-between shadow-card relative overflow-hidden">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
            <span>Micromodules & Skill Matrix</span>
            <span className="text-slate-500">• • •</span>
          </div>

          <div className="h-56 w-full -my-2">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="68%" data={radarData}>
                <PolarGrid stroke="#1E2738" strokeDasharray="2 2" />
                <PolarAngleAxis dataKey="subject" stroke="#64748B" fontSize={9} tickLine={false} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#334155" fontSize={8} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0D1527',
                    borderColor: '#1E2F4C',
                    borderRadius: '12px',
                    fontSize: '11px',
                    color: '#F8FAFC'
                  }}
                />
                <Radar name="Target" dataKey="target" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
                <Radar name="Student" dataKey="student" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-400">
            <div className="flex items-center space-x-3">
              <span className="flex items-center gap-1 text-blue-400">
                <span className="w-2 h-2 rounded-full bg-blue-500" /> Student
              </span>
              <span className="flex items-center gap-1 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> Target
              </span>
            </div>
            <button onClick={() => setActiveView('skills')} className="text-slate-300 hover:text-white">
              Details →
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Row: CERE-CORE AI Suite Matching Image 1 */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Pilot-Core Intelligent Suite
          </h2>
          <span className="text-xs text-blue-400 font-semibold cursor-pointer" onClick={() => setActiveView('mentor')}>
            AI Tutor ▾
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          {/* Tool 1: AI TutorBot */}
          <div
            onClick={() => setActiveView('mentor')}
            className="p-4 rounded-2xl bg-[#111622] hover:bg-[#151C2C] border border-white/[0.08] hover:border-blue-500/40 cursor-pointer transition-all flex items-start space-x-3 group"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 group-hover:scale-105 transition-transform">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors">
                AI TutorBot (PilotBot)
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                Conversational career mentoring + personalized roadmap guidance.
              </p>
            </div>
          </div>

          {/* Tool 2: MockView AI */}
          <div
            onClick={() => setActiveView('mentor')}
            className="p-4 rounded-2xl bg-[#111622] hover:bg-[#151C2C] border border-white/[0.08] hover:border-cyan-500/40 cursor-pointer transition-all flex items-start space-x-3 group"
          >
            <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 group-hover:scale-105 transition-transform">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                MockView AI
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                Simulated technical interviews with real-time feedback & scoring.
              </p>
            </div>
          </div>

          {/* Tool 3: ProjectForge / CertifyNow */}
          <div
            onClick={() => setActiveView('projects')}
            className="p-4 rounded-2xl bg-[#111622] hover:bg-[#151C2C] border border-white/[0.08] hover:border-blue-500/40 cursor-pointer transition-all flex items-start space-x-3 group"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0 group-hover:scale-105 transition-transform">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white group-hover:text-blue-300 transition-colors">
                ProjectForge & Certify
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                Track readiness milestones and resume-ready deliverables.
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
