import { useEffect, useRef } from 'react';
import { Award, Shield, Zap, Users } from 'lucide-react';

const values = [
  { icon: Award, title: 'Excellence', desc: 'We deliver nothing short of the best — from materials to workmanship.' },
  { icon: Shield, title: 'Trust', desc: 'Transparent pricing, on-time delivery, and honest communication.' },
  { icon: Zap, title: 'Innovation', desc: 'Modern techniques and AI-powered planning for smarter builds.' },
  { icon: Users, title: 'Client Focus', desc: 'Your vision drives every decision we make on-site.' },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
              el.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 overflow-hidden" style={{ background: 'linear-gradient(180deg, #060F1E 0%, #0A1628 50%, #060F1E 100%)' }}>
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,160,23,0.06) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(30,136,229,0.08) 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="section-label reveal">About Us</div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 reveal delay-100">
              Building Maharashtra's <span className="gold-text">Future</span>
            </h2>
            <div className="gold-divider mb-8 reveal delay-200" />
            <p className="text-white/65 text-base leading-relaxed mb-6 reveal delay-300">
              Vaishnavi Construction, founded and led by <span className="text-yellow-400 font-semibold">Gaurav Wagh</span>, is one of Maharashtra's most trusted construction companies. We specialize in delivering premium residential and commercial projects that stand the test of time.
            </p>
            <p className="text-white/65 text-base leading-relaxed mb-8 reveal delay-400">
              With over 15 years of hands-on experience, our team combines traditional craftsmanship with modern AI-assisted design tools to bring your dream spaces to life — on time and within budget.
            </p>

            {/* Feature list */}
            <div className="flex flex-col gap-3 reveal delay-500">
              {['Premium Quality Standards', '3D Design & Cost Estimation', 'End-to-End Project Management', '100% On-Time Delivery Commitment'].map(item => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #D4A017, #F0C040)' }}>
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="#060F1E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-white/80 text-sm">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 reveal delay-600">
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-gold px-7 py-3 rounded-full text-sm font-bold"
              >
                Work With Us
              </button>
            </div>
          </div>

          {/* Right - Values grid */}
          <div className="grid grid-cols-2 gap-4">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className={`service-card rounded-2xl p-6 reveal delay-${(i + 2) * 100}`}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: 'rgba(212,160,23,0.12)', border: '1px solid rgba(212,160,23,0.25)' }}>
                  <Icon size={22} style={{ color: '#D4A017' }} />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Owners cards */}
        <div className="mt-20 grid md:grid-cols-2 gap-6 reveal delay-200">
          <div className="glass-dark rounded-3xl p-8 sm:p-10 border border-yellow-900/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,160,23,0.08) 0%, transparent 70%)', transform: 'translate(20%, -20%)' }} />
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 glow-gold" style={{ background: 'linear-gradient(135deg, #D4A017, #F0C040)' }}>
                <span className="text-2xl font-black text-gray-900">GW</span>
              </div>
              <div>
                <div className="section-label mb-1">Founder & Owner</div>
                <h3 className="text-xl font-bold text-white mb-2">Gaurav Wagh</h3>
                <p className="text-white/60 text-xs leading-relaxed">
                  Visionary builder with 15+ years of experience leading residential and commercial construction projects across Maharashtra.
                </p>
              </div>
            </div>
          </div>
          <div className="glass-dark rounded-3xl p-8 sm:p-10 border border-yellow-900/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,160,23,0.08) 0%, transparent 70%)', transform: 'translate(20%, -20%)' }} />
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 glow-gold" style={{ background: 'linear-gradient(135deg, #D4A017, #F0C040)' }}>
                <span className="text-2xl font-black text-gray-900">AW</span>
              </div>
              <div>
                <div className="section-label mb-1">Co-Owner</div>
                <h3 className="text-xl font-bold text-white mb-2">Appasaheb Wagh</h3>
                <p className="text-white/60 text-xs leading-relaxed">
                  Expert in project execution and quality management, ensuring every project meets our premium standards and timelines.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
