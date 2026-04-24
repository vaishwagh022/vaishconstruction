import { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles } from 'lucide-react';

type Message = { role: 'bot' | 'user'; text: string };

const quickReplies = [
  'Residential Construction',
  'Commercial Construction',
  '3D Design & Estimation',
  'Renovation',
  'Get a Quote',
  'Contact Info',
];

const responses: Record<string, string> = {
  'residential': "We build custom homes, villas, 2BHK/3BHK apartments, bungalows and more across Maharashtra. Our residential projects include 3D design visualization and detailed cost estimation. Want to get a quote? Call +91 97675 51666 or WhatsApp us!",
  'commercial': "Our commercial construction services cover offices, IT parks, retail spaces, warehouses and showrooms. We handle end-to-end project management with ISO certification. Reach Gaurav Wagh or Appasaheb Wagh at +91 97675 51666.",
  'design': "We provide advanced 3D floor plans and space visualization for your projects. See exactly how your space will look before we build it, plus accurate cost estimation. Get a free design consultation!",
  'renovation': "From complete home makeovers to kitchen/bathroom remodeling and structural repairs — our renovation experts handle it all. Call +91 97675 51666 for a site visit!",
  'quote': "To get a free quote, please fill the contact form on this page or call us directly at +91 97675 51666. You can also WhatsApp us with your project details for a faster response!",
  'contact': "You can reach us at:\n Phone: +91 97675 51666\n WhatsApp: wa.me/919767551666\n Address: Paregaon Road, Yeola, Nashik, Maharashtra\n Owners: Gaurav Wagh & Appasaheb Wagh",
  'price': "Our pricing depends on project scope, location, and materials. We offer transparent, milestone-based billing with no hidden costs. Contact us for a detailed estimate!",
  'quality': "We maintain the highest construction standards with rigorous quality checks, premium materials, and expert craftsmanship. Located in Yeola, Nashik, we serve clients across Maharashtra.",
  'experience': "Vaishnavi Construction has 15+ years of experience, 500+ completed projects, and 1200+ happy clients across Maharashtra. Led by Gaurav Wagh and Appasaheb Wagh.",
};

function getResponse(input: string): string {
  const l = input.toLowerCase();
  if (l.includes('residential') || l.includes('home') || l.includes('villa') || l.includes('house') || l.includes('apartment')) return responses.residential;
  if (l.includes('commercial') || l.includes('office') || l.includes('warehouse') || l.includes('retail')) return responses.commercial;
  if (l.includes('3d') || l.includes('design') || l.includes('estimation') || l.includes('visuali')) return responses.design;
  if (l.includes('renovat') || l.includes('remodel') || l.includes('repair')) return responses.renovation;
  if (l.includes('quote') || l.includes('price') || l.includes('cost') || l.includes('estimate') || l.includes('budget')) return responses.quote;
  if (l.includes('contact') || l.includes('phone') || l.includes('call') || l.includes('whatsapp') || l.includes('number')) return responses.contact;
  if (l.includes('quality') || l.includes('standard') || l.includes('yeola') || l.includes('nashik') || l.includes('address') || l.includes('location')) return responses.quality;
  if (l.includes('year') || l.includes('experi') || l.includes('project') || l.includes('client') || l.includes('gaurav') || l.includes('appasaheb')) return responses.experience;
  return "Thank you for your query! For the best assistance, please call us at +91 97675 51666 or WhatsApp us. Our expert team will address all your construction needs. You can also fill the contact form on this page!";
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: "Hi! I'm Vaishnavi AI Assistant. I can help you with construction queries, services, pricing, and more. How can I assist you today?" },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: 'user', text };
    setMessages(m => [...m, userMsg]);
    setInput('');
    setTimeout(() => {
      const botMsg: Message = { role: 'bot', text: getResponse(text) };
      setMessages(m => [...m, botMsg]);
    }, 700);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <>
      {/* Chat window */}
      <div className={`ai-chat glass-dark ${open ? 'open' : ''}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4" style={{ background: 'linear-gradient(135deg, rgba(212,160,23,0.15), rgba(21,101,192,0.15))', borderBottom: '1px solid rgba(212,160,23,0.2)' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #D4A017, #F0C040)' }}>
              <Bot size={16} style={{ color: '#060F1E' }} />
            </div>
            <div>
              <div className="text-white font-semibold text-sm">Vaishnavi AI</div>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="text-white/45 text-xs">Online</span>
              </div>
            </div>
          </div>
          <button onClick={() => setOpen(false)} className="text-white/50 hover:text-white transition-colors bg-transparent border-none cursor-pointer">
            <X size={18} />
          </button>
        </div>

        {/* Messages */}
        <div className="ai-chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={msg.role === 'bot' ? 'chat-msg-bot' : 'chat-msg-user'} style={{ whiteSpace: 'pre-line' }}>
              {msg.text}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick replies */}
        <div className="px-4 pb-2 flex gap-2 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {quickReplies.map(q => (
            <button
              key={q}
              onClick={() => send(q)}
              className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full transition-all hover:scale-105"
              style={{ background: 'rgba(212,160,23,0.12)', color: '#D4A017', border: '1px solid rgba(212,160,23,0.25)' }}
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="flex gap-2 p-4 pt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask about our services..."
            className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-white text-xs placeholder-white/30 focus:border-yellow-600/50"
          />
          <button
            type="submit"
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all hover:scale-110"
            style={{ background: 'linear-gradient(135deg, #D4A017, #F0C040)' }}
          >
            <Send size={13} style={{ color: '#060F1E' }} />
          </button>
        </form>
      </div>

      {/* Toggle button */}
      <div className="fab" style={{ bottom: '24px', right: '88px' }}>
        <button
          onClick={() => setOpen(o => !o)}
          className="fab-btn fab-ai"
          aria-label="AI Assistant"
          title="Chat with AI"
          style={{ position: 'relative' }}
        >
          {open ? <X size={20} style={{ color: '#060F1E' }} /> : <Sparkles size={20} style={{ color: '#060F1E' }} />}
          {!open && (
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-400 border-2" style={{ borderColor: '#060F1E' }} />
          )}
        </button>
      </div>
    </>
  );
}
