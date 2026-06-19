import React from 'react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-40 glass border-b border-neutral-900 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#hero" className="font-serif-luxury text-xl uppercase tracking-[0.3em] font-medium text-white hover:opacity-85 transition-opacity">
          Hotel Demo
        </a>
        
        <div className="hidden md:flex items-center gap-10">
          <a href="#hero" className="text-xs uppercase tracking-widest text-neutral-400 hover:text-white transition-colors">
            01. Home
          </a>
          <a href="#rooms" className="text-xs uppercase tracking-widest text-neutral-400 hover:text-white transition-colors">
            02. Rooms
          </a>
          <a href="#amenities" className="text-xs uppercase tracking-widest text-neutral-400 hover:text-white transition-colors">
            03. Amenities
          </a>
          <a href="#reservation" className="text-xs uppercase tracking-widest text-neutral-400 hover:text-white transition-colors">
            04. Reserve
          </a>
        </div>

        <a 
          href="#reservation"
          className="border border-neutral-700 px-5 py-2 text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
        >
          Reservasi
        </a>
      </div>
    </nav>
  );
}
