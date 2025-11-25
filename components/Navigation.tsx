import React from 'react';
import { NAV_LINKS } from '../constants';

const Navigation: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-6 text-white bg-gradient-to-b from-black/80 to-transparent backdrop-blur-[2px]">
      <div className="text-2xl font-bold tracking-tighter uppercase font-['Syne'] cursor-pointer interactive mix-blend-difference">
        Aether
      </div>
      <div className="hidden md:flex gap-8 mix-blend-difference">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-sm uppercase tracking-widest hover:text-cyan-400 transition-colors interactive font-medium"
          >
            {link.label}
          </a>
        ))}
      </div>
      <button className="border border-white/20 px-6 py-2 rounded-full text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all interactive backdrop-blur-md bg-black/20">
        Pre-Order
      </button>
    </nav>
  );
};

export default Navigation;