import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  Bot, 
  User as UserIcon, 
  Calendar as CalendarIcon, 
  Clock, 
  CheckCircle, 
  Loader2, 
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { GoogleGenerativeAI } from "@google/generative-ai";

// --- API Configuration ---
const API_KEY = "AIzaSyDnXChidOc5ov2Y4a0GWlN_TtZS9R6RZLI";
const genAI = new GoogleGenerativeAI(API_KEY);

// --- Components ---

const Header = () => (
  <header className="header animate-fade-in" style={{ padding: '2rem', textAlign: 'center' }}>
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
      <Sparkles color="var(--primary)" size={32} />
      <h1 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: '800' }}>Sync AI</h1>
    </div>
    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Your intelligent scheduling partner</p>
  </header>
);

const MessageBubble = ({ message }) => {
  const isBot = message.role === 'bot';
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      style={{
        alignSelf: isBot ? 'flex-start' : 'flex-end',
        maxWidth: '85%',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        marginBottom: '1.5rem'
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        flexDirection: isBot ? 'row' : 'row-reverse',
        color: 'var(--text-muted)',
        fontSize: '0.8rem',
        fontWeight: '600'
      }}>
        {isBot ? <Bot size={14} /> : <UserIcon size={14} />}
        {isBot ? 'SYNC ASSISTANT' : 'YOU'}
      </div>
      <div className="glass-card" style={{
        padding: '1.25rem',
        borderRadius: isBot ? '4px 24px 24px 24px' : '24px 4px 24px 24px',
        backgroundColor: isBot ? 'var(--card-bg)' : 'rgba(139, 92, 246, 0.2)',
        border: isBot ? '1px solid var(--border-color)' : '1px solid var(--primary)',
        color: 'var(--text-main)',
        lineHeight: '1.6',
        fontSize: '1rem',
        boxShadow: isBot ? '0 10px 15px -3px rgba(0, 0, 0, 0.3)' : '0 10px 15px -3px rgba(139, 92, 246, 0.2)'
      }}>
        {message.text}
        
        {message.bookingDetails && (
          <div style={{ 
            marginTop: '1rem', 
            paddingTop: '1rem', 
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)' }}>
              <CheckCircle size={16} />
              <span style={{ fontWeight: '700', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Booking Details</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>DATE</p>
                <p style={{ fontWeight: '600', fontSize: '0.9rem' }}>{message.bookingDetails.date}</p>
              </div>
              <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>TIME</p>
                <p style={{ fontWeight: '600', fontSize: '0.9rem' }}>{message.bookingDetails.time}</p>
              </div>
            </div>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>TYPE</p>
              <p style={{ fontWeight: '600', fontSize: '0.9rem' }}>{message.bookingDetails.type}</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

// --- Main App Component ---

export default function App() {
  const [messages, setMessages] = useState([
    { 
      role: 'bot', 
      text: "Hello! I'm your Sync Assistant. I can help you schedule a meeting in seconds. What kind of meeting would you like to book, and when works for you?" 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const processWithAI = async (userInput) => {
    setIsLoading(true);
    try {
      const model = genAI.getGenerativeModel({ 
        model: "gemini-2.0-flash",
        systemInstruction: `You are a professional scheduling assistant for "Sync AI". 
        Your goal is to extract meeting details (Date, Time, Type) from the user's input.
        If details are missing, politely ask for them. 
        Types are: "Quick Sync" (15m), "Product Review" (30m), "Strategy Session" (60m).
        
        Today's date is ${new Date().toLocaleDateString()}.
        
        Response format (JSON):
        {
          "reply": "Polite response text",
          "isBookingConfirmed": boolean,
          "bookingDetails": {
            "date": "string or null",
            "time": "string or null",
            "type": "string or null"
          }
        }`
      });

      // Gemini requires history to start with user role
      const history = messages
        .map(m => ({
          role: m.role === 'bot' ? 'model' : 'user',
          parts: [{ text: m.text }]
        }))
        .filter((_, i, arr) => {
          // If it's the first message, it MUST be user
          if (i === 0) return arr[i].role === 'user';
          return true;
        });

      const chat = model.startChat({
        history: history,
        generationConfig: {
            responseMimeType: "application/json",
        },
      });

      const result = await chat.sendMessage(userInput);
      const response = JSON.parse(result.response.text());

      setMessages(prev => [...prev, { 
        role: 'bot', 
        text: response.reply,
        bookingDetails: response.isBookingConfirmed ? response.bookingDetails : null
      }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "I'm sorry, I encountered an error. Please try again or refresh." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    processWithAI(userMessage);
  };

  const resetChat = () => {
    setMessages([{ 
      role: 'bot', 
      text: "Chat reset! How can I help you schedule your next meeting?" 
    }]);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%', height: '100vh', display: 'flex', flexDirection: 'column', padding: '1rem' }}>
      <Header />
      
      <main className="glass-card" style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        overflow: 'hidden',
        marginTop: '1rem',
        position: 'relative'
      }}>
        {/* Chat History */}
        <div style={{ 
          flex: 1, 
          overflowY: 'auto', 
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column'
        }}>
          {messages.map((msg, i) => (
            <MessageBubble key={i} message={msg} />
          ))}
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}
            >
              <Loader2 className="animate-spin" size={16} />
              Sync is thinking...
            </motion.div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div style={{ 
          padding: '1.5rem', 
          borderTop: '1px solid var(--border-color)',
          backgroundColor: 'rgba(0,0,0,0.1)'
        }}>
          <form onSubmit={handleSend} style={{ display: 'flex', gap: '10px', position: 'relative' }}>
            <button 
              type="button" 
              onClick={resetChat}
              className="icon-btn" 
              style={{ borderRadius: '14px', width: '48px', height: '48px' }}
              title="Reset Chat"
            >
              <RefreshCw size={18} />
            </button>
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g., Book a Strategy Session for Friday at 3pm"
              style={{
                flex: 1,
                backgroundColor: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--glass-border)',
                borderRadius: '16px',
                padding: '0 1.25rem',
                color: 'white',
                fontSize: '1rem',
                outline: 'none',
                height: '48px',
                transition: 'all 0.2s ease'
              }}
              className="chat-input"
            />
            <button 
              type="submit" 
              disabled={isLoading || !input.trim()}
              style={{
                backgroundColor: 'var(--primary)',
                color: 'white',
                borderRadius: '16px',
                width: '48px',
                height: '48px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: isLoading || !input.trim() ? 0.5 : 1,
                boxShadow: '0 4px 12px var(--primary-glow)'
              }}
            >
              <Send size={18} />
            </button>
          </form>
          <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.75rem' }}>
            AI Assistant may provide inaccurate date estimations. Always confirm dates.
          </p>
        </div>
      </main>

      <footer style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
        Built with Google Gemini & Antigravity
      </footer>

      <style>{`
        .icon-btn {
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          color: var(--text-main);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }
        .icon-btn:hover {
          background: var(--glass-border);
          color: var(--primary);
        }
        .chat-input:focus {
          border-color: var(--primary);
          background: rgba(255,255,255,0.08);
          box-shadow: 0 0 0 4px var(--primary-glow);
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
}
