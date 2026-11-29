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
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6">
      
      {/* Header Banner */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/30 text-brand-blue text-xs font-semibold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Intelligent Student Profiler</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          {hasOnboarded ? 'Update Your Student Profile' : 'Discover Your Tech Trajectory'}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slateText-secondary max-w-xl mx-auto">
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
                flex flex-col items-center p-3 rounded-xl border text-center transition-all cursor-pointer
                ${isCurrent 
                  ? 'bg-navy-800 border-brand-blue/50 shadow-glow-blue' 
                  : isDone 
                  ? 'bg-navy-850 border-emerald-500/30 text-emerald-400' 
                  : 'bg-navy-900/60 border-navy-700/60 text-slateText-muted'}
              `}
            >
              <div className="flex items-center space-x-1.5 mb-1">
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                    isCurrent ? 'bg-brand-blue text-white' : 'bg-navy-700 text-slateText-muted'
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
      <div className="glass-panel p-6 sm:p-8 rounded-2xl shadow-card border border-navy-700/80">
        
        {/* STEP 1: Personal & Education */}
        {step === 1 && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-brand-blue" />
                Academic Background
              </h2>
              <p className="text-xs text-slateText-secondary mt-1">
                Help us understand your current academic footing.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slateText-secondary uppercase mb-1.5">
                  Full Name <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Alex Chen"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-navy-850 border border-navy-700 text-white placeholder-slateText-muted focus:outline-none focus:border-brand-blue transition-colors text-sm"
                />
                {formErrors.name && <p className="text-rose-400 text-xs mt-1">{formErrors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slateText-secondary uppercase mb-1.5">
                  Education Level
                </label>
                <select
                  value={formData.education}
                  onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-navy-850 border border-navy-700 text-white focus:outline-none focus:border-brand-blue transition-colors text-sm"
                >
                  <option value="Undergraduate">Undergraduate (B.Tech / B.E / BCA / B.Sc)</option>
                  <option value="Postgraduate">Postgraduate (M.Tech / MCA / M.Sc)</option>
                  <option value="Diploma">Diploma / Associate Degree</option>
                  <option value="Self-Taught">Self-Taught / Career Transitioner</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slateText-secondary uppercase mb-1.5">
                  Degree / Field of Study <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Computer Science & Engineering"
                  value={formData.degree}
                  onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-navy-850 border border-navy-700 text-white placeholder-slateText-muted focus:outline-none focus:border-brand-blue transition-colors text-sm"
                />
                {formErrors.degree && <p className="text-rose-400 text-xs mt-1">{formErrors.degree}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slateText-secondary uppercase mb-1.5">
                  Current Academic Year
                </label>
                <select
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-navy-850 border border-navy-700 text-white focus:outline-none focus:border-brand-blue transition-colors text-sm"
                >
                  <option value="1st Year">1st Year (Freshman)</option>
                  <option value="2nd Year">2nd Year (Sophomore)</option>
                  <option value="3rd Year">3rd Year (Junior)</option>
                  <option value="Final Year">Final Year (Senior)</option>
                  <option value="Recent Graduate">Recent Graduate (Alumni)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slateText-secondary uppercase mb-1.5">
                  College or University <span className="text-slateText-muted lowercase font-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Stanford University / IIT Delhi"
                  value={formData.college}
                  onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-navy-850 border border-navy-700 text-white placeholder-slateText-muted focus:outline-none focus:border-brand-blue transition-colors text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Career Interests */}
        {step === 2 && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-violet" />
                Target Technology Domains
              </h2>
              <p className="text-xs text-slateText-secondary mt-1">
                Select domains that intrigue you. Our AI uses these to match relevant career paths.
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
                      p-3 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-all flex items-center justify-between
                      ${selected 
                        ? 'bg-gradient-to-r from-brand-blue/20 to-brand-violet/20 border-brand-blue text-white shadow-glow-blue' 
                        : 'bg-navy-850/80 border-navy-700 text-slateText-secondary hover:text-white hover:bg-navy-800'}
                    `}
                  >
                    <span>{interest}</span>
                    {selected && <Check className="w-4 h-4 text-brand-cyan" />}
                  </button>
                );
              })}
            </div>

            <div className="p-3.5 rounded-xl bg-navy-850 border border-navy-700/80 text-xs text-slateText-secondary">
              💡 Selected domains: <span className="text-white font-semibold">{formData.interests.length} selected</span>. Selecting 2-4 produces the sharpest recommendation clustering.
            </div>
          </div>
        )}

        {/* STEP 3: Technical Skills Assessment */}
        {step === 3 && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Sliders className="w-5 h-5 text-brand-cyan" />
                Technical Skills Assessment
              </h2>
              <p className="text-xs text-slateText-secondary mt-1">
                Rate your current proficiency honestly. This directly computes your skill gap and readiness score.
              </p>
            </div>

            {/* Quick Skill Selector Chips */}
            <div>
              <label className="block text-xs font-semibold text-slateText-secondary uppercase mb-2">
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
                        px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors flex items-center space-x-1
                        ${active 
                          ? 'bg-brand-blue/20 text-brand-blue border-brand-blue/40 font-semibold' 
                          : 'bg-navy-850 text-slateText-secondary border-navy-700 hover:text-white hover:border-slate-500'}
                      `}
                    >
                      <span>{skill}</span>
                      {active ? <Check className="w-3 h-3 text-brand-blue" /> : <Plus className="w-3 h-3 text-slateText-muted" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add Custom Skill */}
            <div className="p-3 rounded-xl bg-navy-850 border border-navy-700 flex flex-wrap items-center gap-2">
              <input
                type="text"
                placeholder="Add other skill (e.g. AWS, Next.js, Rust)..."
                value={customSkillName}
                onChange={(e) => setCustomSkillName(e.target.value)}
                className="flex-1 min-w-[180px] px-3 py-1.5 rounded-lg bg-navy-900 border border-navy-700 text-white placeholder-slateText-muted text-xs focus:outline-none focus:border-brand-blue"
              />
              <select
                value={customSkillLevel}
                onChange={(e) => setCustomSkillLevel(e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-navy-900 border border-navy-700 text-white text-xs focus:outline-none"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
              <button
                type="button"
                onClick={addCustomSkill}
                className="px-3 py-1.5 rounded-lg bg-brand-blue hover:bg-blue-600 text-white font-semibold text-xs flex items-center space-x-1"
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
                  className="flex items-center justify-between p-3 rounded-xl bg-navy-850/80 border border-navy-700/80 hover:border-navy-600 transition-colors"
                >
                  <span className="font-semibold text-sm text-white">{skill.name}</span>
                  
                  <div className="flex items-center space-x-2">
                    {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => handleSkillLevelChange(skill.name, lvl)}
                        className={`
                          px-2.5 py-1 rounded-md text-xs font-semibold transition-all
                          ${skill.level === lvl 
                            ? lvl === 'Advanced' 
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm' 
                              : lvl === 'Intermediate'
                              ? 'bg-brand-blue/20 text-brand-blue border border-brand-blue/40 shadow-sm'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                            : 'bg-navy-900/60 text-slateText-muted hover:text-slateText-secondary border border-transparent'}
                        `}
                      >
                        {lvl}
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={() => removeSkill(skill.name)}
                      className="p-1 rounded-md text-slateText-muted hover:text-rose-400 hover:bg-rose-500/10 transition-colors ml-1"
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
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Rocket className="w-5 h-5 text-brand-blue" />
                Goals & Learning Bandwidth
              </h2>
              <p className="text-xs text-slateText-secondary mt-1">
                Customize your roadmap pace and project recommendations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slateText-secondary uppercase mb-1.5">
                  Primary Career Goal
                </label>
                <input
                  type="text"
                  placeholder="e.g. Secure a Summer 2027 SWE Internship at a product startup"
                  value={formData.careerGoal}
                  onChange={(e) => setFormData({ ...formData, careerGoal: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-navy-850 border border-navy-700 text-white placeholder-slateText-muted focus:outline-none focus:border-brand-blue transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slateText-secondary uppercase mb-1.5">
                  Target Company Type
                </label>
                <select
                  value={formData.companyType}
                  onChange={(e) => setFormData({ ...formData, companyType: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-navy-850 border border-navy-700 text-white focus:outline-none focus:border-brand-blue transition-colors text-sm"
                >
                  <option value="High-growth Product Startup">High-growth Product Startup</option>
                  <option value="Big Tech / Enterprise">Big Tech / Enterprise</option>
                  <option value="Remote Global Startup">Remote Global Startup</option>
                  <option value="Research & DeepTech Lab">Research & DeepTech Lab</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slateText-secondary uppercase mb-1.5">
                  Target Timeline
                </label>
                <select
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-navy-850 border border-navy-700 text-white focus:outline-none focus:border-brand-blue transition-colors text-sm"
                >
                  <option value="Immediate (1-3 months)">Immediate (1-3 months)</option>
                  <option value="Summer Internship (3-6 months)">Summer Internship (3-6 months)</option>
                  <option value="Next Year Placement (6-12 months)">Next Year Placement (6-12 months)</option>
                  <option value="Long-term Upskilling (12+ months)">Long-term Upskilling (12+ months)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slateText-secondary uppercase mb-1.5 flex items-center justify-between">
                  <span>Available Study Hours / Week</span>
                  <span className="text-brand-cyan font-mono font-bold">{formData.weeklyHours} hrs/wk</span>
                </label>
                <input
                  type="range"
                  min="5"
                  max="40"
                  step="1"
                  value={formData.weeklyHours}
                  onChange={(e) => setFormData({ ...formData, weeklyHours: Number(e.target.value) })}
                  className="w-full accent-brand-blue bg-navy-950 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slateText-muted mt-1">
                  <span>5 hrs (Casual)</span>
                  <span>15 hrs (Moderate)</span>
                  <span>40 hrs (Intensive)</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slateText-secondary uppercase mb-1.5">
                  Preferred Learning Style
                </label>
                <select
                  value={formData.learningStyle}
                  onChange={(e) => setFormData({ ...formData, learningStyle: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-navy-850 border border-navy-700 text-white focus:outline-none focus:border-brand-blue transition-colors text-sm"
                >
                  <option value="Hands-on Project Building">Hands-on Project Building</option>
                  <option value="Structured Video Courses">Structured Video Courses</option>
                  <option value="Documentation & Official Guides">Documentation & Official Guides</option>
                  <option value="Pair Programming & Mentorship">Pair Programming & Mentorship</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slateText-secondary uppercase mb-1.5">
                  Projects Already Completed <span className="text-slateText-muted font-normal">(optional)</span>
                </label>
                <textarea
                  rows="2"
                  placeholder="e.g. Created a personal portfolio website, responsive calculator, and a basic Python web scraper..."
                  value={formData.completedProjects}
                  onChange={(e) => setFormData({ ...formData, completedProjects: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-navy-850 border border-navy-700 text-white placeholder-slateText-muted focus:outline-none focus:border-brand-blue transition-colors text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {/* Global Error Banner */}
        {error && (
          <div className="mt-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-medium">
            ⚠️ {error}
          </div>
        )}

        {/* Action Controls */}
        <div className="mt-8 pt-4 border-t border-navy-700/80 flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slateText-secondary hover:text-white bg-navy-850 hover:bg-navy-800 border border-navy-700 transition-colors"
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
              className="flex items-center space-x-1.5 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-brand-blue hover:bg-blue-600 shadow-glow-blue transition-all"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading.recommendations}
              className="flex items-center space-x-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-brand-blue via-brand-violet to-brand-cyan hover:opacity-95 shadow-glow-blue transition-all disabled:opacity-50"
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
