import React from 'react';
import {
  Compass,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  DollarSign,
  Clock,
  Sparkles,
  Check,
  Target,
  Layers,
  ChevronRight
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';

export function CareerRecommendations() {
  const {
    recommendations,
    selectedCareer,
    selectCareer,
    setActiveView,
    loading,
    aiStatus,
    profile
  } = useCareer();

  const handleSelectTrack = async (career) => {
    await selectCareer(career);
    setActiveView('skills');
  };

  const studentName = profile?.name ? profile.name.trim() : 'Student';

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12 animate-fadeIn">

      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-[#111622] border border-white/[0.08] shadow-card">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/30 text-[11px] font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3 h-3" />
            <span>AI Career Matchmaker</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Personalised Career Trajectories
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Grounded in active student profile for <span className="text-white font-medium">{studentName}</span> ({profile?.degree || 'Computer Science'}, {profile?.year || '3rd Year'}).
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs text-slate-400 bg-[#0E131E] px-4 py-2.5 rounded-2xl border border-white/[0.06]">
          <Target className="w-4 h-4 text-cyan-400" />
          <span>Select any track to auto-generate customized skill-gap benchmarks.</span>
        </div>
      </div>

      {/* Recommendations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {recommendations.map((career, idx) => {
          const isSelected = selectedCareer?.id === career.id;

          return (
            <div
              key={career.id || idx}
              className={`
                p-6 rounded-3xl transition-all duration-300 relative flex flex-col justify-between border shadow-card
                ${isSelected
                  ? 'border-blue-500/80 bg-[#141A28] shadow-[0_0_25px_rgba(37,99,235,0.25)]'
                  : 'bg-[#111622] border-white/[0.08] hover:border-white/20 hover:bg-[#141A28]/80'}
              `}
            >
              <div>
                {/* Header Title & Match Score */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">
                      Rank #{idx + 1} Trajectory
                    </span>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2 mt-0.5">
                      {career.title}
                      {isSelected && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          Active Selection
                        </span>
                      )}
                    </h2>
                  </div>

                  {/* Suitability Score */}
                  <div className="flex flex-col items-end">
                    <span className="text-2xl font-extrabold font-mono text-cyan-400">
                      {career.suitabilityScore}%
                    </span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider">
                      Match Fit
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {career.description}
                </p>

                {/* Market & Compensation Badges */}
                <div className="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-2xl bg-[#0E131E] border border-white/[0.06] mb-4 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 block">Market Demand</span>
                    <span className="font-semibold text-emerald-400 flex items-center gap-1 mt-0.5">
                      <TrendingUp className="w-3 h-3" />
                      {career.marketOutlook || 'High Demand'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Target Salary</span>
                    <span className="font-semibold text-white flex items-center gap-1 mt-0.5">
                      <DollarSign className="w-3 h-3 text-cyan-400" />
                      {career.avgSalary || '$80k - $120k'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Prep Duration</span>
                    <span className="font-semibold text-white flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3 text-blue-400" />
                      {career.estimatedPrepTime || '4 - 6 months'}
                    </span>
                  </div>
                </div>

                {/* Why It Matches You */}
                <div className="mb-4">
                  <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1.5 mb-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                    Why this matches your profile
                  </h3>
                  <p className="text-xs text-slate-400 leading-normal bg-[#0E131E] p-3 rounded-xl border border-white/[0.05]">
                    {career.whyMatch}
                  </p>
                </div>

                {/* Skills Overlap Matrix */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                    <span className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1 mb-1.5">
                      <CheckCircle className="w-3 h-3" />
                      Existing Strengths
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {(career.relevantExistingSkills || []).map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded text-[10px] bg-[#0A0D14] text-emerald-300 font-mono">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20">
                    <span className="text-[11px] font-semibold text-amber-300 flex items-center gap-1 mb-1.5">
                      <AlertTriangle className="w-3 h-3" />
                      Skills to Acquire
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {(career.skillsToImprove || []).map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded text-[10px] bg-[#0A0D14] text-amber-200 font-mono">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Potential Challenges */}
                <div className="text-[11px] text-slate-400 flex items-start gap-1.5 mb-4">
                  <AlertTriangle className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                  <span><strong className="text-slate-300">Primary Challenge:</strong> {career.potentialChallenges}</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  First Step: <span className="text-slate-300 font-medium">{career.suggestedFirstStep?.slice(0, 32)}...</span>
                </span>

                <button
                  onClick={() => handleSelectTrack(career)}
                  className={`
                    flex items-center space-x-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all
                    ${isSelected
                      ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:bg-blue-500'
                      : 'bg-[#182030] text-slate-200 hover:text-white hover:bg-blue-600 border border-white/[0.08]'}
                  `}
                >
                  <span>{isSelected ? 'View Skill Gap' : 'Select Track & Analyze'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Disclaimers & Explainability Footnote */}
      <div className="p-4 rounded-2xl bg-[#111622] border border-white/[0.06] text-[11px] text-slate-400 leading-relaxed">
        ℹ️ <strong>Explainability Notice:</strong> Suitability scores reflect transparent heuristic alignment comparing your evaluated skill levels and degree discipline against tech industry requirements.
      </div>

    </div>
  );
}
