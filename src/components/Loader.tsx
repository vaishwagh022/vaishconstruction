import { useEffect, useState } from 'react';

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`loader ${hidden ? 'hidden' : ''}`}>
      <img
        src="/vconstruction.png"
        alt="Vaishnavi Construction"
        className="h-20 w-auto object-contain"
        style={{ animation: 'fadeInUp 0.6s ease forwards' }}
      />
      <div className="flex flex-col items-center gap-3">
        <div className="loader-bar">
          <div className="loader-fill" />
        </div>
        <p className="text-white/40 text-xs tracking-widest uppercase">Loading Excellence...</p>
      </div>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
