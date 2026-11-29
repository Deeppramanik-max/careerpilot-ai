import { GoogleGenAI } from '@google/genai';
import { config } from '../config/env.js';
import { CAREER_BENCHMARKS } from '../data/careerBenchmarks.js';
import { analyzeSkillMatch } from '../utils/scoring.js';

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
   * Conversational completion for PilotBot Career Mentor
   */
  async generateChatResponse(messages, contextProfile) {
    const providerInfo = this.getActiveProvider();

    const systemPrompt = `You are PilotBot, the intelligent AI Career Mentor at CareerPilot AI (Tagline: "From Career Confusion to Career Clarity").
You are advising a student with the following profile:
- Name: ${contextProfile.name || 'Student'}
- Education: ${contextProfile.education || 'Undergraduate'} in ${contextProfile.degree || 'Computer Science / Engineering'}
- Career Interests: ${(contextProfile.interests || []).join(', ') || 'Software Development'}
- Current Assessed Skills: ${(contextProfile.skills || []).map(s => `${s.name} (${s.level})`).join(', ') || 'Beginner'}
- Active Target Career Track: ${contextProfile.targetCareerTitle || 'Software Engineer'}
- Career Readiness Score: ${contextProfile.readinessScore || 'N/A'}%

Tone & Guidelines:
- Highly encouraging, pragmatic, actionable, and structured.
- Answer questions directly with bullet points and realistic next steps.
- If asked about interviews, offer specific behavioral or technical questions.
- If asked about projects, give concrete feature sets that stand out to tech recruiters.
- Keep responses concise, clear, and professional.`;

    if (!providerInfo.isLiveAI) {
      // Deterministic Mentor Fallback
      const lastMsg = messages[messages.length - 1]?.content?.toLowerCase() || '';
      return {
        reply: this.getDeterministicMentorReply(lastMsg, contextProfile),
        providerInfo,
      };
    }

    try {
      if (providerInfo.provider === 'gemini') {
        if (!this.geminiClient) {
          this.geminiClient = new GoogleGenAI({ apiKey: config.gemini.apiKey });
        }

        const formattedContents = messages.map(m => ({
          role: m.sender === 'user' ? 'user' : 'model',
          parts: [{ text: m.content }]
        }));

        const response = await this.geminiClient.models.generateContent({
          model: config.gemini.model,
          contents: formattedContents,
          config: {
            systemInstruction: systemPrompt,
            temperature: 0.6,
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
            temperature: 0.6,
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
      console.warn('[AIService] Chat error, falling back to deterministic mentor:', err.message);
      return {
        reply: this.getDeterministicMentorReply(messages[messages.length - 1]?.content || '', contextProfile),
        providerInfo: { ...providerInfo, fallbackUsed: true, error: err.message },
      };
    }
  }

  getDeterministicMentorReply(lastMsg, profile) {
    const name = profile.name || 'there';
    const career = profile.targetCareerTitle || 'Software Development';
    const lmsg = lastMsg.toLowerCase();

    if (lmsg.includes('next') || lmsg.includes('learn') || lmsg.includes('focus')) {
      return `Hello ${name}! Based on your target track in **${career}**:
1. **Focus on Core Foundations**: Make sure your fundamental data structures, API communication, and core language proficiency are rock-solid.
2. **Review Missing Skills**: Check your Skill Gap analysis to target the highest-priority missing skill.
3. **Daily Cadence**: Dedicate 1-2 focused hours per day towards your active roadmap milestone. Would you like a specific topic breakdown for this week?`;
    }

    if (lmsg.includes('project') || lmsg.includes('portfolio') || lmsg.includes('build')) {
      return `Great question, ${name}! Recruiters look for portfolio projects that solve real problems rather than generic tutorial clones.
- **Solve a Domain Problem**: Build something with full CRUD, user authentication, and data visualization.
- **Showcase Edge Handling**: Implement optimistic UI, loading states, and responsive styling.
- **Write a Great README**: Include architectural diagrams, setup instructions, and live deployment links.
Take a look at the **Project Recommendations** tab for tailored project briefs designed specifically for your target track!`;
    }

    if (lmsg.includes('interview') || lmsg.includes('placement') || lmsg.includes('prep')) {
      return `Here is a high-impact preparation framework for your **${career}** interviews, ${name}:
1. **Technical Breadth**: Be ready to explain core language concepts, asynchronous execution, and database indexing.
2. **System Design & Tradeoffs**: Explain *why* you chose a specific technology over alternatives in your projects.
3. **STAR Method for Behavioral**: Prepare 3 stories covering challenges you overcame, teamwork, and learning new tools under deadline pressure.
Would you like to do a quick mock technical question right now?`;
    }

    if (lmsg.includes('resume') || lmsg.includes('cv')) {
      return `To make your resume stand out for **${career}** roles:
- Use the **XYZ formula**: *"Accomplished [X] as measured by [Y], by doing [Z]"*.
- Place your GitHub and live project links prominently at the top.
- Check the **Project Recommendations** section in CareerPilot AI — each project includes pre-formatted, impact-driven resume bullet points ready to copy!`;
    }

    return `Hello ${name}! As your CareerPilot Mentor, I'm here to help you navigate your journey into **${career}**.
You can ask me anything about:
- What technical skills to learn next
- Portfolio project architectures
- Internship & placement preparation
- Technical and behavioral interview strategies
What is your main focus this week?`;
  }
}

export const aiService = new AIService();
