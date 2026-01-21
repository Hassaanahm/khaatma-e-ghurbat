
import React, { useState, useRef, useEffect } from 'react';
import { getStylingAdvice } from '../services/geminiService';
import { PRODUCTS } from '../constants';
import { ChatMessage } from '../types';

export const StylistChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: "Salam. I am your personal jewelry stylist from khaatma-e-Ghurbat. Our name reflects our mission to empower artisans and end poverty through the beauty of craft. How can I help you find a piece that matches your style today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const responseText = await getStylingAdvice(input, messages, PRODUCTS);
    setMessages(prev => [...prev, { role: 'model', content: responseText }]);
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-[650px] w-full max-w-2xl mx-auto bg-white rounded-[32px] shadow-2xl overflow-hidden border border-stone-100">
      <div className="bg-[#3a5a2d] p-8 text-white flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
          </div>
          <div>
            <h3 className="text-xl font-black tracking-tight uppercase">AI Stylist</h3>
            <p className="text-[10px] text-white/70 uppercase tracking-widest font-bold">Heritage & Harmony</p>
          </div>
        </div>
        <div className="h-2 w-2 bg-green-400 rounded-full shadow-[0_0_8px_rgba(74,222,128,0.8)] animate-pulse" />
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-8 space-y-6 bg-[#faf9f6]"
      >
        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] rounded-[24px] px-6 py-4 text-sm leading-relaxed shadow-sm border ${
              msg.role === 'user' 
                ? 'bg-[#3a5a2d] text-white border-[#3a5a2d] rounded-tr-none' 
                : 'bg-white text-stone-800 border-stone-100 rounded-tl-none font-serif italic text-base'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white text-stone-400 px-6 py-4 rounded-[24px] shadow-sm border border-stone-100 rounded-tl-none animate-pulse italic text-sm">
              Consulting the artisans...
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="p-6 bg-white border-t border-stone-100 flex items-center space-x-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="I'm attending a traditional wedding..."
          className="flex-1 bg-stone-50 border-stone-200 focus:ring-2 focus:ring-[#3a5a2d] focus:border-[#3a5a2d] rounded-full px-6 py-4 text-sm outline-none transition-all"
        />
        <button 
          disabled={loading}
          className="bg-[#3a5a2d] text-white p-4 rounded-full hover:bg-[#2e4723] disabled:opacity-50 transition-all shadow-lg active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
        </button>
      </form>
    </div>
  );
};
