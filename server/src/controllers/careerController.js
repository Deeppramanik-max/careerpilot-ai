import { aiService } from '../services/aiService.js';
import { CAREER_BENCHMARKS } from '../data/careerBenchmarks.js';
import { analyzeSkillMatch } from '../utils/scoring.js';

export const careerController = {
  /**
   * Health check endpoint returning runtime status and AI provider configuration
   */
  async getHealth(req, res) {
    const aiStatus = aiService.getActiveProvider();
    return res.status(200).json({
      status: 'healthy',
      service: 'CareerPilot AI Backend',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      ai: aiStatus,
    });
  },

  /**
   * Generate 3-5 personalised career recommendations based on student profile
   */
  async getRecommendations(req, res) {
    try {
      const { profile } = req.body;
      const providerInfo = aiService.getActiveProvider();

      // Attempt live AI generation if available
      if (providerInfo.isLiveAI) {
        const prompt = `Student Profile:
Name: ${profile.name}
Education: ${profile.education} (${profile.degree}, Year ${profile.year})
Interests: ${(profile.interests || []).join(', ')}
Skills: ${(profile.skills || []).map(s => `${s.name} (${s.level})`).join(', ')}
Career Goal: ${profile.careerGoal || 'Tech industry role'}
Preferred Work Style: ${profile.companyType || 'Product Startup / High-growth Tech'}

Task: Analyze the student's profile and recommend the top 3 to 4 best matching tech career paths.
Return a JSON object with this exact structure:
{
  "recommendations": [
    {
      "id": "career-id-lowercase-hyphenated (e.g. frontend-developer, backend-developer, fullstack-developer, ai-ml-engineer, data-analyst, cybersecurity-analyst, cloud-engineer)",
      "title": "Exact Role Title",
      "suitabilityScore": 85,
      "description": "2-sentence overview of the role and its impact.",
      "whyMatch": "Explainable justification connecting student's specific skills and interests to this role.",
      "relevantExistingSkills": ["Skill 1", "Skill 2"],
      "skillsToImprove": ["Skill 3", "Skill 4"],
      "potentialChallenges": "Honest assessment of the main learning hurdle.",
      "suggestedFirstStep": "Immediate actionable first task.",
      "estimatedPrepTime": "4 - 6 months",
      "avgSalary": "$75,000 - $110,000 / yr",
      "marketOutlook": "High Demand (18% growth)"
    }
  ]
}`;
        const aiResult = await aiService.generateStructuredJSON(prompt);
        if (aiResult && Array.isArray(aiResult.recommendations) && aiResult.recommendations.length > 0) {
          return res.status(200).json({
            success: true,
            providerInfo,
            recommendations: aiResult.recommendations,
          });
        }
      }

      // Deterministic explainable recommendation engine
      const scoredCareers = Object.values(CAREER_BENCHMARKS).map(career => {
        const match = analyzeSkillMatch(profile.skills || [], career.requiredSkills);

        // Add interest bonus
        let interestBonus = 0;
        const interestList = (profile.interests || []).map(i => i.toLowerCase());
        const careerTitleLower = career.title.toLowerCase();

        if (interestList.some(int => careerTitleLower.includes(int.split(' ')[0]) || int.includes(careerTitleLower.split(' ')[0]))) {
          interestBonus = 12;
        }

        const finalScore = Math.min(97, Math.max(35, match.matchPercentage + interestBonus));

        const existingMatched = match.strengths.map(s => s.name);
        const toImprove = [...match.improve.map(s => s.name), ...match.missing.slice(0, 2).map(s => s.name)];

        return {
          id: career.id,
          title: career.title,
          suitabilityScore: finalScore,
          description: career.description,
          whyMatch: `Your background in ${profile.degree || 'Technology'} and interests in ${(profile.interests || []).slice(0, 2).join(' & ')} align with this path. You already have foundations in ${existingMatched.length > 0 ? existingMatched.slice(0, 3).join(', ') : 'core computer science'}.`,
          relevantExistingSkills: existingMatched.length > 0 ? existingMatched : ['Problem Solving', 'Computer Science Fundamentals'],
          skillsToImprove: toImprove.length > 0 ? toImprove : ['Production Frameworks', 'System Design'],
          potentialChallenges: `Mastering advanced production architecture and industry tooling required for high-scale applications.`,
          suggestedFirstStep: `Complete the ${career.roadmapPhases[0]?.title || 'Foundation phase'} and build your first benchmark project.`,
          estimatedPrepTime: career.estimatedPrepTime,
          avgSalary: career.avgSalary,
          marketOutlook: career.marketOutlook,
        };
      });

      // Sort by suitability score descending
      scoredCareers.sort((a, b) => b.suitabilityScore - a.suitabilityScore);
      const topRecommendations = scoredCareers.slice(0, 4);

      return res.status(200).json({
        success: true,
        providerInfo,
        recommendations: topRecommendations,
      });
    } catch (error) {
      console.error('[careerController] Recommendations error:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to generate career recommendations.',
      });
    }
  },

  /**
   * Perform comprehensive skill gap analysis for a chosen career
   */
  async getSkillGap(req, res) {
    try {
      const { profile, careerId } = req.body;
      const benchmark = CAREER_BENCHMARKS[careerId] || CAREER_BENCHMARKS['frontend-developer'];
      const providerInfo = aiService.getActiveProvider();

      // Calculate baseline analysis using explainable engine
      const baseMatch = analyzeSkillMatch(profile.skills || [], benchmark.requiredSkills);

      return res.status(200).json({
        success: true,
        careerId: benchmark.id,
        careerTitle: benchmark.title,
        providerInfo,
        readinessScore: baseMatch.readinessScore,
        strengths: baseMatch.strengths,
        improve: baseMatch.improve,
        missing: baseMatch.missing,
        skillDetails: baseMatch.skillDetails,
        summary: baseMatch.summary,
        notice: 'Skill requirements are indicative guidance based on industry benchmarks, not universal standards.',
      });
    } catch (error) {
      console.error('[careerController] Skill gap error:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to analyze skill gap.',
      });
    }
  },

  /**
   * Generate or retrieve customized 5-phase learning roadmap
   */
  async getRoadmap(req, res) {
    try {
      const { profile, careerId } = req.body;
      const benchmark = CAREER_BENCHMARKS[careerId] || CAREER_BENCHMARKS['frontend-developer'];
      const providerInfo = aiService.getActiveProvider();

      const studyHours = Number(profile.weeklyHours) || 15;
      const phases = benchmark.roadmapPhases.map(p => {
        // Adjust estimated weeks based on student's available weekly study hours
        const estimatedWeeks = Math.max(2, Math.round(p.estimatedHours / Math.max(5, studyHours)));
        return {
          ...p,
          estimatedWeeks,
          duration: `${estimatedWeeks} Weeks (${studyHours} hrs/wk)`,
          completed: false,
          milestones: p.topics.map((t, idx) => ({
            id: `m-${p.phase}-${idx}`,
            title: t,
            completed: false,
          }))
        };
      });

      return res.status(200).json({
        success: true,
        careerId: benchmark.id,
        careerTitle: benchmark.title,
        providerInfo,
        weeklyHours: studyHours,
        phases,
      });
    } catch (error) {
      console.error('[careerController] Roadmap error:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to generate roadmap.',
      });
    }
  },

  /**
   * Recommend 3 practical, portfolio-grade projects tailored to career track & skill gaps
   */
  async getProjects(req, res) {
    try {
      const { profile, careerId } = req.body;
      const benchmark = CAREER_BENCHMARKS[careerId] || CAREER_BENCHMARKS['frontend-developer'];
      const providerInfo = aiService.getActiveProvider();

      return res.status(200).json({
        success: true,
        careerId: benchmark.id,
        careerTitle: benchmark.title,
        providerInfo,
        projects: benchmark.projects,
      });
    } catch (error) {
      console.error('[careerController] Projects error:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to retrieve project recommendations.',
      });
    }
  },

  /**
   * Conversational guidance with PilotBot AI Mentor
   */
  async chatWithMentor(req, res) {
    try {
      const { message, messages = [], profile = {}, context = {} } = req.body;

      const conversationHistory = [...messages];
      if (conversationHistory.length === 0 || conversationHistory[conversationHistory.length - 1]?.content !== message) {
        conversationHistory.push({ sender: 'user', content: message });
      }

      // Merge context and profile so full student state is available
      const activeContext = {
        ...profile,
        ...context,
        student: context.student || profile.student || profile,
        selectedCareer: context.selectedCareer || profile.selectedCareer,
        skills: context.skills || profile.skills,
        skillGap: context.skillGap || profile.skillGap,
        roadmap: context.roadmap || profile.roadmap,
        completedMilestones: context.completedMilestones || profile.completedMilestones,
        projects: context.projects || profile.projects,
        metrics: context.metrics || profile.metrics,
      };

      const result = await aiService.generateChatResponse(conversationHistory, activeContext);

      return res.status(200).json({
        success: true,
        reply: result.reply,
        providerInfo: result.providerInfo,
      });
    } catch (error) {
      console.error('[careerController] Chat error:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to process chat message with Career Mentor.',
      });
    }
  }
};
