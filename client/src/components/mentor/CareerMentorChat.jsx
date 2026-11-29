import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  User,
  Sparkles,
  Cpu,
  RefreshCw,
  ArrowRight,
  Terminal,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Briefcase
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';

const QUICK_PROMPTS = [
  'Give me a 7-day Frontend Developer learning plan.',
  'What skill has the highest priority based on my skill gaps?',
  'What project would improve my portfolio?',
  'How should I prepare for technical interviews?',
  'How can I improve my resume bullets?',
  'What should I focus on this week?',
];

export function CareerMentorChat() {
  const {
    chatMessages,
    sendMentorMessage,
    loading,
    selectedCareer,
    profile,
    aiStatus,
    getProgressMetrics
  } = useCareer();

  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const metrics = getProgressMetrics();

  const studentName = profile?.name ? profile.name.trim() : null;
  const careerTitle = selectedCareer?.title || 'Frontend Developer';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, loading.chat]);

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!input.trim() || loading.chat) return;
    const text = input.trim();
    setInput('');
    await sendMentorMessage(text);
  };

  const handleQuickPromptClick = async (prompt) => {
    if (loading.chat) return;
    await sendMentorMessage(prompt);
  };

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-6rem)] flex flex-col space-y-3 animate-fadeIn">

      {/* Mentor Header Console */}
      <div className="p-4 rounded-3xl bg-[#111622] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0 shadow-card">
        <div className="flex items-center space-x-3.5">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 border border-blue-400/30 flex items-center justify-center text-white shadow-[0_0_18px_rgba(37,99,235,0.4)]">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-sm sm:text-base font-bold text-white tracking-tight">PilotBot AI Mentor</h1>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold bg-blue-500/15 text-blue-400 border border-blue-500/30">
                Grounded Engine
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Advising {studentName ? <strong className="text-white">{studentName}</strong> : 'you'} on <strong className="text-cyan-300">{careerTitle}</strong> ({metrics.readinessScore}% Readiness)
            </p>
          </div>
        </div>

        {/* AI Provider Status Pill */}
        <div className="flex items-center space-x-2">
          <div className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium border ${
            aiStatus.isLiveAI
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
              : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
          }`}>
            <span className={`w-2 h-2 rounded-full ${aiStatus.isLiveAI ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            <span>{aiStatus.isLiveAI ? `Live AI (${aiStatus.provider.toUpperCase()} / ${aiStatus.model})` : 'Deterministic Benchmark Engine'}</span>
          </div>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 sm:p-5 rounded-3xl bg-[#111622] border border-white/[0.08] overflow-y-auto space-y-4 shadow-card">
        {chatMessages.map((msg) => {
          const isBot = msg.sender === 'bot';
          const isFallback = msg.providerInfo && (msg.providerInfo.fallbackUsed || !msg.providerInfo.isLiveAI);

          return (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 ${isBot ? '' : 'flex-row-reverse space-x-reverse'}`}
            >
              {/* Avatar */}
              <div className={`
                w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold border
                ${isBot
                  ? 'bg-[#182030] text-blue-400 border-blue-500/30 shadow-[0_0_12px_rgba(37,99,235,0.25)]'
                  : 'bg-blue-600 text-white border-blue-400 shadow-sm'}
              `}>
                {isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>

              {/* Message Bubble */}
              <div className={`
                max-w-[88%] sm:max-w-[78%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed border transition-all
                ${isBot
                  ? 'bg-[#0E131E]/95 text-slate-200 border-white/[0.08] shadow-sm'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium border-blue-400/30 shadow-[0_0_15px_rgba(37,99,235,0.2)]'}
              `}>
                <div className="whitespace-pre-wrap font-sans space-y-2">
                  {msg.content}
                </div>

                {/* Transparency Footnote */}
                {isBot && msg.providerInfo && (
                  <div className="mt-3 pt-2 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-1 text-[10px] text-slate-500 font-mono">
                    <span className="flex items-center gap-1">
                      {isFallback ? (
                        <>
                          <AlertTriangle className="w-3 h-3 text-amber-400" />
                          <span className="text-amber-400">Offline Fallback Guidance</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400">Live Gemini Response ({msg.providerInfo.model})</span>
                        </>
                      )}
                    </span>
                    <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Loading Indicator */}
        {loading.chat && (
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 rounded-xl bg-[#182030] text-blue-400 border border-blue-500/30 flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-[#0E131E] p-4 rounded-2xl border border-white/[0.08] flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" />
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]" />
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce [animation-delay:0.4s]" />
              <span className="text-xs text-slate-400 ml-2 font-mono">PilotBot analyzing your context...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Carousel Matching Master Prompts */}
      <div className="flex items-center space-x-2 overflow-x-auto py-1 shrink-0 no-scrollbar">
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            onClick={() => handleQuickPromptClick(prompt)}
            disabled={loading.chat}
            className="shrink-0 px-3 py-1.5 rounded-full bg-[#111622] hover:bg-[#182030] border border-white/[0.08] hover:border-blue-500/40 text-slate-400 hover:text-white text-xs font-medium transition-all"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Message Form */}
      <form onSubmit={handleSend} className="shrink-0 flex items-center space-x-2">
        <input
          type="text"
          placeholder={`Ask PilotBot for a 7-day study plan, priority skills, portfolio ideas, or mock interview questions...`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading.chat}
          className="flex-1 px-4 py-3 rounded-full bg-[#111622] border border-white/[0.08] text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/60 focus:bg-[#141A28] transition-colors text-xs sm:text-sm"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading.chat}
          className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold text-xs sm:text-sm flex items-center space-x-1.5 shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all"
        >
          <span>Send</span>
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
}
