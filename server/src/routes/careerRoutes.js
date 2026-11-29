import express from 'express';
import { careerController } from '../controllers/careerController.js';
import {
  validateProfileBody,
  validateSkillGapBody,
  validateRoadmapBody,
  validateProjectsBody,
  validateChatBody,
} from '../middleware/validator.js';

const router = express.Router();

router.get('/health', careerController.getHealth);
router.post('/career/recommendations', validateProfileBody, careerController.getRecommendations);
router.post('/career/skill-gap', validateSkillGapBody, careerController.getSkillGap);
router.post('/career/roadmap', validateRoadmapBody, careerController.getRoadmap);
router.post('/career/projects', validateProjectsBody, careerController.getProjects);
router.post('/career/chat', validateChatBody, careerController.chatWithMentor);

export default router;
