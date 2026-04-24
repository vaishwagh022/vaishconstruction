import { useEffect, useRef } from 'react';
import { Phone, MessageCircle, FileText, ChevronDown } from 'lucide-react';

const WHATSAPP_DEFAULT = 'Hello, I am interested in your construction services. Please get in touch with me.';

function Cityscape() {
  return (
    <svg viewBox="0 0 900 300" preserveAspectRatio="xMidYMax meet" className="w-full" style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F0C040" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#D4A017" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="blueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1E88E5" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#0A1628" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id="darkBlue" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1A3A6B" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#060F1E" stopOpacity="0.9" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* Far background buildings */}
      <rect x="0" y="160" width="50" height="140" fill="url(#darkBlue)" style={{ transformOrigin: '25px 300px', animation: 'buildRise 1.2s ease-out 0.1s both' }} />
      <rect x="55" y="120" width="40" height="180" fill="url(#darkBlue)" style={{ transformOrigin: '75px 300px', animation: 'buildRise 1.2s ease-out 0.2s both' }} />
      <rect x="100" y="140" width="60" height="160" fill="url(#darkBlue)" style={{ transformOrigin: '130px 300px', animation: 'buildRise 1.2s ease-out 0.3s both' }} />
      <rect x="750" y="140" width="55" height="160" fill="url(#darkBlue)" style={{ transformOrigin: '777px 300px', animation: 'buildRise 1.2s ease-out 0.15s both' }} />
      <rect x="810" y="110" width="45" height="190" fill="url(#darkBlue)" style={{ transformOrigin: '832px 300px', animation: 'buildRise 1.2s ease-out 0.25s both' }} />
      <rect x="860" y="150" width="40" height="150" fill="url(#darkBlue)" style={{ transformOrigin: '880px 300px', animation: 'buildRise 1.2s ease-out 0.05s both' }} />

      {/* Mid buildings */}
      <rect x="160" y="80" width="70" height="220" fill="url(#blueGrad)" style={{ transformOrigin: '195px 300px', animation: 'buildRise 1.4s ease-out 0.4s both' }} />
      <rect x="235" y="100" width="55" height="200" fill="url(#blueGrad)" style={{ transformOrigin: '262px 300px', animation: 'buildRise 1.4s ease-out 0.5s both' }} />
      <rect x="600" y="95" width="65" height="205" fill="url(#blueGrad)" style={{ transformOrigin: '632px 300px', animation: 'buildRise 1.4s ease-out 0.45s both' }} />
      <rect x="670" y="75" width="75" height="225" fill="url(#blueGrad)" style={{ transformOrigin: '707px 300px', animation: 'buildRise 1.4s ease-out 0.35s both' }} />

      {/* Foreground gold buildings */}
      <rect x="290" y="40" width="90" height="260" fill="url(#goldGrad)" style={{ transformOrigin: '335px 300px', animation: 'buildRise 1.6s ease-out 0.6s both' }} filter="url(#glow)" />
      <rect x="390" y="10" width="120" height="290" fill="url(#goldGrad)" style={{ transformOrigin: '450px 300px', animation: 'buildRise 1.6s ease-out 0.7s both' }} filter="url(#glow)" />
      <rect x="520" y="30" width="80" height="270" fill="url(#goldGrad)" style={{ transformOrigin: '560px 300px', animation: 'buildRise 1.6s ease-out 0.65s both' }} filter="url(#glow)" />

      {/* Windows on gold buildings */}
      {[300,310,320,330,340,350,360,370].map((x, i) =>
        [55, 75, 95, 115, 135, 155, 175, 195, 215, 235, 255, 275].map((y, j) => (
          <rect key={`w1-${i}-${j}`} x={x} y={y} width="8" height="6" fill="rgba(255,240,180,0.7)" style={{ animation: `pulseWindow ${1 + Math.random()}s ease-in-out ${Math.random()}s infinite alternate` }} />
        ))
      )}

      {/* Antenna */}
      <line x1="450" y1="10" x2="450" y2="-20" stroke="#F0C040" strokeWidth="2" opacity="0.8" />
      <circle cx="450" cy="-22" r="3" fill="#E74C3C" style={{ animation: 'pulseGoldAnim 1.5s ease-in-out infinite' }} />

      {/* Crane */}
      <g style={{ transformOrigin: '700px 280px', animation: 'craneSway 4s ease-in-out infinite' }}>
        <line x1="700" y1="280" x2="700" y2="60" stroke="#D4A017" strokeWidth="4" />
        <line x1="700" y1="60" x2="820" y2="70" stroke="#D4A017" strokeWidth="3" />
        <line x1="700" y1="60" x2="660" y2="65" stroke="#D4A017" strokeWidth="3" />
        <line x1="700" y1="280" x2="680" y2="200" stroke="#D4A017" strokeWidth="2" opacity="0.6" />
        <line x1="700" y1="280" x2="730" y2="200" stroke="#D4A017" strokeWidth="2" opacity="0.6" />
        {/* Hook */}
        <g style={{ animation: 'hookDrop 4s ease-in-out infinite' }}>
          <line x1="780" y1="70" x2="780" y2="130" stroke="#F0C040" strokeWidth="2" />
          <path d="M774 130 Q780 140 786 130" stroke="#F0C040" strokeWidth="2" fill="none" />
        </g>
        {/* Load */}
        <rect x="765" y="105" width="30" height="20" fill="rgba(212,160,23,0.4)" stroke="#D4A017" strokeWidth="1" style={{ animation: 'hookDrop 4s ease-in-out infinite' }} />
      </g>

      {/* Ground line */}
      <rect x="0" y="298" width="900" height="2" fill="rgba(212,160,23,0.3)" />
    </svg>
  );
}

