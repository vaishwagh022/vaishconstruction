import { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import img1 from  '../../public/img/img1.jpeg'
import img2 from  '../../public/img/img2.jpg'
import img3 from  '../../public/img/img3.jpeg'
import img4 from  '../../public/img/img4.jpeg'
const categories = ['All', 'Residential', 'Commercial', 'Design', 'Renovation'];

const projects = [
  {
    title: 'Premium Home, Nashik',
    category: 'Residential',
    location: 'Nashik',
    img: img1,
    size: 'large',
  },
  {
    title: '3BHK Home, Nashik',
    category: 'Residential',
    location: 'Nashik',
    img: img2,
    size: 'small',
  },
  {
    title: 'Duplex Home, Nashik',
    category: 'Residential',
    location: 'Nashik',
    img: img3,
    size: 'small',
  },
  {
    title: 'Modern Home, Nashik',
    category: 'Residential',
    location: 'Nashik',
    img: img4,
    size: 'large',
  },
  {
    title: 'Family Home, Nashik',
    category: 'Residential',
    location: 'Nashik',
    img: 'https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg?auto=compress&cs=tinysrgb&w=700',
    size: 'small',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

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
    <section id="projects" ref={sectionRef} className="relative py-24 overflow-hidden" style={{ background: 'linear-gradient(180deg, #080E1C 0%, #060F1E 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="section-label reveal">Our Portfolio</div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 reveal delay-100">
            Featured <span className="gold-text">Projects</span>
          </h2>
          <div className="gold-divider mx-auto mb-6 reveal delay-200" />
          <p className="text-white/55 max-w-xl mx-auto text-base reveal delay-300">
            A showcase of our finest work across Maharashtra — each project a testament to our commitment to excellence.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 reveal delay-300">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                active === cat
                  ? 'btn-gold'
                  : 'text-white/60 border border-white/10 hover:border-yellow-600/40 hover:text-yellow-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[200px] gap-4">
          {filtered.map((project, i) => (
            <div
              key={project.title + i}
              className={`project-card reveal delay-${(i % 4) * 100 + 100} ${project.size === 'large' ? 'col-span-2 row-span-2' : ''}`}
            >
              <img src={project.img} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
              <div className="project-overlay">
                <div className="flex items-end justify-between w-full">
                  <div>
                    <div className="text-xs font-semibold mb-1" style={{ color: '#D4A017' }}>{project.category}</div>
                    <div className="text-white font-bold text-sm sm:text-base">{project.title}</div>
                  </div>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ml-2" style={{ background: 'rgba(212,160,23,0.2)', border: '1px solid rgba(212,160,23,0.4)' }}>
                    <ExternalLink size={14} style={{ color: '#D4A017' }} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10 reveal delay-400">
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-outline px-8 py-3 rounded-full text-sm font-bold"
          >
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
}
