import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar fixed top-0 left-0 right-0 z-50 ${scrolled ? 'scrolled' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">
          {/* Logo */}
          <a href="#home" onClick={() => handleNav('#home')} className="flex items-center gap-3 group">
            <img
              src="/vconstruction.png"
              alt="Vaishnavi Construction"
              className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map(l => (
              <button
                key={l.href}
                onClick={() => handleNav(l.href)}
                className="nav-link bg-transparent border-none cursor-pointer"
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+919767551666"
              className="flex items-center gap-2 btn-outline px-4 py-2 rounded-full text-sm"
            >
              <Phone size={15} />
              +91 97675 51666
            </a>
            <button
              onClick={() => handleNav('#contact')}
              className="btn-gold px-5 py-2 rounded-full text-sm"
            >
              Get a Quote
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden glass-dark transition-all duration-300 overflow-hidden ${
          open ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 pb-6 pt-2 flex flex-col gap-4">
          {links.map(l => (
            <button
              key={l.href}
              onClick={() => handleNav(l.href)}
              className="text-left text-white/85 font-medium py-2 border-b border-white/10 text-sm bg-transparent border-l-0 border-r-0 border-t-0 cursor-pointer hover:text-yellow-400 transition-colors"
            >
              {l.label}
            </button>
          ))}
          <div className="flex gap-3 mt-2">
            <a href="tel:+919767551666" className="btn-outline px-4 py-2 rounded-full text-sm flex-1 text-center">
              Call Now
            </a>
            <button onClick={() => handleNav('#contact')} className="btn-gold px-4 py-2 rounded-full text-sm flex-1">
              Get Quote
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
