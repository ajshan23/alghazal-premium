'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, ArrowUp, Cpu, Hexagon, CircleUser, ChevronDown, RotateCcw, ArrowRight, Loader2 } from 'lucide-react';
import { Message } from '../types';
import ReactMarkdown from 'react-markdown';

const AIConsultant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Welcome to ALGHAZAL ALABYAD. I am the Alghazal Advisor. How may I assist in realizing your architectural vision today?" }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const suggestions = [
    "What is your design philosophy?",
    "Tell me about sustainable luxury.",
    "Do you handle commercial projects?",
    "How does the restoration process work?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [messages, isOpen]);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || inputText;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      // Add placeholder for model response
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          history: [...messages, userMsg],
          message: userMsg.text,
        }),
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullText = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          fullText += chunk;

          setMessages(prev => {
            const newHistory = [...prev];
            newHistory[newHistory.length - 1] = { role: 'model', text: fullText };
            return newHistory;
          });
        }
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Connection interrupted. Please contact our main office for immediate assistance." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([
      { role: 'model', text: "System recalibrated. How may I assist you with your next project?" }
    ]);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-8 right-8 z-50 p-4 rounded-full shadow-2xl transition-all duration-500 hover:scale-105 border border-white/10 group ${isOpen ? 'bg-white text-black rotate-90' : 'bg-obsidian text-gold-400'
          }`}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6 group-hover:animate-pulse" />}
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-4 md:right-8 w-[92vw] md:w-[450px] bg-charcoal/95 backdrop-blur-xl text-white rounded-2xl shadow-2xl z-40 transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) origin-bottom-right border border-white/10 flex flex-col overflow-hidden ${isOpen ? 'scale-100 opacity-100 translate-y-0 visible' : 'scale-90 opacity-0 translate-y-10 invisible pointer-events-none'
          }`}
        style={{ height: '650px', maxHeight: '80vh' }}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-obsidian to-charcoal p-5 flex items-center justify-between border-b border-white/5 select-none">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gold-500/10 border border-gold-500/30 rounded-lg">
              <Cpu className="w-4 h-4 text-gold-500" />
            </div>
            <div>
              <h3 className="text-white font-display font-bold text-sm tracking-widest uppercase">Alghazal Advisor</h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-[10px] text-white/40 font-mono uppercase tracking-wider">Online</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={clearChat} className="p-2 text-white/30 hover:text-gold-400 hover:text-gold-400 hover:bg-white/5 rounded-full transition-all" title="Reset Session">
              <RotateCcw className="w-4 h-4" />
            </button>
            <button onClick={() => setIsOpen(false)} className="p-2 text-white/30 hover:text-white hover:bg-white/5 rounded-full transition-all" title="Minimize">
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-transparent custom-scrollbar">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 animate-fade-up ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border shadow-lg mt-1 ${msg.role === 'user' ? 'bg-white border-white text-black' : 'bg-obsidian border-gold-500/30 text-gold-400'
                }`}>
                {msg.role === 'user' ? <CircleUser className="w-5 h-5" /> : <Hexagon className="w-4 h-4" />}
              </div>
              <div
                className={`p-4 text-sm leading-relaxed max-w-[85%] shadow-md rounded-2xl ${msg.role === 'user'
                  ? 'bg-white text-black rounded-tr-none'
                  : 'bg-white/5 text-gray-200 border border-white/5 rounded-tl-none backdrop-blur-sm'
                  }`}
              >
                <ReactMarkdown
                  components={{
                    p: ({ node, ...props }) => <p className="mb-2 last:mb-0" {...props} />,
                    ul: ({ node, ...props }) => <ul className="list-disc ml-4 mb-2 space-y-1" {...props} />,
                    li: ({ node, ...props }) => <li className="text-white/90" {...props} />,
                    strong: ({ node, ...props }) => <strong className="font-semibold text-gold-400" {...props} />,
                  }}
                >
                  {msg.text}
                </ReactMarkdown>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3 animate-pulse">
              <div className="w-8 h-8 rounded-full bg-obsidian border border-gold-500/30 flex items-center justify-center flex-shrink-0 mt-1">
                <Hexagon className="w-4 h-4 text-gold-400" />
              </div>
              <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none border border-white/5 flex items-center space-x-1.5">
                <div className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-bounce delay-100"></div>
                <div className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts (Only show if chat is short) */}
        {messages.length < 3 && !isLoading && (
          <div className="px-5 pb-2">
            <p className="text-[10px] text-white/30 uppercase tracking-widest mb-3 font-semibold">Suggested Inquiries</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(suggestion)}
                  className="text-xs text-white/70 bg-white/5 border border-white/10 px-3 py-2 rounded-lg hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all duration-300 text-left flex items-center gap-2 group"
                >
                  {suggestion}
                  <ArrowRight className="w-3 h-3 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="p-4 bg-obsidian/50 border-t border-white/5 backdrop-blur-md">
          <div className="relative flex items-end gap-2 bg-white/5 border border-white/10 rounded-xl p-2 focus-within:border-gold-500/50 focus-within:bg-white/10 transition-colors">
            <textarea
              ref={inputRef}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about design, materials, or our process..."
              rows={1}
              className="flex-1 bg-transparent border-none focus:ring-0 outline-none text-sm text-white placeholder-white/30 resize-none py-3 px-2 max-h-32 custom-scrollbar"
              style={{ minHeight: '44px' }}
            />
            <button
              onClick={() => handleSend()}
              disabled={!inputText.trim() || isLoading}
              className={`p-3 rounded-lg flex-shrink-0 transition-all duration-300 ${inputText.trim() && !isLoading
                ? 'bg-gold-500 text-black hover:bg-gold-400'
                : 'bg-white/5 text-white/20 cursor-not-allowed'
                }`}
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowUp className="w-4 h-4" />}
            </button>
          </div>
          <div className="text-center mt-2">
            <p className="text-[9px] text-white/20">AI responses are for informational purposes only.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AIConsultant;
