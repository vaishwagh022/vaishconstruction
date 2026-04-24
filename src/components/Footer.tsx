import { Phone, MessageCircle, Mail, MapPin, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const services = [
  'Residential Construction',
  'Commercial Construction',
  'Renovation & Remodeling',
  '3D Design & Estimation',
  'Project Management',
  'Transparent Pricing',
];

const socials = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Twitter, href: '#', label: 'Twitter' },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#030A16', borderTop: '1px solid rgba(212,160,23,0.15)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <img src="/vconstruction.png" alt="Vaishnavi Construction" className="h-14 w-auto object-contain mb-5" />
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Premium construction services across Maharashtra. Building dreams into reality with quality, trust, and innovation.
            </p>
            <div className="flex gap-3">
              {socials.map(s => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    <Icon size={16} className="text-white/60" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 tracking-wider uppercase" style={{ color: '#D4A017' }}>Quick Links</h4>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map(l => (
                <li key={l.label}>
                  <button
                    onClick={() => scrollTo(l.href)}
                    className="text-white/50 text-sm hover:text-yellow-400 transition-colors bg-transparent border-none cursor-pointer text-left"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 tracking-wider uppercase" style={{ color: '#D4A017' }}>Services</h4>
            <ul className="flex flex-col gap-2.5">
              {services.map(s => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo('#services')}
                    className="text-white/50 text-sm hover:text-yellow-400 transition-colors bg-transparent border-none cursor-pointer text-left"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 tracking-wider uppercase" style={{ color: '#D4A017' }}>Contact</h4>
            <div className="flex flex-col gap-4">
              <a href="tel:+919767551666" className="flex items-start gap-3 group">
                <Phone size={16} style={{ color: '#1E88E5' }} className="mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-white/80 text-sm group-hover:text-yellow-400 transition-colors">+91 97675 51666</div>
                  <div className="text-white/35 text-xs">Call Now</div>
                </div>
              </a>
              <a
                href="https://wa.me/919767551666?text=Hello, I am interested in your construction services."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group"
              >
                <MessageCircle size={16} style={{ color: '#25D366' }} className="mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-white/80 text-sm group-hover:text-yellow-400 transition-colors">WhatsApp Us</div>
                  <div className="text-white/35 text-xs">Quick Response</div>
                </div>
              </a>
              <a href="mailto:vaishnaviconstruction703@gmail.com" className="flex items-start gap-3 group">
                <Mail size={16} style={{ color: '#D4A017' }} className="mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-white/80 text-sm group-hover:text-yellow-400 transition-colors break-all">vaishnaviconstruction703@gmail.com</div>
                  <div className="text-white/35 text-xs">Email Us</div>
                </div>
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={16} style={{ color: '#C0392B' }} className="mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-white/80 text-sm">Paregaon Road, Yeola</div>
                  <div className="text-white/35 text-xs">Nashik, Maharashtra</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-5 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/35 text-xs text-center sm:text-left">
            &copy; {new Date().getFullYear()} Vaishnavi Construction. All rights reserved. Led by{' '}
            <span className="text-yellow-600/70">Gaurav Wagh & Appasaheb Wagh</span>.
          </p>
          <p className="text-white/25 text-xs">
            "You Can Dream It. We Can Build It."
          </p>
        </div>
      </div>
    </footer>
  );
}
