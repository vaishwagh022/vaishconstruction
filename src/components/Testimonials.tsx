import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Kulkarni',
    role: 'Home Owner, Pune',
    text: "Vaishnavi Construction built our dream villa in Pune. Gaurav sir personally oversaw every detail. The quality is exceptional and they delivered ahead of schedule. Absolutely recommend!",
    rating: 5,
    project: 'Residential Villa',
    avatar: 'RK',
    color: '#1E88E5',
  },
  {
    name: 'Priya Sharma',
    role: 'Business Owner, Nashik',
    text: "We contracted Vaishnavi for our entire office complex. Their AI-based design tools helped us visualize the space before construction. The result exceeded our expectations!",
    rating: 5,
    project: 'Commercial Office',
    avatar: 'PS',
    color: '#D4A017',
  },
  {
    name: 'Amit Deshmukh',
    role: 'Property Developer, Mumbai',
    text: "I've worked with many contractors over 20 years in real estate. Vaishnavi Construction stands out for their professionalism, quality materials, and honest communication. Top-tier!",
    rating: 5,
    project: 'Apartment Complex',
    avatar: 'AD',
    color: '#C0392B',
  },
  {
    name: 'Sunita Patil',
    role: 'Interior Design Client, Aurangabad',
    text: "Their interior design team transformed our living space completely. The modular kitchen and false ceilings look stunning. Value for money and superb craftsmanship!",
    rating: 5,
    project: 'Interior Design',
    avatar: 'SP',
    color: '#1E88E5',
  },
  {
    name: 'Vikram Joshi',
    role: 'Renovation Client, Nagpur',
    text: "Our 30-year-old bungalow needed a complete makeover. Vaishnavi handled it brilliantly. Modern look, structural integrity, and completed in just 3 months. Truly impressive!",
    rating: 5,
    project: 'Full Renovation',
    avatar: 'VJ',
    color: '#D4A017',
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const go = (dir: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent(c => (c + dir + testimonials.length) % testimonials.length);
      setIsAnimating(false);
    }, 200);
  };

  useEffect(() => {
    const timer = setInterval(() => go(1), 5000);
    return () => clearInterval(timer);
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const visible = [
    testimonials[(current - 1 + testimonials.length) % testimonials.length],
    testimonials[current],
    testimonials[(current + 1) % testimonials.length],
  ];

  return (
    <section id="testimonials" ref={sectionRef} className="relative py-24 overflow-hidden" style={{ background: 'linear-gradient(180deg, #080E1C 0%, #060F1E 100%)' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(212,160,23,0.06) 0%, transparent 50%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="section-label reveal">Client Stories</div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 reveal delay-100">
            What Our <span className="gold-text">Clients Say</span>
          </h2>
          <div className="gold-divider mx-auto mb-6 reveal delay-200" />
        </div>

        {/* Desktop carousel - show 3 */}
        <div className="hidden lg:block reveal delay-200">
          <div className="grid grid-cols-3 gap-6 mb-8">
            {visible.map((t, i) => (
              <div
                key={t.name}
                className={`rounded-2xl p-7 transition-all duration-500 ${
                  i === 1
                    ? 'scale-105 z-10'
                    : 'scale-100 opacity-70'
                }`}
                style={{
                  background: i === 1
                    ? 'rgba(212,160,23,0.08)'
                    : 'rgba(255,255,255,0.02)',
                  border: i === 1
                    ? '1px solid rgba(212,160,23,0.4)'
                    : '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <Quote size={32} style={{ color: i === 1 ? '#D4A017' : 'rgba(255,255,255,0.2)' }} className="mb-4" />
                <p className="text-white/75 text-sm leading-relaxed mb-6">{t.text}</p>
                <div className="flex mb-4 gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} fill={i === 1 ? '#D4A017' : '#888'} style={{ color: i === 1 ? '#D4A017' : '#888' }} />
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0" style={{ background: `${t.color}30`, border: `1px solid ${t.color}50`, color: t.color }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-white/45 text-xs">{t.role}</div>
                  </div>
                  <div className="ml-auto">
                    <div className="text-xs px-3 py-1 rounded-full" style={{ background: 'rgba(212,160,23,0.12)', color: '#D4A017', border: '1px solid rgba(212,160,23,0.25)' }}>
                      {t.project}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile - single card */}
        <div className="lg:hidden reveal delay-200">
          <div
            className="rounded-2xl p-7 mb-6 transition-all duration-300"
            style={{
              background: 'rgba(212,160,23,0.07)',
              border: '1px solid rgba(212,160,23,0.35)',
              opacity: isAnimating ? 0 : 1,
              transform: isAnimating ? 'translateX(20px)' : 'translateX(0)',
            }}
          >
            <Quote size={28} style={{ color: '#D4A017' }} className="mb-4" />
            <p className="text-white/75 text-sm leading-relaxed mb-5">{testimonials[current].text}</p>
            <div className="flex mb-4 gap-1">
              {Array.from({ length: testimonials[current].rating }).map((_, j) => (
                <Star key={j} size={14} fill="#D4A017" style={{ color: '#D4A017' }} />
              ))}
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm" style={{ background: `${testimonials[current].color}30`, color: testimonials[current].color }}>
                {testimonials[current].avatar}
              </div>
              <div>
                <div className="text-white font-semibold text-sm">{testimonials[current].name}</div>
                <div className="text-white/45 text-xs">{testimonials[current].role}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => go(-1)}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)' }}
          >
            <ChevronLeft size={18} className="text-white/70" />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === current ? '24px' : '8px',
                  height: '8px',
                  background: i === current ? '#D4A017' : 'rgba(255,255,255,0.2)',
                }}
              />
            ))}
          </div>

          <button
            onClick={() => go(1)}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)' }}
          >
            <ChevronRight size={18} className="text-white/70" />
          </button>
        </div>
      </div>
    </section>
  );
}
