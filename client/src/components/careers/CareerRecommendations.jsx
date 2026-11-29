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

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 sm:px-6 space-y-6">
      
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-navy-850 via-navy-800 to-navy-850 border border-navy-700/80">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-brand-blue/15 text-brand-blue border border-brand-blue/30 text-[11px] font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3 h-3" />
            <span>AI Career Matchmaker</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Personalised Career Recommendations
          </h1>
          <p className="text-xs sm:text-sm text-slateText-secondary mt-1">
            Grounded in your profile for <span className="text-white font-medium">{profile.name || 'Student'}</span> ({profile.degree || 'Computer Science'}, {profile.year || '3rd Year'}).
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs text-slateText-muted bg-navy-900/80 px-3 py-2 rounded-xl border border-navy-700">
          <Target className="w-4 h-4 text-brand-violet" />
          <span>Select any track to generate tailored gap analysis and milestones.</span>
        </div>
      </div>

      {/* Recommendations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {recommendations.map((career, idx) => {
          const isSelected = selectedCareer?.id === career.id;

          return (
            <div
              key={career.id || idx}
              className={`
                glass-panel rounded-2xl p-6 transition-all duration-300 relative flex flex-col justify-between border
                ${isSelected 
                  ? 'border-brand-blue shadow-glow-blue bg-navy-800/90' 
                  : 'hover:border-navy-600 hover:bg-navy-800/60'}
              `}
            >
              {/* Card Header: Title & Suitability Score */}
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slateText-muted">
                      Rank #{idx + 1} Recommendation
                    </span>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2 mt-0.5">
                      {career.title}
                      {isSelected && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-brand-blue/20 text-brand-blue border border-brand-blue/30">
                          Active Selection
                        </span>
                      )}
                    </h2>
                  </div>

                  {/* Suitability Score Gauge */}
                  <div className="flex flex-col items-end">
                    <div className="flex items-baseline space-x-1">
                      <span className="text-2xl font-extrabold font-mono text-brand-cyan">
                        {career.suitabilityScore}%
                      </span>
                    </div>
                    <span className="text-[10px] text-slateText-muted uppercase tracking-wider">
                      Suitability Fit
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slateText-secondary leading-relaxed mb-4">
                  {career.description}
                </p>

                {/* Market & Compensation Badges */}
                <div className="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-xl bg-navy-900/80 border border-navy-700/60 mb-4 text-xs">
                  <div>
                    <span className="text-[10px] text-slateText-muted block">Market Demand</span>
                    <span className="font-semibold text-emerald-400 flex items-center gap-1 mt-0.5">
                      <TrendingUp className="w-3 h-3" />
                      {career.marketOutlook || 'High Demand'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slateText-muted block">Target Salary</span>
                    <span className="font-semibold text-slateText-primary flex items-center gap-1 mt-0.5">
                      <DollarSign className="w-3 h-3 text-brand-cyan" />
                      {career.avgSalary || '$80k - $120k'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slateText-muted block">Prep Duration</span>
                    <span className="font-semibold text-slateText-primary flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3 text-brand-violet" />
                      {career.estimatedPrepTime || '4 - 6 months'}
                    </span>
                  </div>
                </div>

                {/* Why It Matches You */}
                <div className="mb-4">
                  <h3 className="text-xs font-bold text-slateText-primary uppercase tracking-wide flex items-center gap-1.5 mb-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-brand-blue" />
                    Why this matches your profile
                  </h3>
                  <p className="text-xs text-slateText-secondary leading-normal bg-navy-850 p-2.5 rounded-lg border border-navy-700/50">
                    {career.whyMatch}
                  </p>
                </div>

                {/* Skills Overlap Matrix */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
                    <span className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1 mb-1.5">
                      <CheckCircle className="w-3 h-3" />
                      Existing Strengths
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {(career.relevantExistingSkills || []).map((s) => (
                        <span key={s} className="px-1.5 py-0.5 rounded text-[10px] bg-navy-900 text-emerald-300 font-mono">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-amber-500/5 border border-amber-500/20">
                    <span className="text-[11px] font-semibold text-amber-300 flex items-center gap-1 mb-1.5">
                      <AlertTriangle className="w-3 h-3" />
                      Skills to Acquire
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {(career.skillsToImprove || []).map((s) => (
                        <span key={s} className="px-1.5 py-0.5 rounded text-[10px] bg-navy-900 text-amber-200 font-mono">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Potential Challenges */}
                <div className="text-[11px] text-slateText-muted flex items-start gap-1.5 mb-4">
                  <AlertTriangle className="w-3.5 h-3.5 text-slateText-muted shrink-0 mt-0.5" />
                  <span><strong className="text-slateText-secondary">Primary Challenge:</strong> {career.potentialChallenges}</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-3 border-t border-navy-700/60 flex items-center justify-between">
                <span className="text-xs text-slateText-muted">
                  First Step: <span className="text-white font-medium">{career.suggestedFirstStep?.slice(0, 35)}...</span>
                </span>

                <button
                  onClick={() => handleSelectTrack(career)}
                  className={`
                    flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all
                    ${isSelected 
                      ? 'bg-brand-blue text-white shadow-glow-blue hover:bg-blue-600' 
                      : 'bg-navy-750 text-white hover:bg-brand-blue border border-navy-600'}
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
      <div className="p-4 rounded-xl bg-navy-900 border border-navy-800 text-[11px] text-slateText-muted leading-relaxed">
        ℹ️ <strong>Explainability & Methodology Notice:</strong> Career suitability scores are calculated using a transparent heuristic matching algorithm comparing your assessed skill proficiencies, degree discipline, and chosen tech domains against current industry technical benchmarks. Scores provide indicative directional guidance and are not claimed to be scientifically validated.
      </div>

    </div>
  );
}
