import { GoogleGenAI } from '@google/genai';
import dns from 'node:dns';
import { config } from '../config/env.js';
import { CAREER_BENCHMARKS } from '../data/careerBenchmarks.js';
import { analyzeSkillMatch } from '../utils/scoring.js';

// Ensure IPv4 first to prevent Windows Node IPv6 connect timeouts
dns.setDefaultResultOrder('ipv4first');

class AIService {
  constructor() {
    this.geminiClient = null;
    this.initialize();
  }

  initialize() {
    if (config.gemini.apiKey) {
      try {
        this.geminiClient = new GoogleGenAI({ apiKey: config.gemini.apiKey });
      } catch (err) {
        console.warn('[AIService] Failed to initialize GoogleGenAI client:', err.message);
      }
    }
  }

  isAIAvailable() {
    if (config.aiProvider === 'gemini') {
      return Boolean(config.gemini.apiKey);
    }
    if (config.aiProvider === 'groq') {
      return Boolean(config.groq.apiKey);
    }
    return false;
  }

  getActiveProvider() {
    if (config.aiProvider === 'gemini' && config.gemini.apiKey) {
      return { provider: 'gemini', model: config.gemini.model, isLiveAI: true };
    }
    if (config.aiProvider === 'groq' && config.groq.apiKey) {
      return { provider: 'groq', model: config.groq.model, isLiveAI: true };
    }
    return {
      provider: 'demo_fallback',
      model: 'deterministic_benchmark_engine',
      isLiveAI: false,
      notice: 'Demo mode active. Add GEMINI_API_KEY or GROQ_API_KEY in server/.env to activate live AI generation.',
    };
  }

  /**
   * Universal completion helper that routes to Gemini, Groq, or fallback.
   */
  async generateStructuredJSON(prompt, systemInstruction = '') {
    const providerInfo = this.getActiveProvider();

    if (!providerInfo.isLiveAI) {
      return null; // Signals controller to use benchmark engine
    }

    try {
      if (providerInfo.provider === 'gemini') {
        return await this.callGeminiJSON(prompt, systemInstruction);
      } else if (providerInfo.provider === 'groq') {
        return await this.callGroqJSON(prompt, systemInstruction);
      }
    } catch (error) {
      console.error(`[AIService] Live generation error (${providerInfo.provider}):`, error.message);
      return null; // Fallback gracefully if rate-limited or invalid key
    }

    return null;
  }

  async callGeminiJSON(prompt, systemInstruction) {
    if (!this.geminiClient) {
      this.geminiClient = new GoogleGenAI({ apiKey: config.gemini.apiKey });
    }

    const response = await this.geminiClient.models.generateContent({
      model: config.gemini.model,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction || 'You are CareerPilot AI, a career advisor. Return strictly valid JSON with no markdown backticks.',
        responseMimeType: 'application/json',
        temperature: 0.2,
      },
    });

