/**
 * Request validation middleware to ensure well-formed payloads.
 */

export function validateProfileBody(req, res, next) {
  const { profile } = req.body;
  if (!profile) {
    return res.status(400).json({
      success: false,
      error: 'Missing required field: "profile" object is required.',
    });
  }

  if (!profile.name || typeof profile.name !== 'string' || profile.name.trim() === '') {
    return res.status(400).json({
      success: false,
      error: 'Profile must include a valid student "name".',
    });
  }

  next();
}

export function validateSkillGapBody(req, res, next) {
  const { profile, careerId } = req.body;
  if (!profile || !careerId) {
    return res.status(400).json({
      success: false,
      error: 'Both "profile" and "careerId" are required for skill gap analysis.',
    });
  }
  next();
}

export function validateRoadmapBody(req, res, next) {
  const { profile, careerId } = req.body;
  if (!profile || !careerId) {
    return res.status(400).json({
      success: false,
      error: 'Both "profile" and "careerId" are required to generate a learning roadmap.',
    });
  }
  next();
}

export function validateProjectsBody(req, res, next) {
  const { profile, careerId } = req.body;
  if (!profile || !careerId) {
    return res.status(400).json({
      success: false,
      error: 'Both "profile" and "careerId" are required to recommend projects.',
    });
  }
  next();
}

export function validateChatBody(req, res, next) {
  const { message, profile } = req.body;
  if (!message || typeof message !== 'string' || message.trim() === '') {
    return res.status(400).json({
      success: false,
      error: 'A non-empty "message" string is required.',
    });
  }
  next();
}
