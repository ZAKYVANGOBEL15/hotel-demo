import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative pt-20 overflow-hidden">
      {/* Background Image with elegant grayscale luxury vibe */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-neutral-950/80 z-10" />
        <img
          src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=1600"
          alt="Luxury Hotel Lobby"
          className="w-full h-full object-cover grayscale contrast-125 brightness-50"
        />
      </div>

      <div className="max-w-5xl mx-auto px-6 text-center z-10 relative mt-10 pb-24">
        <span className="text-xs tracking-[0.5em] uppercase text-neutral-400 mb-6 block font-medium">
          WELCOME TO PURE LUXURY
        </span>
        <h1 className="font-serif-luxury text-5xl md:text-7xl lg:text-8xl font-light tracking-tight leading-tight uppercase mb-8">
          The Art Of <br />
          <span className="italic font-normal">Refined Minimalism</span>
        </h1>
        <div className="w-16 h-[1px] bg-white mx-auto mb-8" />
        <p className="text-neutral-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed tracking-wider mb-12 font-light">
          Pengalaman bermalam eksklusif yang dirancang khusus dengan kesederhanaan monokrom yang mewah. Tempat di mana keheningan berpadu dengan kemegahan sejati.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="#rooms"
            className="w-full sm:w-auto bg-white text-black px-8 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 group"
          >
            Lihat Kamar
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#reservation"
            className="w-full sm:w-auto border border-neutral-700 px-8 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center"
          >
            Pesan Sekarang
          </a>
        </div>
      </div>

      {/* Floating Indicator */}
      <a
        href="#rooms"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer z-20 group"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] whitespace-nowrap text-neutral-400 group-hover:text-white transition-colors">
          Scroll Down
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-white to-transparent animate-bounce" />
      </a>
    </section>
  );
}
