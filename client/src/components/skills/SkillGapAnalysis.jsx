import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  XCircle,
  BarChart3,
  ArrowRight,
  Sparkles,
  Target,
  Layers,
  Lightbulb,
  ChevronRight
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { useCareer } from '../../context/CareerContext';

export function SkillGapAnalysis() {
  const { skillGap, selectedCareer, setActiveView, loading } = useCareer();
  const [filterCategory, setFilterCategory] = useState('ALL');

  if (!selectedCareer) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center">
        <Target className="w-12 h-12 text-blue-500 mx-auto mb-3 opacity-60" />
        <h2 className="text-xl font-bold text-white">No Career Track Selected Yet</h2>
        <p className="text-xs text-slate-400 mt-1 mb-4">
          Please select a recommended career track first to inspect your tailored skill gap analysis.
        </p>
        <button
          onClick={() => setActiveView('careers')}
          className="px-5 py-2.5 rounded-full text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]"
        >
          View Career Recommendations
        </button>
      </div>
    );
  }

  const strengths = skillGap?.strengths || [];
  const improve = skillGap?.improve || [];
  const missing = skillGap?.missing || [];
  const allDetails = skillGap?.skillDetails || [];

  const levelToNumeric = (lvl) => {
    if (!lvl || lvl === 'None') return 0;
    if (lvl === 'Beginner') return 33;
    if (lvl === 'Intermediate') return 66;
    if (lvl === 'Advanced') return 100;
    return 0;
  };

  const chartData = allDetails.map(item => ({
    name: item.name.length > 18 ? item.name.slice(0, 16) + '...' : item.name,
    fullName: item.name,
    'Your Level': levelToNumeric(item.currentProficiency),
    'Target Level': levelToNumeric(item.targetProficiency),
  }));

  const filteredSkills = filterCategory === 'ALL'
    ? allDetails
    : filterCategory === 'STRENGTHS'
    ? strengths
    : filterCategory === 'IMPROVE'
    ? improve
    : missing;

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12 animate-fadeIn">

      {/* Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-6 rounded-3xl bg-[#111622] border border-white/[0.08] shadow-card">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 text-[11px] font-semibold uppercase tracking-wider mb-2">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Target Benchmark Comparison</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Skill Gap & Competency Matrix
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Benchmarking your evaluated proficiencies against target industry standards for <span className="text-white font-semibold">{selectedCareer.title}</span>.
          </p>
        </div>

        {/* Readiness Meter */}
        <div className="flex items-center space-x-4 bg-[#0E131E] p-4 rounded-2xl border border-white/[0.06] shrink-0">
          <div className="relative flex items-center justify-center w-14 h-14">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-[#1A2234]"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-cyan-400"
                strokeDasharray={`${skillGap?.readinessScore || 45}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-sm font-extrabold font-mono text-white">
              {skillGap?.readinessScore || 45}%
            </span>
          </div>
          <div>
            <span className="text-xs font-bold text-white block">Role Readiness</span>
            <span className="text-[11px] text-slate-400">Baseline Benchmark</span>
          </div>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        {/* Strengths Card */}
        <div
          onClick={() => setFilterCategory('STRENGTHS')}
          className={`p-5 rounded-3xl border cursor-pointer transition-all shadow-card ${
            filterCategory === 'STRENGTHS'
              ? 'bg-emerald-500/15 border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
              : 'bg-[#111622] border-white/[0.08] hover:border-white/20 hover:bg-[#141A28]'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4" />
              Verified Strengths
            </span>
            <span className="text-xl font-mono font-extrabold text-emerald-400">{strengths.length}</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            Skills meeting or exceeding the required benchmark proficiency.
          </p>
        </div>

        {/* Growth Areas Card */}
        <div
          onClick={() => setFilterCategory('IMPROVE')}
          className={`p-5 rounded-3xl border cursor-pointer transition-all shadow-card ${
            filterCategory === 'IMPROVE'
              ? 'bg-amber-500/15 border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
              : 'bg-[#111622] border-white/[0.08] hover:border-white/20 hover:bg-[#141A28]'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5 uppercase tracking-wider">
              <AlertCircle className="w-4 h-4" />
              Skills to Polish
            </span>
            <span className="text-xl font-mono font-extrabold text-amber-300">{improve.length}</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            Foundations present, but needs level-up to reach industry depth.
          </p>
        </div>

        {/* Missing Skills Card */}
        <div
          onClick={() => setFilterCategory('MISSING')}
          className={`p-5 rounded-3xl border cursor-pointer transition-all shadow-card ${
            filterCategory === 'MISSING'
              ? 'bg-rose-500/15 border-rose-500/50 shadow-[0_0_15px_rgba(244,63,94,0.2)]'
              : 'bg-[#111622] border-white/[0.08] hover:border-white/20 hover:bg-[#141A28]'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" />
              Missing Core Skills
            </span>
            <span className="text-xl font-mono font-extrabold text-rose-400">{missing.length}</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            Crucial requirements not yet covered in your existing skill set.
          </p>
        </div>

      </div>

      {/* Visual Comparison Chart */}
      <div className="p-6 rounded-3xl bg-[#111622] border border-white/[0.08] shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-blue-400" />
              Proficiency Benchmark Comparison (% Mastery)
            </h2>
            <p className="text-xs text-slate-400">
              Blue represents your evaluated proficiency vs Cyan representing required benchmark target.
            </p>
          </div>
          <div className="flex items-center space-x-3 text-xs">
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="w-3 h-3 rounded bg-blue-500 inline-block" /> Your Level
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="w-3 h-3 rounded bg-cyan-400 inline-block" /> Target Level
            </span>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
              <CartesianGrid strokeDasharray="2 2" stroke="#1E2738" />
              <XAxis
                dataKey="name"
                stroke="#64748B"
                fontSize={11}
                interval={0}
                angle={-20}
                textAnchor="end"
              />
              <YAxis stroke="#64748B" fontSize={11} domain={[0, 100]} ticks={[0, 33, 66, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0D1527',
                  borderColor: '#1E2F4C',
                  borderRadius: '12px',
                  fontSize: '12px',
                  color: '#F8FAFC'
                }}
                formatter={(val) => [`${val}%`, '']}
                labelFormatter={(label, payload) => payload[0]?.payload?.fullName || label}
              />
              <Bar dataKey="Your Level" fill="#3B82F6" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Target Level" fill="#06B6D4" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Filter Tabs & Detailed Skill List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            Detailed Breakdown & Learning Actions
          </h2>

          <div className="flex items-center space-x-1.5 bg-[#0E131E] p-1 rounded-full border border-white/[0.06] text-xs">
            {[
              { id: 'ALL', label: 'All Skills' },
              { id: 'STRENGTHS', label: 'Strengths' },
              { id: 'IMPROVE', label: 'Improve' },
              { id: 'MISSING', label: 'Missing' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilterCategory(tab.id)}
                className={`px-3 py-1.5 rounded-full font-semibold transition-colors ${
                  filterCategory === tab.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Cards Table */}
        <div className="space-y-2.5">
          {filteredSkills.map((skill) => {
            const isStrength = skill.gapScore === 0 && skill.currentProficiency !== 'None';
            const isImprove = skill.gapScore === 1;
            const isMissing = skill.gapScore >= 2 || skill.currentProficiency === 'None';

            return (
              <div
                key={skill.name}
                className="p-4 rounded-2xl bg-[#111622] border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-white/20 transition-all shadow-card"
              >
                {/* Left: Skill Name & Category */}
                <div className="md:w-1/3">
                  <div className="flex items-center space-x-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${
                      isStrength ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]' : isImprove ? 'bg-amber-400' : 'bg-rose-400'
                    }`} />
                    <h3 className="text-sm font-bold text-white">{skill.name}</h3>
                  </div>
                  <span className="text-[11px] text-slate-500 ml-4.5 block mt-0.5">
                    Category: {skill.category || 'Core'}
                  </span>
                </div>

                {/* Middle: Current vs Target Badge */}
                <div className="flex items-center space-x-3 text-xs">
                  <div className="px-3 py-1 rounded-full bg-[#0E131E] border border-white/[0.06] text-slate-400">
                    Current: <strong className={isStrength ? 'text-emerald-400' : isImprove ? 'text-amber-300' : 'text-slate-300'}>{skill.currentProficiency}</strong>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                  <div className="px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-400 font-semibold">
                    Target: {skill.targetProficiency}
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                    skill.priority === 'Critical'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      : skill.priority === 'High'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : 'bg-white/[0.05] text-slate-400'
                  }`}>
                    {skill.priority || 'Medium'} Priority
                  </span>
                </div>

                {/* Right: Action Suggestion */}
                <div className="md:w-1/3 text-xs text-slate-400 flex items-start gap-1.5 bg-[#0E131E] p-3 rounded-xl border border-white/[0.05]">
                  <Lightbulb className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{skill.action}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Navigation CTA */}
      <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/[0.06]">
        <p className="text-xs text-slate-400">
          Ready to bridge these gaps? The personalized roadmap structures your journey phase by phase.
        </p>
        <button
          onClick={() => setActiveView('roadmap')}
          className="flex items-center justify-center space-x-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all"
        >
          <span>Explore Your Phased Roadmap</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
