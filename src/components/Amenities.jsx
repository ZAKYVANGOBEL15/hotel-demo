import React, { useState } from 'react';
import { ChevronRight, Clock, ArrowRight } from 'lucide-react';

export default function Amenities() {
  const [activeAmenity, setActiveAmenity] = useState(0);

  const amenities = [
    {
      title: 'Fine Dining Restaurant',
      tagline: 'L\'ESSENCE DE L\'ART',
      description: 'Kombinasi harmonis masakan lokal berbahan organik dengan teknik kuliner modern kelas dunia. Disajikan dalam arsitektur berbalut kaca monokromatik.',
      image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=1200',
      hours: '18:00 - 23:00'
    },
    {
      title: 'Monochrome Wellness Spa',
      tagline: 'RITUAL OF SILENCE',
      description: 'Relaksasi jiwa dan raga melalui pijatan aromaterapi holistik dalam kabin kedap suara bernuansa minimalis nan mewah.',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200',
      hours: '09:00 - 21:00'
    },
    {
      title: 'Infinity Sky Pool',
      tagline: 'EDGE OF INFINITY',
      description: 'Berenang di atas awan. Nikmati kolam renang air hangat dengan tepian tak terbatas yang menyatu dengan garis cakrawala laut.',
      image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1200',
      hours: '06:00 - 20:00'
    },
    {
      title: 'Private Concierge',
      tagline: 'TAILORED EXPERIENCE',
      description: 'Layanan pribadi yang siap mewujudkan setiap keinginan Anda mulai dari transportasi helikopter hingga tur pribadi dengan kapal pesiar mewah.',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200',
      hours: '24 Jam Nonstop'
    }
  ];

  return (
    <section id="amenities" className="py-32 bg-neutral-950 border-t border-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-xl mb-16">
          <span className="text-xs tracking-[0.4em] uppercase text-neutral-500 mb-3 block font-semibold">
            03. THE LUXURY EXPERIENCE
          </span>
          <h2 className="font-serif-luxury text-4xl md:text-5xl uppercase tracking-wider font-light mb-6">
            Curated Services
          </h2>
          <p className="text-neutral-400 text-xs md:text-sm tracking-wide leading-relaxed font-light">
            Mulai dari makan malam gastronomi eksklusif hingga kebugaran spiritual. Kami memastikan masa menginap Anda dipenuhi momen tak terlupakan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Tab navigation links - 5 columns on desktop */}
          <div className="lg:col-span-5 space-y-4">
            {amenities.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveAmenity(idx)}
                className={`w-full text-left p-6 border transition-all duration-300 flex items-center justify-between ${
                  activeAmenity === idx 
                    ? 'bg-white text-black border-white' 
                    : 'bg-transparent text-neutral-400 border-neutral-900 hover:border-neutral-800'
                }`}
              >
                <div>
                  <span className={`text-[10px] tracking-widest block uppercase mb-1.5 ${
                    activeAmenity === idx ? 'text-neutral-600 font-medium' : 'text-neutral-500'
                  }`}>
                    {item.tagline}
                  </span>
                  <h3 className="font-serif-luxury text-xl md:text-2xl uppercase tracking-wider">{item.title}</h3>
                </div>
                <ChevronRight className={`w-5 h-5 transition-transform ${
                  activeAmenity === idx ? 'rotate-90 text-black' : 'text-neutral-700'
                }`} />
              </button>
            ))}
          </div>

          {/* Active Amenity Display - 7 columns on desktop */}
          <div className="lg:col-span-7 border border-neutral-900 p-8 md:p-12 bg-neutral-900/10 min-h-[450px] flex flex-col justify-between transition-all duration-500">
            <div className="space-y-6">
              <div className="aspect-[16/9] w-full overflow-hidden border border-neutral-900 mb-8">
                <img 
                  src={amenities[activeAmenity].image} 
                  alt={amenities[activeAmenity].title}
                  className="w-full h-full object-cover grayscale contrast-115 hover:scale-105 transition-all duration-700 ease-in-out"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-neutral-500 font-medium">Layanan Eksklusif</span>
                <div className="flex items-center gap-1.5 text-neutral-400 text-xs font-mono">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Jam Operasional: {amenities[activeAmenity].hours}</span>
                </div>
              </div>

              <h4 className="font-serif-luxury text-3xl uppercase tracking-wide text-white">
                {amenities[activeAmenity].title}
              </h4>
              
              <p className="text-neutral-400 text-xs md:text-sm leading-relaxed font-light tracking-wide">
                {amenities[activeAmenity].description}
              </p>
            </div>

            <div className="pt-8 border-t border-neutral-900 mt-8 flex justify-end">
              <a 
                href="#reservation"
                className="text-xs uppercase tracking-widest font-semibold text-white hover:text-neutral-300 transition-colors inline-flex items-center gap-2 group"
              >
                Pesan sekarang
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