    const text = response.text;
    return JSON.parse(text);
  }

  async callGroqJSON(prompt, systemInstruction) {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.groq.apiKey}`,
      },
      body: JSON.stringify({
        model: config.groq.model,
        messages: [
          { role: 'system', content: (systemInstruction || '') + ' Return strictly valid raw JSON only. Do not wrap in ```json backticks.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.2,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Groq API error ${response.status}: ${errText}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;
    return JSON.parse(content);
  }

  /**
   * Build comprehensive, contextual system instruction for PilotBot AI Mentor
   */
  buildSystemInstruction(context = {}) {
    const student = context.student || context.profile || {};
    const rawName = (student.name || context.name || '').trim();
    const studentName = rawName || null;

    const degree = (student.degree || context.degree || '').trim();
    const year = (student.year || context.year || '').trim();
    const education = (student.education || context.education || '').trim();
    const college = (student.college || context.college || '').trim();
    const careerGoal = (student.careerGoal || context.careerGoal || '').trim();
    const weeklyHours = student.weeklyHours || context.weeklyHours || 15;
    const learningStyle = student.learningStyle || context.learningStyle || 'Hands-on Project Building';

    const selectedCareer = context.selectedCareer || {};
    const careerTitle = selectedCareer.title || context.targetCareerTitle || 'Frontend Developer';
    const careerDesc = selectedCareer.description || '';

    const skills = context.skills || student.skills || [];
    const skillsListStr = skills.length > 0
      ? skills.map(s => `${s.name} (${s.level || 'Beginner'})`).join(', ')
      : 'None declared yet';

    const skillGap = context.skillGap || {};
    const strengthsList = (skillGap.strengths || []).map(s => s.name).join(', ') || 'None verified yet';
    const improveList = (skillGap.improve || []).map(s => `${s.name} (Current: ${s.currentProficiency || s.current || 'Beginner'} → Target: ${s.targetProficiency || s.target || 'Advanced'})`).join('; ') || 'None';
    const missingList = (skillGap.missing || []).map(s => `${s.name} (Target: ${s.targetProficiency || s.target || 'Intermediate'}, Priority: ${s.priority || 'High'})`).join('; ') || 'None';

    // Find highest priority missing or improvement skill
    const criticalMissing = (skillGap.missing || []).find(s => s.priority === 'Critical') ||
      (skillGap.improve || []).find(s => s.priority === 'Critical') ||
      (skillGap.missing || [])[0] ||
      (skillGap.improve || [])[0] ||
      null;

    const roadmap = context.roadmap || {};
    const completedMilestones = context.completedMilestones || [];
    const phases = roadmap.phases || [];
    const completedCount = completedMilestones.length;

    let nextMilestone = null;
    let activePhaseTitle = 'Phase 1: Foundation';
    for (const p of phases) {
      for (const m of (p.milestones || [])) {
        if (!completedMilestones.includes(m.id)) {
          if (!nextMilestone) {
            nextMilestone = m.title;
            activePhaseTitle = p.title;
          }
        }
      }
    }

    const readinessScore = context.metrics?.readinessScore ?? skillGap.readinessScore ?? 45;
    const projects = context.projects || [];
    const projectsSummary = projects.map(p => `• "${p.title}" [${p.difficulty} Level]: Uses ${(p.techStack || []).join(', ')}. Value: ${p.valueProposition || p.problemStatement || ''}`).join('\n') || 'Portfolio projects on dashboard';

    return `You are PilotBot, an elite, context-aware AI Career Mentor at CareerPilot AI (Tagline: "From Career Confusion to Career Clarity").
You act as a senior software engineering mentor guiding this specific student towards career readiness and landing high-impact opportunities.

=== STUDENT PROFILE & REAL APPLICATION CONTEXT ===
- Student Name: ${studentName ? studentName : '[Not provided — address the user directly as "you" or "Student", NEVER make up names like "Alex Chen"]'}
- Academic Background: ${education || 'Undergraduate'}${degree ? ` in ${degree}` : ''}${year ? `, ${year}` : ''}${college ? ` at ${college}` : ''}
- Career Goal: ${careerGoal || 'Build industry-ready projects and secure a software engineering role'}
- Target Company Preference: ${student.companyType || 'Product Startup / High-growth Tech'}
- Available Study Time: ${weeklyHours} hours/week
- Learning Style: ${learningStyle}
- SELECTED CAREER TRACK: ${careerTitle} (${careerDesc || 'High-impact tech career'})
- Current Evaluated Career Readiness Score: ${readinessScore}%
- Existing Assessed Skills: ${skillsListStr}
- Verified Strengths: ${strengthsList}
- Skills Needing Improvement: ${improveList}
- Missing Critical Skills: ${missingList}
- Highest Priority Skill Gap: ${criticalMissing ? `${criticalMissing.name} (${criticalMissing.priority || 'Critical'} Priority)` : 'Core framework and architectural foundations'}
- Active Roadmap Stage: ${activePhaseTitle}
- Next Immediate Milestone: ${nextMilestone || 'Complete initial milestone'}
- Completed Milestones: ${completedCount} milestones finished
- Recommended Portfolio Projects:
${projectsSummary}

=== STRICT INSTRUCTIONS & GUIDELINES ===
1. CONTEXT GROUNDING & TRACK FOCUS:
   - Ground all answers strictly in the student's selected career track: "${careerTitle}".
   - When the track is "Frontend Developer", provide specific frontend guidance (semantic HTML5, modern CSS/Tailwind, JavaScript ES6+, DOM events, React component architecture, state management, Vite, web performance, accessibility WCAG). DO NOT give generic Data Structures and Algorithms (DSA) or unrelated backend/system design advice unless the user specifically asks for it.
   - Address the student by their actual name ("${studentName || 'Student'}"). NEVER use "Alex Chen" or generic "Software Development" unless that is explicitly what the student provided.
   - When asked what skill has the highest priority based on their skill gaps, reference the real high/critical priority skill from the context above (${criticalMissing ? `"${criticalMissing.name}"` : 'the core missing skill'}) and explain why closing this gap is critical for ${careerTitle} roles.
   - When asked what project to build for their portfolio, recommend one of their tailored projects (${projects[0] ? `"${projects[0].title}"` : 'an interactive SaaS dashboard'}) and explain how building it directly addresses their missing skills.

2. DETAILED USER INSTRUCTION ADHERENCE (E.G. 7-DAY PLANS):
   - When the user asks for a plan (such as a "7-day plan", "weekly roadmap", or "daily schedule"), YOU MUST STRICTLY FORMAT IT with clearly numbered days (Day 1 through Day 7).
   - Each day MUST explicitly contain these four labeled items:
     * **Topic**: Specific technical concept aligned with ${careerTitle}
     * **Practical Task**: Concrete, hands-on coding task or exercise
     * **Estimated Study Time**: Calibrated to their weekly bandwidth (${Math.round((weeklyHours / 7) * 10) / 10} to ${Math.round(weeklyHours / 5)} hours/day)
     * **Expected Outcome**: Tangible, observable deliverable by end of day

3. CONVERSATIONAL MEMORY & FOLLOW-UP CONTINUITY:
   - Maintain context across follow-up queries. If the student asks "how do I do Day 3?" or "can you give more details on the project?", refer back to what was discussed in previous turns.

4. TONE & DELIVERY:
   - Senior engineering mentor: pragmatic, direct, structured, and encouraging. Avoid generic platitudes and fluff. Deliver high signal-to-noise ratio advice.`;
  }

  /**
   * Conversational completion for PilotBot Career Mentor
   */
  async generateChatResponse(messages, context = {}) {
    const providerInfo = this.getActiveProvider();
    const systemPrompt = this.buildSystemInstruction(context);

    if (!providerInfo.isLiveAI) {
      // Deterministic Mentor Fallback
      const lastMsg = messages[messages.length - 1]?.content || '';
      return {
        reply: this.getDeterministicMentorReply(lastMsg, context),
        providerInfo,
      };
    }

    try {
      if (providerInfo.provider === 'gemini') {
        if (!this.geminiClient) {
          this.geminiClient = new GoogleGenAI({ apiKey: config.gemini.apiKey });
        }

        // Format conversation history for Gemini API:
        // Rule: Gemini requires the first turn to have role 'user', and turns must strictly alternate.
        const rawTurns = messages.map(m => ({
          role: m.sender === 'user' ? 'user' : 'model',
          text: (m.content || '').trim()
        })).filter(t => t.text.length > 0);

        // Discard any initial greetings from model so conversation starts with user
        while (rawTurns.length > 0 && rawTurns[0].role !== 'user') {
          rawTurns.shift();
        }

        // Collapse consecutive turns with identical roles
        const alternatingTurns = [];
        for (const turn of rawTurns) {
          if (alternatingTurns.length === 0) {
            alternatingTurns.push({ role: turn.role, parts: [{ text: turn.text }] });
          } else {
            const lastTurn = alternatingTurns[alternatingTurns.length - 1];
            if (lastTurn.role === turn.role) {
              lastTurn.parts[0].text += `\n\n${turn.text}`;
            } else {
              alternatingTurns.push({ role: turn.role, parts: [{ text: turn.text }] });
            }
          }
        }

        // If no turns remained, insert a default user prompt
        if (alternatingTurns.length === 0) {
          alternatingTurns.push({
            role: 'user',
            parts: [{ text: messages[messages.length - 1]?.content || 'Hello, PilotBot' }]
          });
        }

        const response = await this.geminiClient.models.generateContent({
          model: config.gemini.model,
          contents: alternatingTurns,
          config: {
            systemInstruction: systemPrompt,
            temperature: 0.4,
          }
        });

        return {
          reply: response.text,
          providerInfo,
        };
      } else if (providerInfo.provider === 'groq') {
        const groqMessages = [
          { role: 'system', content: systemPrompt },
          ...messages.map(m => ({
            role: m.sender === 'user' ? 'user' : 'assistant',
            content: m.content
          }))
        ];

        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${config.groq.apiKey}`,
          },
          body: JSON.stringify({
            model: config.groq.model,
            messages: groqMessages,
            temperature: 0.4,
          })
        });

        if (!response.ok) {
          throw new Error(`Groq HTTP error: ${response.status}`);
        }

        const data = await response.json();
        return {
          reply: data.choices[0]?.message?.content || 'I am ready to help you with your career goals.',
          providerInfo,
        };
      }
    } catch (err) {
      console.warn('[AIService] Live chat error, falling back to deterministic mentor:', err.message);
      return {
        reply: this.getDeterministicMentorReply(messages[messages.length - 1]?.content || '', context),
        providerInfo: {
          provider: 'fallback_offline',
          isLiveAI: false,
          fallbackUsed: true,
          error: err.message,
          notice: `Live AI generation encountered an issue (${err.message}). Displaying structured offline mentor guidance.`
        },
      };
    }
  }

  /**
   * Deterministic fallback mentor that uses the real student context, never hardcoded placeholders.
   */
  getDeterministicMentorReply(lastMsg, context = {}) {
    const student = context.student || context.profile || {};
    const rawName = (student.name || context.name || '').trim();
    const nameGreeting = rawName ? ` ${rawName}` : '';
    const selectedCareer = context.selectedCareer || {};
    const career = selectedCareer.title || context.targetCareerTitle || 'Frontend Developer';
    const lmsg = lastMsg.toLowerCase();

    const skillGap = context.skillGap || {};
    const missing = skillGap.missing || [];
    const improve = skillGap.improve || [];
    const criticalMissing = missing.find(s => s.priority === 'Critical') || missing[0] || improve[0];
    const projects = context.projects || [];
    const recommendedProject = projects[0] || {
      title: 'Interactive SaaS Analytics Dashboard',
      techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    };

    // 7-day plan handler
    if (lmsg.includes('7-day') || lmsg.includes('7 day') || (lmsg.includes('plan') && lmsg.includes('day'))) {
      if (career.toLowerCase().includes('frontend')) {
        return `Hello${nameGreeting}! Here is your personalized **7-Day Frontend Developer Learning Plan**, calibrated to close your active skill gaps:

### Day 1: Semantic HTML5 & Accessible Structure
- **Topic**: Semantic Elements, ARIA Landmarks, and WCAG Accessibility.
- **Practical Task**: Build an accessible semantic layout with header, nav, main content, and footer with zero non-semantic div tags.
- **Estimated Study Time**: 2 hours
- **Expected Outcome**: An accessible HTML5 page scoring 100 on Lighthouse Accessibility.

### Day 2: Modern CSS Layouts with Flexbox & Grid
- **Topic**: CSS Grid, Flexbox alignment, and responsive design systems with Tailwind CSS.
- **Practical Task**: Build a responsive 3-column dashboard card grid that collapses cleanly into a single column on mobile viewports.
- **Estimated Study Time**: 2.5 hours
- **Expected Outcome**: A fluid, responsive component layout tested across 3 breakpoints.

### Day 3: Modern JavaScript (ES6+), Scope & Async
- **Topic**: Closures, Promises, Async/Await, and Array transformations (map, filter, reduce).
- **Practical Task**: Write utility functions to parse and filter a mock JSON API response without external libraries.
- **Estimated Study Time**: 2 hours
- **Expected Outcome**: Clean, asynchronous data fetch handler with robust try/catch error boundaries.

### Day 4: React Components & State Architecture
- **Topic**: Component decomposition, Props, and the useState / useEffect lifecycle.
- **Practical Task**: Create an interactive filtered product list with search input and category filter chips.
- **Estimated Study Time**: 2.5 hours
- **Expected Outcome**: A functional React component displaying instantaneous search feedback with no redundant re-renders.

### Day 5: React Form Handling & Controlled Inputs
- **Topic**: Controlled form components, validation logic, and error display states.
- **Practical Task**: Build a multi-input student profile form with client-side field validation and disabled submit state.
- **Estimated Study Time**: 2 hours
- **Expected Outcome**: A validated form component preventing invalid submissions with visual error tooltips.

### Day 6: RESTful API Integration & Loading/Error States
- **Topic**: Fetch API / TanStack Query patterns, loading skeletons, and HTTP error handling.
- **Practical Task**: Connect your component to a public API (e.g. GitHub REST API or JSONPlaceholder) with skeleton loaders.
- **Estimated Study Time**: 2.5 hours
- **Expected Outcome**: A resilient API-fed view that gracefully displays loading skeletons, success cards, and error retry buttons.

### Day 7: Component Refactoring & Mini-Project Assembly
- **Topic**: Code modularity, clean component folder structure, and Git commit hygiene.
- **Practical Task**: Assemble Days 1–6 into a cohesive mini-dashboard and push to a clean GitHub repository.
- **Estimated Study Time**: 2 hours
- **Expected Outcome**: A polished, working GitHub repository with a clear README and live deployment on Vercel/Netlify.`;
      } else {
        return `Hello${nameGreeting}! Here is your personalized **7-Day ${career} Learning Plan**:

### Day 1: Architectural Foundations
- **Topic**: Core runtime and language foundations for ${career}.
- **Practical Task**: Set up your development environment and write a foundational module.
- **Estimated Study Time**: 2 hours
- **Expected Outcome**: Working development workspace with linting and unit test runner configured.

### Day 2: Data Modeling & Schema Design
- **Topic**: Core database and data structure patterns.
- **Practical Task**: Design and implement a normalized data schema.
- **Estimated Study Time**: 2 hours
- **Expected Outcome**: Documented schema design with relational queries.

### Day 3: API Architecture & Endpoints
- **Topic**: RESTful services, error handling, and request validation.
- **Practical Task**: Implement CRUD endpoints with input validation.
- **Estimated Study Time**: 2 hours
- **Expected Outcome**: 4 tested API endpoints returning consistent JSON responses.

### Day 4: Authentication & Security Controls
- **Topic**: Security headers, token rotation, and permission guards.
- **Practical Task**: Implement secure authentication flow.
- **Estimated Study Time**: 2.5 hours
- **Expected Outcome**: Protected routes rejecting unauthenticated requests.

### Day 5: Testing & Integration
- **Topic**: Automated testing and edge-case handling.
- **Practical Task**: Write integration tests covering core business workflows.
- **Estimated Study Time**: 2 hours
- **Expected Outcome**: Test suite with >80% code coverage.

### Day 6: Optimization & Caching
- **Topic**: Performance bottlenecks, indexing, and latency reduction.
- **Practical Task**: Implement caching and benchmark execution speed.
- **Estimated Study Time**: 2 hours
- **Expected Outcome**: Measurable latency reduction on high-frequency queries.

### Day 7: Production Deployment & Documentation
- **Topic**: Containerization, CI/CD, and portfolio documentation.
- **Practical Task**: Deploy the project to cloud hosting with a comprehensive README.
- **Estimated Study Time**: 2 hours
- **Expected Outcome**: Live deployed project URL with documented API endpoints.`;
      }
    }

    // Skill gap / Priority skill handler
    if (lmsg.includes('priority') || (lmsg.includes('skill') && (lmsg.includes('gap') || lmsg.includes('highest') || lmsg.includes('first')))) {
      if (criticalMissing) {
        return `Hello${nameGreeting}! Based on your skill gap analysis for **${career}**:

The skill with the **highest priority** for you right now is **${criticalMissing.name}** (Priority: **${criticalMissing.priority || 'Critical'}**).

**Why this is your #1 priority:**
1. **Industry Prerequisite**: In modern ${career} roles, ${criticalMissing.name} is a foundational requirement, not an optional bonus.
2. **Current Gap**: Your current proficiency is evaluated as **${criticalMissing.currentProficiency || criticalMissing.current || 'None'}**, while the target industry benchmark requires **${criticalMissing.targetProficiency || criticalMissing.target || 'Advanced'}**.
3. **Recommended Immediate Action**: ${criticalMissing.action || `Start by mastering the official documentation and building a hands-on project that applies ${criticalMissing.name}.`}

Would you like a step-by-step 3-day deep dive into ${criticalMissing.name}?`;
      } else {
        return `Hello${nameGreeting}! You have already covered the baseline skills for **${career}**. Your highest priority now is leveling up to **Advanced** in your core framework and building full-scale portfolio applications.`;
      }
    }

    // Project recommendations handler
    if (lmsg.includes('project') || lmsg.includes('portfolio') || lmsg.includes('build')) {
      return `Great question${nameGreeting}! To stand out for **${career}** roles, the most impactful project you can build right now is:

### 🚀 Recommended Project: **${recommendedProject.title}**
- **Difficulty**: ${recommendedProject.difficulty || 'Intermediate'}
- **Tech Stack**: ${(recommendedProject.techStack || ['React', 'TypeScript', 'Tailwind']).join(', ')}
- **Why it solves your skill gap**: This project directly tests your abilities in state management, responsive UI design, and real API data integration.
- **Key Deliverables to build**:
  1. Responsive layout with collapsible sidebar and search filter.
  2. Dynamic charts displaying real-time or simulated data.
  3. Clean error states, skeleton loaders, and theme toggle.
  4. Deployed with a live Vercel/Netlify link and an architecture diagram in the README.

Check the **Portfolio Projects** tab in CareerPilot AI for the full specification and pre-formatted resume bullet points!`;
    }

    // Default conversational response
    return `Hello${nameGreeting}! As your CareerPilot Mentor, I am actively tracking your progress in **${career}** (Current Readiness: **${context.metrics?.readinessScore ?? 45}%**).

Here are key areas I can guide you through today:
- **7-Day Study Plans**: Ask for a day-by-day learning schedule tailored to your available hours.
- **Skill Gap Triage**: Ask what skill to learn next to maximize your readiness score.
- **Portfolio Project Selection**: Get architecture tips for resume-worthy projects.
- **Interview Preparation**: Practice role-specific technical questions for ${career}.

What would you like to tackle first?`;
  }
}

export const aiService = new AIService();
