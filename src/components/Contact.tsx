import { useEffect, useRef, useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const waMsg = `Hello, I am interested in your construction services.
Name: ${form.name || 'N/A'}
Phone: ${form.phone || 'N/A'}
Service: ${form.service || 'General Inquiry'}
Message: ${form.message || ''}`;

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 overflow-hidden" style={{ background: 'linear-gradient(180deg, #060F1E 0%, #0A1628 50%, #060F1E 100%)' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(212,160,23,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(212,160,23,0.02) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="section-label reveal">Get In Touch</div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 reveal delay-100">
            Start Your <span className="gold-text">Project</span>
          </h2>
          <div className="gold-divider mx-auto mb-6 reveal delay-200" />
          <p className="text-white/55 max-w-xl mx-auto text-base reveal delay-300">
            Contact us today for a free consultation and detailed estimate. We're ready to build your dream.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Contact cards */}
            {[
              {
                icon: Phone,
                label: 'Call Us',
                value: '+91 97675 51666',
                sub: 'Mon–Sat, 9am–7pm',
                href: 'tel:+919767551666',
                color: '#1E88E5',
              },
              {
                icon: MessageCircle,
                label: 'WhatsApp',
                value: '+91 97675 51666',
                sub: 'Quick response guaranteed',
                href: `https://wa.me/919767551666?text=${encodeURIComponent('Hello, I am interested in your construction services.')}`,
                color: '#25D366',
              },
              {
                icon: Mail,
                label: 'Email',
                value: 'vaishnaviconstruction703@gmail.com',
                sub: 'We reply within 24 hours',
                href: 'mailto:vaishnaviconstruction703@gmail.com',
                color: '#D4A017',
              },
              {
                icon: MapPin,
                label: 'Head Office',
                value: 'Paregaon Road, Yeola',
                sub: 'Nashik, Maharashtra',
                href: 'https://maps.google.com/?q=Paregaon+Road+Yeola+Nashik',
                color: '#C0392B',
              },
            ].map((c, i) => {
              const Icon = c.icon;
              return (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 rounded-2xl p-5 transition-all duration-300 hover:scale-[1.02] reveal delay-${(i + 1) * 100}`}
                  style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${c.color}25` }}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${c.color}18`, border: `1px solid ${c.color}35` }}>
                    <Icon size={20} style={{ color: c.color }} />
                  </div>
                  <div>
                    <div className="text-white/50 text-xs mb-0.5">{c.label}</div>
                    <div className="text-white font-semibold text-sm">{c.value}</div>
                    <div className="text-white/40 text-xs">{c.sub}</div>
                  </div>
                </a>
              );
            })}

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden reveal delay-500" style={{ height: '180px', background: 'linear-gradient(135deg, rgba(26,58,107,0.6), rgba(6,15,30,0.8))', border: '1px solid rgba(212,160,23,0.2)' }}>
              <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                <MapPin size={32} style={{ color: '#D4A017' }} />
                <div className="text-center">
                  <p className="text-white/80 text-sm font-semibold">Vaishnavi Construction</p>
                  <p className="text-white/60 text-xs">Paregaon Road, Yeola</p>
                  <p className="text-white/60 text-xs">Nashik, Maharashtra</p>
                </div>
                <a
                  href="https://maps.google.com/?q=Paregaon+Road+Yeola+Nashik"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-4 py-2 rounded-full"
                  style={{ background: 'rgba(212,160,23,0.15)', color: '#D4A017', border: '1px solid rgba(212,160,23,0.3)' }}
                >
                  Open in Maps
                </a>
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className="lg:col-span-3 reveal-right delay-200">
            <div className="glass-dark rounded-3xl p-8 sm:p-10">
              {submitted ? (
                <div className="flex flex-col items-center justify-center gap-6 py-12 text-center">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: 'rgba(37,211,102,0.15)', border: '2px solid rgba(37,211,102,0.4)' }}>
                    <CheckCircle size={36} style={{ color: '#25D366' }} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                  <p className="text-white/60 max-w-sm">
                    Thank you for reaching out. Our team will contact you within 24 hours.
                  </p>
                  <div className="flex gap-3">
                    <a href="tel:+919767551666" className="btn-red px-6 py-2.5 rounded-full text-sm font-bold">
                      Call Now
                    </a>
                    <a
                      href={`https://wa.me/919767551666?text=${encodeURIComponent(waMsg)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 rounded-full text-sm font-bold"
                      style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)', color: '#fff' }}
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <h3 className="text-xl font-bold text-white mb-2">Send Us a Message</h3>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-white/60 text-xs mb-1.5 font-medium">Full Name *</label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Rajesh Kulkarni"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 text-xs mb-1.5 font-medium">Phone Number *</label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="+91 98765 43210"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/60 text-xs mb-1.5 font-medium">Email Address</label>
                    <input
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      type="email"
                      placeholder="rajesh@example.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-white/60 text-xs mb-1.5 font-medium">Service Required *</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm transition-all"
                      style={{ color: form.service ? '#fff' : 'rgba(255,255,255,0.4)' }}
                    >
                      <option value="" className="bg-gray-900">Select a service</option>
                      <option value="Residential Construction" className="bg-gray-900">Residential Construction</option>
                      <option value="Commercial Construction" className="bg-gray-900">Commercial Construction</option>
                      <option value="Renovation & Remodeling" className="bg-gray-900">Renovation & Remodeling</option>
                      <option value="3D Design & Estimation" className="bg-gray-900">3D Design & Estimation</option>
                      <option value="General Inquiry" className="bg-gray-900">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white/60 text-xs mb-1.5 font-medium">Project Details</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your project requirements, location, budget, etc."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 transition-all resize-none"
                    />
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-gold flex items-center gap-2 px-7 py-3 rounded-full text-sm font-bold flex-1 sm:flex-none justify-center"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-gray-800 border-t-transparent rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          Send Message
                        </>
                      )}
                    </button>
                    <a
                      href={`https://wa.me/919767551666?text=${encodeURIComponent(waMsg)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-7 py-3 rounded-full text-sm font-bold flex-1 sm:flex-none justify-center"
                      style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)', color: '#fff' }}
                    >
                      <MessageCircle size={15} />
                      WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
