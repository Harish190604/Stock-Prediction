import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Chatbot() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Hi! I am the StockPulse AI Assistant. Ask me anything about this Stock Market Prediction project, our 16 tracked stocks, ML models, or technical indicators.',
    },
  ]);

  // Show chatbot only on the user side after login
  if (!user || user.role === 'admin') return null;

  const handleSend = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.chat(text);
      setMessages((prev) => [...prev, { role: 'bot', text: res.reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'bot', text: 'Unable to reach StockPulse AI Assistant right now.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div ref={containerRef} style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 100 }}>
      {open ? (
        <div
          style={{
            width: '340px',
            height: '440px',
            background: '#ffffff',
            borderRadius: '16px',
            border: '1px solid var(--border)',
            boxShadow: '0 16px 40px rgba(15, 23, 42, 0.18)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              background: 'linear-gradient(135deg, #0f766e, #2563eb)',
              color: '#fff',
              padding: '0.85rem 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontWeight: 700,
              fontSize: '0.95rem',
            }}
          >
            <span>StockPulse AI Chatbot</span>
            <button
              onClick={() => setOpen(false)}
              style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}
              aria-label="Close Chatbot"
            >
              <X size={18} />
            </button>
          </div>

          <div
            style={{
              flex: 1,
              padding: '0.85rem',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem',
              background: '#f8fafc',
            }}
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '82%',
                  padding: '0.6rem 0.85rem',
                  borderRadius: '12px',
                  fontSize: '0.86rem',
                  lineHeight: 1.5,
                  whiteSpace: 'pre-line',
                  background: m.role === 'user' ? '#0f766e' : '#ffffff',
                  color: m.role === 'user' ? '#ffffff' : '#0f172a',
                  border: m.role === 'user' ? 'none' : '1px solid var(--border)',
                }}
              >
                {m.text}
              </div>
            ))}
            {loading && (
              <div style={{ alignSelf: 'flex-start', fontSize: '0.8rem', color: 'var(--muted)' }}>
                Thinking...
              </div>
            )}
          </div>

          <form
            onSubmit={handleSend}
            style={{
              display: 'flex',
              gap: '0.5rem',
              padding: '0.65rem',
              borderTop: '1px solid var(--border)',
              background: '#ffffff',
            }}
          >
            <input
              className="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about stocks or predictions..."
              style={{ padding: '0.5rem 0.75rem', fontSize: '0.86rem' }}
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              style={{ padding: '0.5rem 0.75rem' }}
              aria-label="Send Message"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="btn btn-primary"
          style={{
            borderRadius: '999px',
            padding: '0.85rem 1.2rem',
            boxShadow: '0 8px 24px rgba(15, 118, 110, 0.35)',
          }}
        >
          <MessageCircle size={18} /> Stock AI Chat
        </button>
      )}
    </div>
  );
}
