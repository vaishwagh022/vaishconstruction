import { useEffect, useRef } from 'react';
import { Home, Building2, Paintbrush, Wrench, ArrowRight, MessageCircle } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Residential Construction',
    desc: 'Custom homes, villas, and apartments built to your exact specifications. From foundation to finishing, every detail matters.',
    features: ['2BHK / 3BHK Homes', 'Villas & Bungalows', 'Apartment Complexes', 'Duplex Houses'],
    color: '#1E88E5',
    wa: 'Hello, I am interested in Residential Construction. Please share more details.',
    img: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Building2,
    title: 'Commercial Construction',
    desc: 'Office complexes, retail spaces, and industrial facilities engineered for durability and functionality.',
    features: ['Office Buildings', 'Retail & Showrooms', 'Warehouses', 'IT Parks'],
    color: '#D4A017',
    wa: 'Hello, I am interested in Commercial Construction. Please share more details.',
    img: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Wrench,
    title: 'Renovation & Remodeling',
    desc: 'Breathe new life into old spaces. Our renovation experts handle structural changes, modernization, and complete makeovers.',
    features: ['Full House Renovation', 'Kitchen & Bath Remodel', 'Structural Repairs', 'False Ceiling & Flooring'],
    color: '#C0392B',
    wa: 'Hello, I am interested in Renovation & Remodeling. Please share more details.',
    img: 'https://images.pexels.com/photos/1109541/pexels-photo-1109541.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Paintbrush,
    title: '3D Design & Estimation',
    desc: 'Advanced visualization and accurate cost estimation for your projects. See your space before we build it.',
    features: ['3D Floor Plans', 'Space Visualization', 'Cost Estimation', 'Design Consultation'],
    color: '#1E88E5',
    wa: 'Hello, I am interested in 3D Design & Estimation services. Please share more details.',
    img: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="relative py-24 overflow-hidden" style={{ background: 'linear-gradient(180deg, #060F1E 0%, #080E1C 100%)' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(212,160,23,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(212,160,23,0.02) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-label reveal">What We Do</div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 reveal delay-100">
            Our <span className="gold-text">Services</span>
          </h2>
          <div className="gold-divider mx-auto mb-6 reveal delay-200" />
          <p className="text-white/55 max-w-xl mx-auto text-base reveal delay-300">
            From concept to completion, we offer end-to-end construction solutions tailored to your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className={`service-card rounded-2xl overflow-hidden reveal delay-${(i % 2) * 200 + 200}`}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(6,15,30,0.3) 0%, rgba(6,15,30,0.85) 100%)' }} />
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `rgba(${s.color === '#D4A017' ? '212,160,23' : s.color === '#C0392B' ? '192,57,43' : '30,136,229'},0.25)`, border: `1px solid ${s.color}40` }}>
                      <Icon size={20} style={{ color: s.color }} />
                    </div>
                    <h3 className="text-white font-bold text-lg">{s.title}</h3>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <p className="text-white/60 text-sm leading-relaxed mb-5">{s.desc}</p>

                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {s.features.map(f => (
                      <div key={f} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: s.color }} />
                        <span className="text-white/65 text-xs">{f}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                      className="flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl transition-all hover:scale-105"
                      style={{ background: `${s.color}22`, color: s.color, border: `1px solid ${s.color}40` }}
                    >
                      Get Quote <ArrowRight size={14} />
                    </button>
                    <a
                      href={`https://wa.me/919767551666?text=${encodeURIComponent(s.wa)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl transition-all hover:scale-105"
                      style={{ background: 'rgba(37,211,102,0.1)', color: '#25D366', border: '1px solid rgba(37,211,102,0.3)' }}
                    >
                      <MessageCircle size={14} /> WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quality Banner */}
        <div className="mt-16 reveal delay-300">
          <div className="rounded-3xl p-8 sm:p-10 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(212,160,23,0.12) 0%, rgba(21,101,192,0.12) 100%)', border: '1px solid rgba(212,160,23,0.25)' }}>
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 80% 50%, rgba(212,160,23,0.08) 0%, transparent 60%)' }} />
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 relative z-10">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #D4A017, #F0C040)' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#060F1E" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <path d="M9 12l2 2 4-4"/>
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">Premium Quality Standards</h3>
                <p className="text-white/60 text-sm leading-relaxed max-w-2xl">
                  We maintain the highest construction standards with rigorous quality checks, premium materials, and expert craftsmanship. Your satisfaction is our guarantee.
                </p>
              </div>
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-gold px-6 py-3 rounded-full text-sm font-bold flex-shrink-0"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
