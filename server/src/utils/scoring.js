/**
 * Explainable skill matching and career suitability scoring.
 * Transparent heuristics comparing user's assessed skills against career benchmarks.
 */

const LEVEL_WEIGHTS = {
  'beginner': 1,
  'intermediate': 2,
  'advanced': 3,
};

export function scoreSkillLevel(level) {
  if (!level) return 0;
  return LEVEL_WEIGHTS[level.toLowerCase()] || 0;
}

/**
 * Calculates match percentage and identifies strengths/gaps between user skills and career requirements.
 */
export function analyzeSkillMatch(userSkills = [], requiredSkills = []) {
  if (!requiredSkills || requiredSkills.length === 0) {
    return {
      matchPercentage: 50,
      readinessScore: 50,
      strengths: [],
      improve: [],
      missing: [],
      skillDetails: [],
    };
  }

  // Create lookup for user skills (case-insensitive)
  const userSkillMap = new Map();
  userSkills.forEach(s => {
    if (s && s.name) {
      userSkillMap.set(s.name.toLowerCase().trim(), s.level || 'Beginner');
    }
  });

  let totalTargetWeight = 0;
  let earnedWeight = 0;
  const strengths = [];
  const improve = [];
  const missing = [];
  const skillDetails = [];

  requiredSkills.forEach(req => {
    const targetScore = scoreSkillLevel(req.targetLevel);
    totalTargetWeight += targetScore;

    // Check if user has this skill or something matching key terms
    let userLevel = null;
    const reqNameLower = req.name.toLowerCase();

    for (const [uName, uLvl] of userSkillMap.entries()) {
      if (reqNameLower.includes(uName) || uName.includes(reqNameLower.split(' ')[0])) {
        userLevel = uLvl;
        break;
      }
    }

    const currentScore = userLevel ? scoreSkillLevel(userLevel) : 0;
    earnedWeight += Math.min(currentScore, targetScore);

    const gap = Math.max(0, targetScore - currentScore);
    const detail = {
      name: req.name,
      category: req.category || 'Core',
      currentProficiency: userLevel || 'None',
      targetProficiency: req.targetLevel,
      priority: req.priority || (gap >= 2 ? 'Critical' : gap === 1 ? 'High' : 'Medium'),
      gapScore: gap,
      action: gap === 0 
        ? 'Skill verified. Continue applying in real-world projects.'
        : gap === 1
        ? `Level up from ${userLevel} to ${req.targetLevel} through advanced practice.`
        : `Start learning fundamentals of ${req.name} via recommended documentation.`
    };

    skillDetails.push(detail);

    if (currentScore >= targetScore && currentScore > 0) {
      strengths.push({ ...detail, status: 'STRENGTH' });
    } else if (currentScore > 0 && currentScore < targetScore) {
      improve.push({ ...detail, status: 'IMPROVE' });
    } else {
      missing.push({ ...detail, status: 'MISSING' });
    }
  });

  const rawPercentage = totalTargetWeight > 0 ? (earnedWeight / totalTargetWeight) * 100 : 50;
  // Bound suitability score between 25% and 98% for realistic feedback
  const matchPercentage = Math.min(98, Math.max(25, Math.round(rawPercentage)));

  return {
    matchPercentage,
    readinessScore: matchPercentage,
    strengths,
    improve,
    missing,
    skillDetails,
    summary: {
      totalRequired: requiredSkills.length,
      strengthsCount: strengths.length,
      improveCount: improve.length,
      missingCount: missing.length,
    }
  };
}
