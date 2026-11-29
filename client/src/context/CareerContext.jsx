import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';
import { storage } from '../utils/storage';

const CareerContext = createContext(null);

const DEFAULT_PROFILE = {
  name: '',
  education: 'Undergraduate',
  degree: 'Computer Science & Engineering',
  year: '3rd Year',
  college: '',
  interests: ['Frontend Development', 'Full Stack Development'],
  skills: [
    { name: 'HTML', level: 'Intermediate' },
    { name: 'CSS', level: 'Intermediate' },
    { name: 'JavaScript', level: 'Intermediate' },
    { name: 'React', level: 'Beginner' },
    { name: 'Git and GitHub', level: 'Intermediate' },
  ],
  completedProjects: 'Built a personal portfolio site and a JavaScript todo list application.',
  careerGoal: 'Secure a high-impact summer software engineering internship.',
  companyType: 'High-growth Product Startup',
  learningStyle: 'Hands-on Project Building',
  weeklyHours: 15,
  timeline: 'Summer Internship (3-6 months)',
};

export function CareerProvider({ children }) {
  // Load persisted states from localStorage
  const [profile, setProfile] = useState(() => storage.get('profile', DEFAULT_PROFILE));
  const [hasOnboarded, setHasOnboarded] = useState(() => storage.get('hasOnboarded', false));
  const [recommendations, setRecommendations] = useState(() => storage.get('recommendations', []));
  const [selectedCareer, setSelectedCareer] = useState(() => storage.get('selectedCareer', null));
  const [skillGap, setSkillGap] = useState(() => storage.get('skillGap', null));
  const [roadmap, setRoadmap] = useState(() => storage.get('roadmap', null));
  const [completedMilestones, setCompletedMilestones] = useState(() => storage.get('completedMilestones', []));
  const [projects, setProjects] = useState(() => storage.get('projects', []));
  const [chatMessages, setChatMessages] = useState(() => storage.get('chatMessages', [
    {
      id: 'welcome-1',
      sender: 'bot',
      content: `Welcome to CareerPilot AI! I am **PilotBot**, your personal AI career mentor. Once you explore your career recommendations and skill gap analysis, I can help you prepare for technical interviews, review project ideas, and break down what to learn this week. What questions can I answer for you?`,
      timestamp: new Date().toISOString(),
    }
  ]));
  const [activeView, setActiveView] = useState(() => storage.get('activeView', 'dashboard'));

  // System states
  const [aiStatus, setAiStatus] = useState({ isLiveAI: false, provider: 'checking...', model: '' });
  const [loading, setLoading] = useState({
    general: false,
    recommendations: false,
    skillGap: false,
    roadmap: false,
    projects: false,
    chat: false,
  });
  const [error, setError] = useState(null);

  // Sync state changes to storage
  useEffect(() => { storage.set('profile', profile); }, [profile]);
  useEffect(() => { storage.set('hasOnboarded', hasOnboarded); }, [hasOnboarded]);
  useEffect(() => { storage.set('recommendations', recommendations); }, [recommendations]);
  useEffect(() => { storage.set('selectedCareer', selectedCareer); }, [selectedCareer]);
  useEffect(() => { storage.set('skillGap', skillGap); }, [skillGap]);
  useEffect(() => { storage.set('roadmap', roadmap); }, [roadmap]);
  useEffect(() => { storage.set('completedMilestones', completedMilestones); }, [completedMilestones]);
  useEffect(() => { storage.set('projects', projects); }, [projects]);
  useEffect(() => { storage.set('chatMessages', chatMessages); }, [chatMessages]);
  useEffect(() => { storage.set('activeView', activeView); }, [activeView]);

  // Initial health check to discover AI provider capabilities
  useEffect(() => {
    async function checkBackend() {
      try {
        const health = await api.getHealth();
        if (health && health.ai) {
          setAiStatus(health.ai);
        }
      } catch (err) {
        console.warn('[CareerContext] Backend offline or unreachable:', err.message);
        setAiStatus({
          isLiveAI: false,
          provider: 'offline_fallback',
          model: 'local_deterministic_engine',
          notice: 'Backend unreachable. Running on offline client cache.',
        });
      }
    }
    checkBackend();
  }, []);

  /**
   * Completes onboarding, saves profile, and triggers career recommendations
   */
  const submitOnboarding = useCallback(async (newProfile) => {
    setLoading(prev => ({ ...prev, recommendations: true }));
    setError(null);
    try {
      setProfile(newProfile);
      setHasOnboarded(true);

      const res = await api.getRecommendations(newProfile);
      if (res && res.recommendations) {
        setRecommendations(res.recommendations);
        if (res.providerInfo) setAiStatus(res.providerInfo);

        // Auto-select the top career recommendation
        const topCareer = res.recommendations[0];
        setSelectedCareer(topCareer);

        // Fetch dependent career data for the top career
        if (topCareer && topCareer.id) {
          await loadCareerTrackData(newProfile, topCareer.id);
        }

        setActiveView('dashboard');
      }
    } catch (err) {
      console.error('[CareerContext] Onboarding error:', err);
      setError(err.message || 'Failed to generate recommendations.');
    } finally {
      setLoading(prev => ({ ...prev, recommendations: false }));
    }
  }, []);

  /**
   * Fetches skill gap, roadmap, and project recommendations for a chosen career
   */
  const loadCareerTrackData = useCallback(async (currentProfile, careerId) => {
    setLoading(prev => ({ ...prev, skillGap: true, roadmap: true, projects: true }));
    try {
      const [gapRes, roadRes, projRes] = await Promise.all([
        api.getSkillGap(currentProfile, careerId),
        api.getRoadmap(currentProfile, careerId),
        api.getProjects(currentProfile, careerId),
      ]);

      if (gapRes) setSkillGap(gapRes);
      if (roadRes) setRoadmap(roadRes);
      if (projRes && projRes.projects) setProjects(projRes.projects);
    } catch (err) {
      console.error('[CareerContext] Career track loading error:', err);
      setError('Failed to load career track data.');
    } finally {
      setLoading(prev => ({ ...prev, skillGap: false, roadmap: false, projects: false }));
    }
  }, []);

  /**
   * User explicitly switches or selects a career path
   */
  const selectCareer = useCallback(async (career) => {
    setSelectedCareer(career);
    await loadCareerTrackData(profile, career.id);
  }, [profile, loadCareerTrackData]);

  /**
   * Toggles milestone completion state
   */
  const toggleMilestone = useCallback((milestoneId) => {
    setCompletedMilestones(prev => {
      const exists = prev.includes(milestoneId);
      if (exists) {
        return prev.filter(id => id !== milestoneId);
      } else {
        return [...prev, milestoneId];
      }
    });
  }, []);

  /**
   * Computes dynamic progress metrics based on real completed milestones & skill assessment
   */
  const getProgressMetrics = useCallback(() => {
    let totalMilestones = 0;
    if (roadmap && Array.isArray(roadmap.phases)) {
      roadmap.phases.forEach(p => {
        if (Array.isArray(p.milestones)) {
          totalMilestones += p.milestones.length;
        }
      });
    }

    const completedCount = completedMilestones.length;
    const roadmapPercentage = totalMilestones > 0
      ? Math.min(100, Math.round((completedCount / totalMilestones) * 100))
      : 0;

    // Dynamic readiness score: combines baseline skill gap readiness + completed milestone progress
    const baseReadiness = skillGap?.readinessScore || 45;
    const milestoneBonus = Math.round((roadmapPercentage / 100) * (100 - baseReadiness));
    const dynamicReadinessScore = Math.min(100, baseReadiness + milestoneBonus);

    const strengthsCount = skillGap?.strengths?.length || 0;
    const totalRequiredSkills = (skillGap?.strengths?.length || 0) + (skillGap?.improve?.length || 0) + (skillGap?.missing?.length || 0);
    const skillsRemaining = totalRequiredSkills - strengthsCount;

    return {
      totalMilestones,
      completedMilestonesCount: completedCount,
      roadmapPercentage,
      readinessScore: dynamicReadinessScore,
      strengthsCount,
      skillsRemaining: Math.max(0, skillsRemaining),
      weeklyHours: profile.weeklyHours || 15,
      totalLearningHoursLogged: completedCount * 4, // 4 hours avg per completed milestone
    };
  }, [roadmap, completedMilestones, skillGap, profile]);

  /**
   * Send a chat message to PilotBot
   */
  const sendMentorMessage = useCallback(async (text) => {
    if (!text || !text.trim()) return;

    const userMsg = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      content: text.trim(),
      timestamp: new Date().toISOString(),
    };

    const updatedHistory = [...chatMessages, userMsg];
    setChatMessages(updatedHistory);
    setLoading(prev => ({ ...prev, chat: true }));

    try {
      const metrics = getProgressMetrics();
      const activeContext = {
        student: {
          name: profile?.name || '',
          education: profile?.education || '',
          degree: profile?.degree || '',
          year: profile?.year || '',
          college: profile?.college || '',
          careerGoal: profile?.careerGoal || '',
          companyType: profile?.companyType || '',
          learningStyle: profile?.learningStyle || '',
          weeklyHours: profile?.weeklyHours || 15,
          timeline: profile?.timeline || '',
          completedProjects: profile?.completedProjects || '',
        },
        selectedCareer: selectedCareer ? {
          id: selectedCareer.id,
          title: selectedCareer.title,
          description: selectedCareer.description,
          suitabilityScore: selectedCareer.suitabilityScore,
          avgSalary: selectedCareer.avgSalary,
          marketOutlook: selectedCareer.marketOutlook,
        } : null,
        skills: profile?.skills || [],
        skillGap: skillGap ? {
          readinessScore: skillGap.readinessScore,
          strengths: skillGap.strengths || [],
          improve: skillGap.improve || [],
          missing: skillGap.missing || [],
          skillDetails: skillGap.skillDetails || [],
          summary: skillGap.summary || {},
        } : null,
        roadmap: roadmap ? {
          weeklyHours: roadmap.weeklyHours,
          phases: roadmap.phases || [],
        } : null,
        completedMilestones: completedMilestones || [],
        projects: projects || [],
        metrics: metrics,
      };

      const res = await api.chatWithMentor(text, updatedHistory, activeContext);

      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        content: res.reply || 'I am ready to help you navigate your career journey.',
        timestamp: new Date().toISOString(),
        providerInfo: res.providerInfo,
      };

      setChatMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error('[CareerContext] Chat error:', err);
      const errMsg = {
        id: `err-${Date.now()}`,
        sender: 'bot',
        content: 'I encountered an issue connecting to the AI service. Please make sure the backend server is running, or try again in a moment.',
        timestamp: new Date().toISOString(),
        providerInfo: {
          isLiveAI: false,
          fallbackUsed: true,
          error: err.message,
        }
      };
      setChatMessages(prev => [...prev, errMsg]);
    } finally {
      setLoading(prev => ({ ...prev, chat: false }));
    }
  }, [profile, selectedCareer, chatMessages, skillGap, roadmap, completedMilestones, projects, getProgressMetrics]);

  /**
   * Reset all data for a clean fresh start or demo testing
   */
  const resetAllData = useCallback(() => {
    storage.clearAll();
    setProfile(DEFAULT_PROFILE);
    setHasOnboarded(false);
    setRecommendations([]);
    setSelectedCareer(null);
    setSkillGap(null);
    setRoadmap(null);
    setCompletedMilestones([]);
    setProjects([]);
    setChatMessages([]);
    setActiveView('onboarding');
  }, []);

  /**
   * Preload a high-quality sample student profile for instant evaluation
   */
  const loadSampleProfile = useCallback(async () => {
    const sample = {
      name: 'Alex Chen',
      education: 'Undergraduate (B.Tech)',
      degree: 'Computer Science & Engineering',
      year: '3rd Year',
      college: 'National Institute of Technology',
      interests: ['Frontend Development', 'Full Stack Development', 'AI / Machine Learning'],
      skills: [
        { name: 'HTML', level: 'Intermediate' },
        { name: 'CSS', level: 'Intermediate' },
        { name: 'JavaScript', level: 'Intermediate' },
        { name: 'React', level: 'Beginner' },
        { name: 'Git and GitHub', level: 'Intermediate' },
        { name: 'Python', level: 'Intermediate' },
        { name: 'SQL', level: 'Beginner' },
      ],
      completedProjects: 'Built a responsive markdown blog and an expense tracking calculator.',
      careerGoal: 'Secure a full-stack software engineer internship at a high-growth tech startup.',
      companyType: 'High-growth Product Startup',
      learningStyle: 'Hands-on Project Building',
      weeklyHours: 18,
      timeline: 'Summer Internship (3-6 months)',
    };
    await submitOnboarding(sample);
  }, [submitOnboarding]);

  return (
    <CareerContext.Provider
      value={{
        profile,
        hasOnboarded,
        recommendations,
        selectedCareer,
        skillGap,
        roadmap,
        completedMilestones,
        projects,
        chatMessages,
        activeView,
        aiStatus,
        loading,
        error,
        setActiveView,
        submitOnboarding,
        selectCareer,
        toggleMilestone,
        sendMentorMessage,
        getProgressMetrics,
        resetAllData,
        loadSampleProfile,
      }}
    >
      {children}
    </CareerContext.Provider>
  );
}

export function useCareer() {
  const context = useContext(CareerContext);
  if (!context) {
    throw new Error('useCareer must be used within a CareerProvider');
  }
  return context;
}
