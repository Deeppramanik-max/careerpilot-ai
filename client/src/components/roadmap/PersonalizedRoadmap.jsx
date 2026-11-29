import React, { useState } from 'react';
import { 
  Milestone, 
  CheckCircle2, 
  Circle, 
  Clock, 
  BookOpen, 
  ExternalLink, 
  Code, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Target,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCareer } from '../../context/CareerContext';

export function PersonalizedRoadmap() {
  const { 
    roadmap, 
    selectedCareer, 
    completedMilestones, 
    toggleMilestone, 
    getProgressMetrics, 
    setActiveView 
  } = useCareer();

  const [expandedPhases, setExpandedPhases] = useState({ 1: true, 2: true, 3: false, 4: false, 5: false });

  if (!selectedCareer || !roadmap || !roadmap.phases) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 text-center">
        <Milestone className="w-12 h-12 text-brand-blue mx-auto mb-3 opacity-60" />
        <h2 className="text-xl font-bold text-white">No Active Roadmap Generated</h2>
        <p className="text-xs text-slateText-secondary mt-1 mb-4">
          Please select a recommended career track to view your personalized milestone roadmap.
        </p>
        <button
          onClick={() => setActiveView('careers')}
          className="px-4 py-2 rounded-xl text-xs font-semibold bg-brand-blue text-white shadow-glow-blue"
        >
          Select Career Track
        </button>
      </div>
    );
  }

  const metrics = getProgressMetrics();

  const togglePhaseExpand = (phaseNum) => {
    setExpandedPhases(prev => ({ ...prev, [phaseNum]: !prev[phaseNum] }));
  };

  const handleMilestoneCheck = (milestoneId) => {
    const isNowCompleted = !completedMilestones.includes(milestoneId);
    toggleMilestone(milestoneId);

    if (isNowCompleted) {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#3B82F6', '#8B5CF6', '#06B6D4', '#10B981']
        });
      } catch (err) {
        // Safe if canvas not available
      }
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-6 px-4 sm:px-6 space-y-6">
      
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-navy-850 via-navy-800 to-navy-850 border border-navy-700/80">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-brand-violet/15 text-brand-violet border border-brand-violet/30 text-[11px] font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Phased Learning Roadmap</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {selectedCareer.title} Roadmap
          </h1>
          <p className="text-xs sm:text-sm text-slateText-secondary mt-1">
            Calibrated for <span className="text-white font-semibold">{metrics.weeklyHours} hours/week</span>. Track your progress milestone by milestone.
          </p>
        </div>

        {/* Global Progress Gauge */}
        <div className="flex items-center space-x-4 bg-navy-900/90 p-4 rounded-xl border border-navy-700 shrink-0">
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-white mb-1.5">
              <span>Roadmap Progress</span>
              <span className="font-mono text-brand-cyan">{metrics.roadmapPercentage}%</span>
            </div>
            <div className="w-36 h-2 rounded-full bg-navy-950 overflow-hidden border border-navy-700">
              <div 
                className="h-full bg-gradient-to-r from-brand-blue to-brand-cyan rounded-full transition-all duration-500"
                style={{ width: `${metrics.roadmapPercentage}%` }}
              />
            </div>
            <span className="text-[10px] text-slateText-muted mt-1 block">
              {metrics.completedMilestonesCount} of {metrics.totalMilestones} Milestones Checked
            </span>
          </div>
        </div>
      </div>

      {/* 5-Phases Accordion & Timeline */}
      <div className="space-y-4">
        {roadmap.phases.map((phase) => {
          const isExpanded = Boolean(expandedPhases[phase.phase]);
          const phaseMilestones = phase.milestones || [];
          const completedInPhase = phaseMilestones.filter(m => completedMilestones.includes(m.id)).length;
          const isPhaseFullyDone = phaseMilestones.length > 0 && completedInPhase === phaseMilestones.length;

          return (
            <div
              key={phase.phase}
              className={`
                glass-panel rounded-2xl border transition-all duration-200 overflow-hidden
                ${isPhaseFullyDone 
                  ? 'border-emerald-500/40 bg-emerald-500/5' 
                  : isExpanded 
                  ? 'border-brand-blue/40 bg-navy-800/80' 
                  : 'border-navy-700/80 hover:border-navy-600'}
              `}
            >
              {/* Phase Header Bar */}
              <div
                onClick={() => togglePhaseExpand(phase.phase)}
                className="p-5 flex items-center justify-between cursor-pointer select-none"
              >
                <div className="flex items-center space-x-3.5">
                  <div className={`
                    w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm border
                    ${isPhaseFullyDone 
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' 
                      : 'bg-navy-850 text-brand-blue border-brand-blue/30'}
                  `}>
                    {isPhaseFullyDone ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : `P${phase.phase}`}
                  </div>

                  <div>
                    <div className="flex items-center space-x-2">
                      <h2 className="text-base font-bold text-white">{phase.title}</h2>
                      {isPhaseFullyDone && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          Phase Complete
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-slateText-muted mt-0.5">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-brand-violet" />
                        {phase.duration || `${phase.estimatedHours} Hours`}
                      </span>
                      <span>•</span>
                      <span>{completedInPhase} of {phaseMilestones.length} milestones complete</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-slateText-muted">
                  <span className="text-xs font-mono hidden sm:inline text-slateText-secondary">
                    {Math.round((completedInPhase / (phaseMilestones.length || 1)) * 100)}%
                  </span>
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </div>

              {/* Phase Content (Expanded) */}
              {isExpanded && (
                <div className="px-5 pb-5 pt-1 border-t border-navy-700/60 space-y-5 animate-fadeIn">
                  
                  {/* Milestones Checklist */}
                  <div>
                    <h3 className="text-xs font-bold text-slateText-primary uppercase tracking-wide mb-2.5 flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5 text-brand-blue" />
                      Actionable Milestones
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {phaseMilestones.map((m) => {
                        const isDone = completedMilestones.includes(m.id);
                        return (
                          <div
                            key={m.id}
                            onClick={() => handleMilestoneCheck(m.id)}
                            className={`
                              p-3 rounded-xl border flex items-center space-x-3 cursor-pointer transition-all
                              ${isDone 
                                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' 
                                : 'bg-navy-900/70 border-navy-700/70 text-slateText-secondary hover:text-white hover:border-navy-600'}
                            `}
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-slateText-muted shrink-0" />
                            )}
                            <span className={`text-xs font-medium ${isDone ? 'line-through text-slateText-muted' : ''}`}>
                              {m.title}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Practical Exercises */}
                  {phase.exercises && phase.exercises.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-navy-900/80 border border-navy-700/60">
                      <h4 className="text-xs font-bold text-slateText-primary uppercase tracking-wide mb-2 flex items-center gap-1.5">
                        <Code className="w-3.5 h-3.5 text-brand-cyan" />
                        Practical Hands-on Exercises
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slateText-secondary">
                        {phase.exercises.map((ex, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-brand-cyan font-bold">•</span>
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Curated Free Learning Resources */}
                  {phase.resources && phase.resources.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold text-slateText-primary uppercase tracking-wide mb-2 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-brand-violet" />
                        Curated Free Resources & Documentation
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {phase.resources.map((res, i) => (
                          <a
                            key={i}
                            href={res.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-navy-900 border border-navy-700 text-brand-blue hover:text-white hover:border-brand-blue transition-colors"
                          >
                            <span>{res.name}</span>
                            <ExternalLink className="w-3 h-3 text-slateText-muted" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Navigation CTA */}
      <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-navy-700/60">
        <p className="text-xs text-slateText-muted">
          Need projects to apply your skills? Discover portfolio projects tailored to your target career.
        </p>
        <button
          onClick={() => setActiveView('projects')}
          className="flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-brand-blue hover:bg-blue-600 shadow-glow-blue transition-all"
        >
          <span>View Practical Projects</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
