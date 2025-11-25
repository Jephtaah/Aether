import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-gray-500 py-12 px-6 border-t border-gray-900">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0">
           <h2 className="text-2xl font-bold text-white font-syne mb-2">AETHER</h2>
           <p className="text-xs max-w-xs">
             The future is not a destination. It is a simulation.
           </p>
        </div>
        <div className="flex gap-8 text-sm">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Support</a>
        </div>
      </div>
      <div className="text-center mt-12 text-[10px] uppercase tracking-widest opacity-30">
        © 2024 Aether Industries. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;