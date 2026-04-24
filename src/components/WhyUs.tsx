import { useEffect, useRef, useState } from 'react';
import { CheckCircle, Clock, Star, Headphones, Award, Cpu } from 'lucide-react';

const stats = [
  { value: 500, suffix: '+', label: 'Projects Completed', icon: CheckCircle, color: '#D4A017' },
  { value: 15, suffix: '+', label: 'Years of Experience', icon: Clock, color: '#1E88E5' },
  { value: 1200, suffix: '+', label: 'Happy Clients', icon: Star, color: '#C0392B' },
  { value: 98, suffix: '%', label: 'Satisfaction Rate', icon: Award, color: '#D4A017' },
];

const reasons = [
  {
    icon: Award,
    title: 'Premium Quality',
    desc: 'We maintain the highest construction standards ensuring durability, safety, and excellence in every project.',
    color: '#D4A017',
  },
  {
    icon: Cpu,
    title: '3D Design & Estimation',
    desc: 'Advanced 3D visualization and accurate cost estimation for your projects before construction begins.',
    color: '#1E88E5',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    desc: '100% commitment to project timelines with real-time progress tracking for clients.',
    color: '#C0392B',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    desc: 'Dedicated project managers and support team available round the clock for your queries.',
    color: '#D4A017',
  },
  {
    icon: CheckCircle,
    title: 'Transparent Pricing',
    desc: 'No hidden costs. Detailed quotations and milestone-based payment structure.',
    color: '#1E88E5',
  },
  {
    icon: Star,
    title: 'Premium Materials',
    desc: 'We source only the finest construction materials from certified suppliers.',
    color: '#C0392B',
  },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const step = target / (duration / 16);
          let current = 0;
          const timer = setInterval(() => {
            current = Math.min(current + step, target);
            setCount(Math.floor(current));
            if (current >= target) clearInterval(timer);
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function WhyUs() {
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
    <section id="why-us" ref={sectionRef} className="relative py-24 overflow-hidden" style={{ background: 'linear-gradient(180deg, #060F1E 0%, #0A1628 50%, #060F1E 100%)' }}>
      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-[600px] h-[600px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(212,160,23,0.05) 0%, transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className={`counter-card rounded-2xl p-6 text-center reveal delay-${(i + 1) * 100}`}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: `${s.color}18`, border: `1px solid ${s.color}35` }}>
                  <Icon size={22} style={{ color: s.color }} />
                </div>
                <div className="text-3xl sm:text-4xl font-black mb-1" style={{ color: s.color }}>
                  <AnimatedCounter target={s.value} suffix={s.suffix} />
                </div>
                <div className="text-white/55 text-sm font-medium">{s.label}</div>
              </div>
            );
          })}
        </div>

        {/* Heading */}
        <div className="text-center mb-14">
          <div className="section-label reveal">Why Vaishnavi</div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 reveal delay-100">
            Why Choose <span className="gold-text">Us?</span>
          </h2>
          <div className="gold-divider mx-auto mb-6 reveal delay-200" />
          <p className="text-white/55 max-w-xl mx-auto text-base reveal delay-300">
            We don't just build structures — we build trust, relationships, and legacies.
          </p>
        </div>

        {/* Reasons grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <div key={r.title} className={`service-card rounded-2xl p-7 reveal delay-${(i % 3) * 100 + 200}`}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: `${r.color}15`, border: `1px solid ${r.color}30` }}>
                  <Icon size={22} style={{ color: r.color }} />
                </div>
                <h3 className="text-white font-bold text-lg mb-3">{r.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{r.desc}</p>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 reveal delay-300">
          <div className="rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1A3A6B 50%, #0A1628 100%)', border: '1px solid rgba(212,160,23,0.3)' }}>
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(212,160,23,0.1) 0%, transparent 60%)' }} />
            <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4 relative z-10">
              Ready to Build Your <span className="gold-text">Dream?</span>
            </h3>
            <p className="text-white/60 mb-8 max-w-xl mx-auto relative z-10">
              Get a free consultation and detailed project estimate from our expert team today.
            </p>
            <div className="flex flex-wrap justify-center gap-4 relative z-10">
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-gold px-8 py-3.5 rounded-full text-sm font-bold"
              >
                Get  Estimate
              </button>
              <a
                href="tel:+919767551666"
                className="btn-outline px-8 py-3.5 rounded-full text-sm font-bold"
              >
                Call +91 97675 51666
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}