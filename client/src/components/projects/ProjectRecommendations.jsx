import React, { useState } from 'react';
import {
  FolderGit2,
  Code2,
  Copy,
  Check,
  Sparkles,
  Layers,
  Lightbulb,
  ListOrdered,
  ChevronRight,
  Target
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';

export function ProjectRecommendations() {
  const { projects, selectedCareer, setActiveView } = useCareer();
  const [copiedBulletId, setCopiedBulletId] = useState(null);

  if (!selectedCareer || !projects || projects.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center">
        <FolderGit2 className="w-12 h-12 text-blue-500 mx-auto mb-3 opacity-60" />
        <h2 className="text-xl font-bold text-white">No Project Specifications Found</h2>
        <p className="text-xs text-slate-400 mt-1 mb-4">
          Please select a recommended career track to view tailored portfolio project briefs.
        </p>
        <button
          onClick={() => setActiveView('careers')}
          className="px-5 py-2.5 rounded-full text-xs font-bold bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]"
        >
          Select Career Track
        </button>
      </div>
    );
  }

  const handleCopyBullet = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedBulletId(id);
    setTimeout(() => {
      setCopiedBulletId(null);
    }, 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12 animate-fadeIn">

      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-[#111622] border border-white/[0.08] shadow-card">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 text-[11px] font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Portfolio Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Portfolio Project Blueprints
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Engineered to prove technical competence for <span className="text-white font-semibold">{selectedCareer.title}</span> roles and impress engineering recruiters.
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs text-slate-400 bg-[#0E131E] px-4 py-2.5 rounded-2xl border border-white/[0.06]">
          <FolderGit2 className="w-4 h-4 text-blue-400" />
          <span>Includes pre-formatted resume bullet points for each project.</span>
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-6">
        {projects.map((project, idx) => {
          const difficultyBadge =
            project.difficulty === 'Beginner'
              ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
              : project.difficulty === 'Intermediate'
              ? 'bg-blue-500/15 text-blue-400 border-blue-500/30'
              : 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30';

          return (
            <div
              key={project.id || idx}
              className="rounded-3xl p-6 sm:p-7 bg-[#111622] border border-white/[0.08] hover:border-white/20 transition-all space-y-5 shadow-card"
            >
              {/* Project Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.06]">
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${difficultyBadge}`}>
                    {project.difficulty} Level
                  </span>
                  <h2 className="text-xl font-bold text-white tracking-tight">
                    {project.title}
                  </h2>
                </div>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {(project.techStack || []).map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-[#0E131E] text-slate-400 border border-white/[0.06]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Problem & Value Proposition */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#0E131E] border border-white/[0.06]">
                  <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wide mb-1 flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-rose-400" />
                    Problem Statement
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#0E131E] border border-white/[0.06]">
                  <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wide mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    Why This Impresses Recruiters
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {project.valueProposition}
                  </p>
                </div>
              </div>

              {/* Implementation Deliverables */}
              <div>
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wide mb-2.5 flex items-center gap-1.5">
                  <ListOrdered className="w-3.5 h-3.5 text-blue-400" />
                  Key Implementation Deliverables
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(project.deliverables || []).map((deliv, dIdx) => (
                    <div
                      key={dIdx}
                      className="p-3 rounded-2xl bg-[#0E131E] border border-white/[0.06] flex items-start gap-2 text-xs text-slate-400"
                    >
                      <span className="w-4 h-4 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {dIdx + 1}
                      </span>
                      <span>{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Resume-Ready Bullet Points */}
              <div className="p-5 rounded-2xl bg-[#0E131E] border border-blue-500/20 shadow-inner">
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="text-xs font-bold text-blue-400 uppercase tracking-wide flex items-center gap-1.5">
                    <Copy className="w-3.5 h-3.5" />
                    Resume-Ready Bullet Points (Action + Context + Impact)
                  </h3>
                  <span className="text-[10px] text-slate-500">Click to copy</span>
                </div>

                <div className="space-y-2">
                  {(project.resumeBullets || []).map((bullet, bIdx) => {
                    const isCopied = copiedBulletId === `${project.id}-${bIdx}`;
                    return (
                      <div
                        key={bIdx}
                        onClick={() => handleCopyBullet(bullet, `${project.id}-${bIdx}`)}
                        className="group flex items-start justify-between gap-3 p-3 rounded-xl bg-[#111622] hover:bg-[#151C2C] border border-white/[0.06] hover:border-blue-500/40 cursor-pointer transition-colors"
                      >
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">
                          • {bullet}
                        </p>
                        <button
                          type="button"
                          className="shrink-0 p-1.5 rounded-lg text-slate-500 group-hover:text-white transition-colors"
                          title="Copy to clipboard"
                        >
                          {isCopied ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Stretch Improvements */}
              {project.improvements && project.improvements.length > 0 && (
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>
                    <strong className="text-slate-300">Stretch Goal:</strong> {project.improvements.join(' • ')}
                  </span>
                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
}
