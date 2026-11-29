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
  HelpCircle,
  Briefcase
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';

const QUICK_PROMPTS = [
  'What should I focus on this week?',
  'How should I prepare for technical interviews?',
  'Which project should I build next for my portfolio?',
  'How do I prepare for placement season?',
  'How can I improve my resume bullets?',
  'Am I ready for an internship?',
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
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 h-[calc(100vh-5rem)] flex flex-col space-y-4">
      
      {/* Mentor Header */}
      <div className="glass-panel p-4 rounded-2xl border border-navy-700/80 flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue/20 to-brand-violet/20 border border-brand-blue/30 flex items-center justify-center text-brand-blue shadow-glow-blue">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-base font-bold text-white">PilotBot AI Mentor</h1>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-semibold bg-brand-violet/20 text-brand-violet border border-brand-violet/30">
                Context-Grounded
              </span>
            </div>
            <p className="text-xs text-slateText-muted">
              Advising {profile.name || 'Student'} on <strong className="text-slateText-secondary">{selectedCareer?.title || 'Tech Career Track'}</strong> ({metrics.readinessScore}% Readiness)
            </p>
          </div>
        </div>

        {/* AI Engine Status Pill */}
        <div className="hidden sm:flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold border bg-navy-850 border-navy-700">
          <span className={`w-2 h-2 rounded-full ${aiStatus.isLiveAI ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
          <span className="text-slateText-secondary">
            {aiStatus.isLiveAI ? `Live ${aiStatus.provider.toUpperCase()}` : 'Benchmark Engine'}
          </span>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 glass-panel p-4 rounded-2xl border border-navy-700/80 overflow-y-auto space-y-4">
        {chatMessages.map((msg) => {
          const isBot = msg.sender === 'bot';

          return (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 ${isBot ? '' : 'flex-row-reverse space-x-reverse'}`}
            >
              {/* Avatar */}
              <div className={`
                w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold border
                ${isBot 
                  ? 'bg-navy-800 text-brand-blue border-brand-blue/30 shadow-glow-blue' 
                  : 'bg-brand-blue text-white border-blue-400'}
              `}>
                {isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>

              {/* Message Bubble */}
              <div className={`
                max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed
                ${isBot 
                  ? 'bg-navy-850/90 text-slateText-primary border border-navy-700/80' 
                  : 'bg-gradient-to-r from-brand-blue to-blue-600 text-white font-medium shadow-sm'}
              `}>
                <div className="whitespace-pre-wrap font-sans">
                  {msg.content}
                </div>

                {/* Footnote on source */}
                {isBot && msg.providerInfo && (
                  <div className="mt-2 pt-2 border-t border-navy-700/50 flex items-center justify-between text-[10px] text-slateText-muted">
                    <span>
                      {msg.providerInfo.isLiveAI 
                        ? `Live AI: ${msg.providerInfo.provider} (${msg.providerInfo.model})`
                        : 'Structured Benchmark Advisor'}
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
            <div className="w-8 h-8 rounded-xl bg-navy-800 text-brand-blue border border-brand-blue/30 flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-navy-850 p-4 rounded-2xl border border-navy-700 flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-brand-blue animate-bounce" />
              <div className="w-2 h-2 rounded-full bg-brand-violet animate-bounce [animation-delay:0.2s]" />
              <div className="w-2 h-2 rounded-full bg-brand-cyan animate-bounce [animation-delay:0.4s]" />
              <span className="text-xs text-slateText-muted ml-2">PilotBot is thinking...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Row */}
      <div className="flex items-center space-x-2 overflow-x-auto py-1 shrink-0 no-scrollbar">
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            onClick={() => handleQuickPromptClick(prompt)}
            disabled={loading.chat}
            className="shrink-0 px-3 py-1.5 rounded-xl bg-navy-850 hover:bg-navy-800 border border-navy-700/80 text-slateText-secondary hover:text-white text-xs font-medium transition-colors"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Form Bar */}
      <form onSubmit={handleSend} className="shrink-0 flex items-center space-x-2">
        <input
          type="text"
          placeholder={`Ask PilotBot about ${selectedCareer?.title || 'your career track'}, interview prep, or projects...`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading.chat}
          className="flex-1 px-4 py-3 rounded-xl bg-navy-850 border border-navy-700 text-white placeholder-slateText-muted focus:outline-none focus:border-brand-blue transition-colors text-xs sm:text-sm"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading.chat}
          className="px-5 py-3 rounded-xl bg-brand-blue hover:bg-blue-600 disabled:opacity-50 text-white font-bold text-xs sm:text-sm flex items-center space-x-1.5 shadow-glow-blue transition-all"
        >
          <span>Send</span>
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
}
