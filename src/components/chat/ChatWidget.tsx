"use client";

import React, { useEffect, useRef, useState } from "react";
import { useChat } from "../../hooks/useChat";

export function ChatWidget() {
  const { messages, sendMessage, status, clearChat } = useChat();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Debug: confirm widget mounted in browser
    try {
      // eslint-disable-next-line no-console
      console.log('[ChatWidget] mounted');
    } catch (e) {}
  }, []);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages.length, open]);

  const handleSend = async () => {
    if (!input.trim()) return;
    await sendMessage(input.trim());
    setInput("");
  };

  return (
    <div>
      {/* Floating button with premium design */}
      <button
        aria-label="Open chat"
        onClick={() => setOpen((v) => !v)}
        style={{ 
          right: '1.5rem', 
          bottom: '1.5rem',
          boxShadow: '0 4px 12px rgba(224, 121, 77, 0.3)'
        }}
        className="fixed z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#6545ee] hover:bg-[#7960f5] text-white transition-all duration-300 hover:scale-105 active:scale-95"
      >
        {open ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        ) : (
          <div className="flex flex-col items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-0.5">
              <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z" />
              <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
            </svg>
            <span className="text-[10px] font-medium">Chat</span>
          </div>
        )}
      </button>

      {/* Chat panel matching the screenshot */}
      {open && (
        <div 
          className="fixed right-6 bottom-24 z-50 w-96 max-w-full rounded-xl bg-white shadow-2xl overflow-hidden"
          style={{
            animation: "slideUp 0.3s ease-out forwards",
            transformOrigin: "bottom right",
            boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(65, 60, 60, 0.1)"
          }}
        >
          {/* Header - Purple gradient as shown in the screenshot */}
          <div className="flex items-center justify-between bg-gradient-to-r from-[#6545ee] to-[#7960f5] px-5 py-4 text-white">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/>
                  <path d="M15 3v6h6"/>
                  <circle cx="10" cy="13" r="2"/>
                  <path d="m20 17-1.09-1.09a2 2 0 0 0-2.82 0L10 22"/>
                </svg>
              </div>
              <div className="text-xl font-medium tracking-wide">AllMart Assistant</div>
            </div>
            <div className="flex items-center">
              <div className="text-sm font-medium text-white bg-[#4d3ee1]/50 px-3 py-1 rounded-full mr-2">
                {status === 'typing...' ? 'Typing...' : 'Online'}
              </div>
              <button 
                onClick={clearChat}
                className="text-white/80 hover:text-white"
                title="Clear chat history"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6h18" />
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                  <line x1="10" y1="11" x2="10" y2="17" />
                  <line x1="14" y1="11" x2="14" y2="17" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div ref={listRef} className="max-h-96 overflow-y-auto py-5 px-4 space-y-4 bg-gray-50/90">
            {messages.map((m: { role: string; content: string }, idx: number) => (
              <div 
                key={idx} 
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                style={{
                  animation: `fadeIn 0.3s ease forwards ${idx * 0.1}s`,
                  opacity: 0
                }}
              >
                {m.role === "assistant" && (
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex-shrink-0 flex items-center justify-center mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4d3ee1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                      <path d="M12 17h.01" />
                    </svg>
                  </div>
                )}
                <div 
                  className={`relative max-w-[75%] rounded-[22px] px-5 py-3 ${m.role === "user" 
                    ? "bg-white text-gray-800 shadow-sm border border-gray-100" 
                    : "bg-white text-gray-800 shadow-sm border border-gray-100"}`}
                >
                  <p className="text-sm leading-relaxed">{m.content}</p>
                  <div className="absolute bottom-0.5 text-[10px] text-gray-400 right-3 opacity-80">
                    {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </div>
                </div>
                {m.role === "user" && (
                  <div className="h-10 w-10 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center ml-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
            {status === 'typing...' && (
              <div className="flex justify-start">
                <div className="rounded-[22px] bg-white shadow-sm border border-gray-100 px-4 py-2.5 flex items-center space-x-1">
                  <div className="w-2 h-2 rounded-full bg-[#6545ee]/60 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 rounded-full bg-[#6545ee]/60 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 rounded-full bg-[#6545ee]/60 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            )}
          </div>

          {/* Input - matching the screenshot design */}
          <div className="p-3 bg-white">
            <div className="flex gap-2 items-center rounded-full bg-gray-100 pr-2 overflow-hidden shadow-inner">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ask about products, orders, returns..."
                className="flex-1 bg-transparent border-0 px-4 py-3 text-sm placeholder-gray-500 focus:outline-none"
              />
              <button
                onClick={handleSend}
                className="rounded-full bg-[#a989ff] p-3 text-white disabled:opacity-50 transition-colors duration-200 hover:bg-[#9a7dff] hover:scale-105 active:scale-95"
                disabled={!input.trim()}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default ChatWidget;