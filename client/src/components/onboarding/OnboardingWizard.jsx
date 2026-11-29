import React, { useState } from 'react';
import {
  User,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Plus,
  Trash2,
  Clock,
  Building2,
  Rocket,
  BookOpen,
  Sliders,
  Check
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';

const AVAILABLE_INTERESTS = [
  'Frontend Development',
  'Backend Development',
  'Full Stack Development',
  'AI / Machine Learning',
  'Data Science',
  'Cybersecurity',
  'Cloud Computing',
  'DevOps',
  'Mobile App Development',
  'IoT / Embedded Systems',
  'UI/UX Design',
];

const COMMON_SKILLS = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Python',
  'Java',
  'C++',
  'C',
  'Node.js',
  'SQL',
  'MySQL',
  'Git and GitHub',
  'PHP',
  'Docker',
];

export function OnboardingWizard() {
  const { profile, submitOnboarding, loading, error, hasOnboarded, setActiveView } = useCareer();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: profile.name || '',
    education: profile.education || 'Undergraduate',
    degree: profile.degree || 'Computer Science & Engineering',
    year: profile.year || '3rd Year',
    college: profile.college || '',
    interests: profile.interests || ['Frontend Development', 'Full Stack Development'],
    skills: profile.skills || [
      { name: 'HTML', level: 'Intermediate' },
      { name: 'CSS', level: 'Intermediate' },
      { name: 'JavaScript', level: 'Intermediate' },
      { name: 'React', level: 'Beginner' },
      { name: 'Git and GitHub', level: 'Intermediate' },
    ],
    completedProjects: profile.completedProjects || '',
    careerGoal: profile.careerGoal || 'Secure a high-growth tech internship and build full-stack portfolio projects.',
    companyType: profile.companyType || 'High-growth Product Startup',
    learningStyle: profile.learningStyle || 'Hands-on Project Building',
    weeklyHours: profile.weeklyHours || 15,
    timeline: profile.timeline || 'Summer Internship (3-6 months)',
  });

  const [customSkillName, setCustomSkillName] = useState('');
  const [customSkillLevel, setCustomSkillLevel] = useState('Beginner');
  const [formErrors, setFormErrors] = useState({});

  const toggleInterest = (interest) => {
    setFormData(prev => {
      const exists = prev.interests.includes(interest);
      if (exists) {
        return { ...prev, interests: prev.interests.filter(i => i !== interest) };
      } else {
        return { ...prev, interests: [...prev.interests, interest] };
      }
    });
  };

  const handleSkillLevelChange = (skillName, newLevel) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.map(s => s.name === skillName ? { ...s, level: newLevel } : s)
    }));
  };

  const togglePresetSkill = (skillName) => {
    setFormData(prev => {
      const existing = prev.skills.find(s => s.name.toLowerCase() === skillName.toLowerCase());
      if (existing) {
        return {
          ...prev,
          skills: prev.skills.filter(s => s.name.toLowerCase() !== skillName.toLowerCase())
        };
      } else {
        return {
          ...prev,
          skills: [...prev.skills, { name: skillName, level: 'Beginner' }]
        };
      }
    });
  };

  const addCustomSkill = (e) => {
    e.preventDefault();
    if (!customSkillName.trim()) return;
    const trimmed = customSkillName.trim();
    if (formData.skills.some(s => s.name.toLowerCase() === trimmed.toLowerCase())) {
      setCustomSkillName('');
      return;
    }
    setFormData(prev => ({
      ...prev,
      skills: [...prev.skills, { name: trimmed, level: customSkillLevel }]
    }));
    setCustomSkillName('');
  };

  const removeSkill = (skillName) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s.name !== skillName)
    }));
  };

  const validateStep = (currentStep) => {
    const errors = {};
    if (currentStep === 1) {
      if (!formData.name.trim()) errors.name = 'Please enter your name.';
      if (!formData.degree.trim()) errors.degree = 'Please enter your degree / major.';
    }
    if (currentStep === 2) {
      if (formData.interests.length === 0) errors.interests = 'Please select at least 1 career interest.';
    }
    if (currentStep === 3) {
      if (formData.skills.length === 0) errors.skills = 'Please add or select at least 1 skill.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(prev => Math.min(4, prev + 1));
    }
  };

  const handleBack = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const handleSubmit = async () => {
    if (validateStep(4)) {
      await submitOnboarding(formData);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12 animate-fadeIn">

      {/* Header Banner */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Intelligent Student Profiler</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          {hasOnboarded ? 'Update Your Student Profile' : 'Discover Your Tech Trajectory'}
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
          Tell us about your background, current skills, and ambitions. We'll map out your career fit, gap analysis, and personalized roadmap.
        </p>
      </div>

      {/* Progress Steps Tabs */}
      <div className="grid grid-cols-4 gap-2 mb-8">
        {[
          { num: 1, label: 'Education' },
          { num: 2, label: 'Interests' },
          { num: 3, label: 'Skills Matrix' },
          { num: 4, label: 'Career Goals' },
        ].map((s) => {
          const isDone = step > s.num;
          const isCurrent = step === s.num;
          return (
            <div
              key={s.num}
              onClick={() => {
                if (isDone || hasOnboarded) setStep(s.num);
              }}
              className={`
                flex flex-col items-center p-3 rounded-2xl border text-center transition-all cursor-pointer
                ${isCurrent
                  ? 'bg-[#141A28] border-blue-500/60 shadow-[0_0_15px_rgba(37,99,235,0.25)]'
                  : isDone
                  ? 'bg-[#111622] border-emerald-500/30 text-emerald-400'
                  : 'bg-[#111622]/60 border-white/[0.06] text-slate-500'}
              `}
            >
              <div className="flex items-center space-x-1.5 mb-1">
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                    isCurrent ? 'bg-blue-600 text-white' : 'bg-white/[0.08] text-slate-400'
                  }`}>
                    {s.num}
                  </span>
                )}
                <span className={`text-xs font-semibold ${isCurrent ? 'text-white' : ''}`}>
                  {s.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Form Container */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#111622] border border-white/[0.08] shadow-card">

        {/* STEP 1: Personal & Education */}
        {step === 1 && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-400" />
                Academic Background
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Help us understand your current academic standing.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">
                  Full Name <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Siddharth Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0E131E] border border-white/[0.08] text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
                />
                {formErrors.name && <p className="text-rose-400 text-xs mt-1">{formErrors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">
                  Education Level
                </label>
                <select
                  value={formData.education}
                  onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0E131E] border border-white/[0.08] text-white focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
                >
                  <option value="Undergraduate">Undergraduate (B.Tech / B.E / BCA / B.Sc)</option>
                  <option value="Postgraduate">Postgraduate (M.Tech / MCA / M.Sc)</option>
                  <option value="Diploma">Diploma / Associate Degree</option>
                  <option value="Self-Taught">Self-Taught / Career Transitioner</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">
                  Degree / Field of Study <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Computer Science & Engineering"
                  value={formData.degree}
                  onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0E131E] border border-white/[0.08] text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
                />
                {formErrors.degree && <p className="text-rose-400 text-xs mt-1">{formErrors.degree}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">
                  Current Academic Year
                </label>
                <select
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0E131E] border border-white/[0.08] text-white focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
                >
                  <option value="1st Year">1st Year (Freshman)</option>
                  <option value="2nd Year">2nd Year (Sophomore)</option>
                  <option value="3rd Year">3rd Year (Junior)</option>
                  <option value="Final Year">Final Year (Senior)</option>
                  <option value="Recent Graduate">Recent Graduate (Alumni)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">
                  College or University <span className="text-slate-500 lowercase font-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Delhi Technological University / IIT Bombay"
                  value={formData.college}
                  onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0E131E] border border-white/[0.08] text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Career Interests */}
        {step === 2 && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                Target Technology Domains
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Select domains that interest you. Our matching engine calibrates careers to your preferences.
              </p>
            </div>

            {formErrors.interests && (
              <p className="text-rose-400 text-xs font-semibold">{formErrors.interests}</p>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {AVAILABLE_INTERESTS.map((interest) => {
                const selected = formData.interests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={`
                      p-3 rounded-2xl border text-left text-xs sm:text-sm font-semibold transition-all flex items-center justify-between
                      ${selected
                        ? 'bg-blue-600/20 border-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.25)]'
                        : 'bg-[#0E131E] border-white/[0.06] text-slate-400 hover:text-white hover:bg-[#141A28]'}
                    `}
                  >
                    <span>{interest}</span>
                    {selected && <Check className="w-4 h-4 text-cyan-300" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: Technical Skills Assessment */}
        {step === 3 && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sliders className="w-5 h-5 text-emerald-400" />
                Technical Skills Assessment
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Rate your current proficiency honestly. This directly computes your skill gap and readiness score.
              </p>
            </div>

            {/* Quick Chips */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">
                Quick Select Common Skills
              </label>
              <div className="flex flex-wrap gap-2">
                {COMMON_SKILLS.map((skill) => {
                  const active = formData.skills.some(s => s.name.toLowerCase() === skill.toLowerCase());
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => togglePresetSkill(skill)}
                      className={`
                        px-3 py-1.5 rounded-full text-xs font-medium border transition-colors flex items-center space-x-1
                        ${active
                          ? 'bg-blue-500/20 text-blue-300 border-blue-500/40 font-semibold'
                          : 'bg-[#0E131E] text-slate-400 border-white/[0.06] hover:text-white hover:border-white/20'}
                      `}
                    >
                      <span>{skill}</span>
                      {active ? <Check className="w-3 h-3 text-blue-300" /> : <Plus className="w-3 h-3 text-slate-500" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add Custom Skill */}
            <div className="p-3 rounded-2xl bg-[#0E131E] border border-white/[0.06] flex flex-wrap items-center gap-2">
              <input
                type="text"
                placeholder="Add other skill (e.g. Next.js, Redux, Tailwind)..."
                value={customSkillName}
                onChange={(e) => setCustomSkillName(e.target.value)}
                className="flex-1 min-w-[180px] px-3 py-1.5 rounded-xl bg-[#111622] border border-white/[0.08] text-white placeholder-slate-500 text-xs focus:outline-none focus:border-blue-500"
              />
              <select
                value={customSkillLevel}
                onChange={(e) => setCustomSkillLevel(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-[#111622] border border-white/[0.08] text-white text-xs focus:outline-none"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
              <button
                type="button"
                onClick={addCustomSkill}
                className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>

            {formErrors.skills && (
              <p className="text-rose-400 text-xs font-semibold">{formErrors.skills}</p>
            )}

            {/* Active Skills List with Rating Buttons */}
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {formData.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center justify-between p-3 rounded-2xl bg-[#0E131E] border border-white/[0.06] hover:border-white/15 transition-colors"
                >
                  <span className="font-semibold text-sm text-white">{skill.name}</span>

                  <div className="flex items-center space-x-2">
                    {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => handleSkillLevelChange(skill.name, lvl)}
                        className={`
                          px-3 py-1 rounded-full text-xs font-semibold transition-all
                          ${skill.level === lvl
                            ? lvl === 'Advanced'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm'
                              : lvl === 'Intermediate'
                              ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40 shadow-sm'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                            : 'bg-[#111622] text-slate-500 hover:text-slate-300 border border-transparent'}
                        `}
                      >
                        {lvl}
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={() => removeSkill(skill.name)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors ml-1"
                      title="Remove skill"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 4: Goals, Bandwidth & Work Style */}
        {step === 4 && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Rocket className="w-5 h-5 text-blue-400" />
                Goals & Learning Bandwidth
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Customize your roadmap pace and project recommendations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">
                  Primary Career Goal
                </label>
                <input
                  type="text"
                  placeholder="e.g. Secure a Frontend Software Engineer internship at a high-growth tech startup"
                  value={formData.careerGoal}
                  onChange={(e) => setFormData({ ...formData, careerGoal: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0E131E] border border-white/[0.08] text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">
                  Target Company Type
                </label>
                <select
                  value={formData.companyType}
                  onChange={(e) => setFormData({ ...formData, companyType: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0E131E] border border-white/[0.08] text-white focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
                >
                  <option value="High-growth Product Startup">High-growth Product Startup</option>
                  <option value="Big Tech / Enterprise">Big Tech / Enterprise</option>
                  <option value="Remote Global Startup">Remote Global Startup</option>
                  <option value="Research & DeepTech Lab">Research & DeepTech Lab</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">
                  Target Timeline
                </label>
                <select
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0E131E] border border-white/[0.08] text-white focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
                >
                  <option value="Immediate (1-3 months)">Immediate (1-3 months)</option>
                  <option value="Summer Internship (3-6 months)">Summer Internship (3-6 months)</option>
                  <option value="Next Year Placement (6-12 months)">Next Year Placement (6-12 months)</option>
                  <option value="Long-term Upskilling (12+ months)">Long-term Upskilling (12+ months)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5 flex items-center justify-between">
                  <span>Available Study Hours / Week</span>
                  <span className="text-cyan-400 font-mono font-bold">{formData.weeklyHours} hrs/wk</span>
                </label>
                <input
                  type="range"
                  min="5"
                  max="40"
                  step="1"
                  value={formData.weeklyHours}
                  onChange={(e) => setFormData({ ...formData, weeklyHours: Number(e.target.value) })}
                  className="w-full accent-blue-500 bg-[#0E131E] cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">
                  Preferred Learning Style
                </label>
                <select
                  value={formData.learningStyle}
                  onChange={(e) => setFormData({ ...formData, learningStyle: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0E131E] border border-white/[0.08] text-white focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
                >
                  <option value="Hands-on Project Building">Hands-on Project Building</option>
                  <option value="Structured Video Courses">Structured Video Courses</option>
                  <option value="Documentation & Official Guides">Documentation & Official Guides</option>
                  <option value="Pair Programming & Mentorship">Pair Programming & Mentorship</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Global Error Banner */}
        {error && (
          <div className="mt-4 p-3 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-medium">
            ⚠️ {error}
          </div>
        )}

        {/* Action Controls */}
        <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-400 hover:text-white bg-[#0E131E] hover:bg-[#141A28] border border-white/[0.06] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="flex items-center space-x-1.5 px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading.recommendations}
              className="flex items-center space-x-2 px-7 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all disabled:opacity-50"
            >
              {loading.recommendations ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  <span>Analyzing Career Fit...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Career Clarity</span>
                </>
              )}
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