function Particle({ style }: { style: React.CSSProperties }) {
  return <div className="particle" style={style} />;
}

const particles = Array.from({ length: 20 }, (_, i) => ({
  left: `${Math.random() * 100}%`,
  width: `${2 + Math.random() * 4}px`,
  height: `${2 + Math.random() * 4}px`,
  animationDuration: `${8 + Math.random() * 12}s`,
  animationDelay: `${Math.random() * 10}s`,
  background: i % 3 === 0 ? 'rgba(212,160,23,0.6)' : i % 3 === 1 ? 'rgba(30,136,229,0.5)' : 'rgba(192,57,43,0.4)',
}));

export default function Hero() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    setTimeout(() => {
      el.style.transition = 'opacity 1s ease, transform 1s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 300);
  }, []);

  const scrollDown = () => {
    const el = document.querySelector('#about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-bg min-h-screen flex flex-col justify-center relative">
      {/* Particles */}
      {particles.map((p, i) => (
        <Particle key={i} style={p} />
      ))}

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(212,160,23,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(212,160,23,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-60">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
            <div className="w-2 h-2 bg-green-400 rounded-full" style={{ animation: 'pulseGold 2s ease-in-out infinite' }} />
            <span className="text-xs font-semibold text-white/80 tracking-widest uppercase">Premium Construction Company</span>
          </div>

          {/* Heading */}
          <h1 ref={headingRef} className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] mb-6">
            <span className="text-white block">You Can</span>
            <span className="gold-text block">Dream It.</span>
            <span className="text-white block">We Can</span>
            <span style={{ color: '#E74C3C' }} className="block">Build It.</span>
          </h1>

          {/* Divider */}
          <div className="w-20 h-1 bg-gradient-to-r from-yellow-500 to-yellow-300 rounded mb-6" />

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-white/70 mb-3 font-light" style={{ opacity: 0, animation: 'fadeInUp 0.8s ease 0.8s forwards' }}>
            Led by <span className="text-yellow-400 font-semibold">Gaurav Wagh</span> — Building dreams into reality with precision, quality, and innovation.
          </p>

          <p className="text-sm text-white/50 mb-10 tracking-wide" style={{ opacity: 0, animation: 'fadeInUp 0.8s ease 1s forwards' }}>
            Residential · Commercial · Interior Design · Renovation
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4" style={{ opacity: 0, animation: 'fadeInUp 0.8s ease 1.2s forwards' }}>
            <button
              onClick={() => {
                const el = document.querySelector('#contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-gold flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold"
            >
              <FileText size={16} />
              Get a Free Quote
            </button>
            <a
              href="tel:+919767551666"
              className="btn-red flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold"
            >
              <Phone size={16} />
              Call Now
            </a>
            <a
              href={`https://wa.me/919767551666?text=${encodeURIComponent(WHATSAPP_DEFAULT)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold"
              style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)', color: '#fff' }}
            >
              <MessageCircle size={16} />
              WhatsApp Us
            </a>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-6 mt-12" style={{ opacity: 0, animation: 'fadeInUp 0.8s ease 1.4s forwards' }}>
            {[
              { val: '500+', label: 'Projects Done' },
              { val: '15+', label: 'Years Experience' },
              { val: '98%', label: 'Client Satisfaction' },
            ].map(s => (
              <div key={s.label} className="flex items-center gap-3">
                <div>
                  <div className="text-2xl font-black gold-text">{s.val}</div>
                  <div className="text-xs text-white/50 tracking-wide">{s.label}</div>
                </div>
                <div className="w-px h-8 bg-white/10 last:hidden" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* City skyline */}
      <div className="absolute bottom-0 left-0 right-0 h-72 sm:h-80 pointer-events-none">
        <Cityscape />
      </div>

      {/* Scroll cue */}
      <button
        onClick={scrollDown}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/40 hover:text-yellow-400 transition-colors"
        style={{ animation: 'bounce 2s ease-in-out infinite' }}
      >
        <ChevronDown size={28} />
      </button>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }
        @keyframes pulseGoldAnim {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes buildRise {
          from { transform: scaleY(0); opacity: 0; }
          to { transform: scaleY(1); opacity: 1; }
        }
        @keyframes craneSway {
          0%, 100% { transform: rotate(-2deg); }
          50% { transform: rotate(2deg); }
        }
        @keyframes hookDrop {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(10px); }
        }
      `}</style>
    </section>
  );
}
