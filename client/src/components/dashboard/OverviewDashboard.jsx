import React from 'react';
import { 
  Sparkles, 
  Target, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  TrendingUp, 
  Award, 
  BookOpen, 
  FolderGit2, 
  Compass, 
  Zap,
  BarChart3,
  Bot
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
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

  if (!hasOnboarded) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center">
        <div className="w-16 h-16 rounded-2xl bg-brand-blue/15 border border-brand-blue/30 flex items-center justify-center mx-auto mb-4 text-brand-blue shadow-glow-blue">
          <Compass className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Welcome to CareerPilot AI
        </h1>
        <p className="mt-2 text-sm text-slateText-secondary max-w-md mx-auto">
          From Career Confusion to Career Clarity. Begin your student onboarding to discover optimal tech career tracks and tailored learning roadmaps.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => setActiveView('onboarding')}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold text-sm bg-brand-blue hover:bg-blue-600 text-white shadow-glow-blue transition-all"
          >
            Start Student Onboarding
          </button>
          <button
            onClick={loadSampleProfile}
            disabled={loading.recommendations}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-semibold text-sm bg-navy-800 hover:bg-navy-750 text-slateText-primary border border-navy-700 transition-colors"
          >
            Load Demo Profile (Instant Preview)
          </button>
        </div>
      </div>
    );
  }

  const metrics = getProgressMetrics();

  // Find next upcoming milestone
  let nextMilestone = null;
  if (roadmap && roadmap.phases) {
    for (const phase of roadmap.phases) {
      for (const m of (phase.milestones || [])) {
        if (!completedMilestones.includes(m.id)) {
          nextMilestone = { ...m, phaseTitle: phase.title };
          break;
        }
      }
      if (nextMilestone) break;
    }
  }

  // Simulated cumulative learning hours curve based on milestone velocity
  const progressTrendData = [
    { name: 'Start', hours: 0, readiness: skillGap?.readinessScore || 40 },
    { name: 'Phase 1', hours: Math.min(metrics.totalLearningHoursLogged, 15), readiness: Math.min(metrics.readinessScore, 55) },
    { name: 'Phase 2', hours: Math.min(metrics.totalLearningHoursLogged, 35), readiness: Math.min(metrics.readinessScore, 70) },
    { name: 'Current', hours: metrics.totalLearningHoursLogged, readiness: metrics.readinessScore },
  ];

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 sm:px-6 space-y-6">
      
      {/* Welcome Banner */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-navy-850 via-navy-800 to-navy-850 border border-navy-700/80 shadow-card">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-brand-blue/15 text-brand-blue border border-brand-blue/30 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Career Flight Console</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Welcome back, {profile.name || 'Student'}!
            </h1>
            <p className="text-xs sm:text-sm text-slateText-secondary max-w-xl">
              Target Track: <strong className="text-white">{selectedCareer?.title || 'Tech Career'}</strong>. You are currently at <strong className="text-brand-cyan">{metrics.readinessScore}%</strong> readiness for entry-level opportunities.
            </p>
          </div>

          {/* Readiness Score Big Widget */}
          <div className="flex items-center space-x-4 bg-navy-900/90 p-4 rounded-2xl border border-navy-700/80 shadow-sm shrink-0">
            <div className="relative flex items-center justify-center w-16 h-16">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-navy-950"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-brand-cyan"
                  strokeDasharray={`${metrics.readinessScore}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="absolute text-base font-extrabold font-mono text-white">
                {metrics.readinessScore}%
              </span>
            </div>
            <div>
              <span className="text-xs font-bold text-white uppercase tracking-wider block">
                Career Readiness
              </span>
              <span className="text-[11px] text-slateText-muted">
                {metrics.completedMilestonesCount} of {metrics.totalMilestones} Milestones done
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="glass-panel p-4 rounded-2xl border border-navy-700/80">
          <div className="flex items-center justify-between text-xs text-slateText-secondary mb-1">
            <span>Roadmap Progress</span>
            <Target className="w-4 h-4 text-brand-blue" />
          </div>
          <div className="text-2xl font-extrabold font-mono text-white">
            {metrics.roadmapPercentage}%
          </div>
          <div className="w-full h-1.5 rounded-full bg-navy-950 mt-2 overflow-hidden">
            <div 
              className="h-full bg-brand-blue rounded-full" 
              style={{ width: `${metrics.roadmapPercentage}%` }} 
            />
          </div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-navy-700/80">
          <div className="flex items-center justify-between text-xs text-slateText-secondary mb-1">
            <span>Verified Strengths</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold font-mono text-emerald-400">
            {metrics.strengthsCount}
          </div>
          <span className="text-[11px] text-slateText-muted mt-1 block">
            Skills meeting role standard
          </span>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-navy-700/80">
          <div className="flex items-center justify-between text-xs text-slateText-secondary mb-1">
            <span>Skills Remaining</span>
            <TrendingUp className="w-4 h-4 text-amber-300" />
          </div>
          <div className="text-2xl font-extrabold font-mono text-amber-300">
            {metrics.skillsRemaining}
          </div>
          <span className="text-[11px] text-slateText-muted mt-1 block">
            Targeted in active roadmap
          </span>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-navy-700/80">
          <div className="flex items-center justify-between text-xs text-slateText-secondary mb-1">
            <span>Logged Hours</span>
            <Clock className="w-4 h-4 text-brand-violet" />
          </div>
          <div className="text-2xl font-extrabold font-mono text-brand-violet">
            {metrics.totalLearningHoursLogged} hrs
          </div>
          <span className="text-[11px] text-slateText-muted mt-1 block">
            At {metrics.weeklyHours} hrs/wk planned pace
          </span>
        </div>

      </div>

      {/* Main Grid: Recommended Next Action + Readiness Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Next Action & Upcoming Milestone (1 col) */}
        <div className="space-y-4">
          
          {/* Action Card */}
          <div className="glass-panel p-5 rounded-2xl border border-brand-blue/30 shadow-glow-blue space-y-3">
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-brand-blue">
              <Zap className="w-4 h-4" />
              <span>Recommended Next Action</span>
            </div>

            {nextMilestone ? (
              <div className="space-y-2">
                <span className="text-[10px] text-slateText-muted uppercase tracking-wider block">
                  {nextMilestone.phaseTitle}
                </span>
                <h3 className="text-base font-bold text-white">
                  {nextMilestone.title}
                </h3>
                <p className="text-xs text-slateText-secondary">
                  Complete this milestone in your roadmap to increase your Career Readiness score.
                </p>
                <button
                  onClick={() => setActiveView('roadmap')}
                  className="w-full mt-2 py-2 px-3 rounded-xl text-xs font-bold text-white bg-brand-blue hover:bg-blue-600 flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <span>Go to Milestone</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="text-xs text-slateText-secondary">
                🎉 Incredible work! You have completed all milestones for this career track.
              </div>
            )}
          </div>

          {/* Quick PilotBot Assistant Promo */}
          <div className="glass-panel p-5 rounded-2xl border border-navy-700/80 space-y-3">
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-brand-violet">
              <Bot className="w-4 h-4" />
              <span>AI Career Mentor (PilotBot)</span>
            </div>
            <p className="text-xs text-slateText-secondary">
              Have doubts about interview questions, resume bullets, or choosing frameworks? PilotBot is grounded on your active track.
            </p>
            <button
              onClick={() => setActiveView('mentor')}
              className="w-full py-2 px-3 rounded-xl text-xs font-bold text-white bg-navy-800 hover:bg-navy-750 border border-navy-700 flex items-center justify-center space-x-1.5 transition-colors"
            >
              <span>Ask PilotBot</span>
              <ArrowRight className="w-3.5 h-3.5 text-brand-violet" />
            </button>
          </div>

        </div>

        {/* Readiness & Hours Progress Trend Chart (2 cols) */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-navy-700/80 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-brand-cyan" />
                Career Preparation Trajectory
              </h2>
              <p className="text-xs text-slateText-secondary">
                Tracking career readiness expansion as milestones are checked off.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-brand-cyan px-2.5 py-1 rounded-lg bg-brand-cyan/10 border border-brand-cyan/30">
              Active Velocity
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progressTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="readinessGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2F4C" opacity={0.4} />
                <XAxis dataKey="name" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0D1527', 
                    borderColor: '#1E2F4C', 
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#F8FAFC'
                  }}
                  formatter={(val) => [`${val}%`, 'Readiness']}
                />
                <Area 
                  type="monotone" 
                  dataKey="readiness" 
                  stroke="#3B82F6" 
                  strokeWidth={2.5}
                  fillOpacity={1} 
                  fill="url(#readinessGrad)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 pt-3 border-t border-navy-700/60 flex items-center justify-between text-xs text-slateText-muted">
            <span>Baseline: {skillGap?.readinessScore || 40}%</span>
            <span>Current: {metrics.readinessScore}%</span>
            <span>Target: 100% Industry Ready</span>
          </div>
        </div>

      </div>

    </div>
  );
}
