import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Rooms({ onSelectRoom }) {
  const rooms = [
    {
      name: 'Suite Presidential',
      size: '95 m²',
      guests: '2 Tamu',
      price: 'Rp 6.200.000',
      description: 'Ruang istirahat termegah dengan pemandangan cakrawala luas, kolam renang pribadi, dan interior marmer eksklusif.',
      image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=1200',
      features: ['Private Pool', 'Ocean View', '24/7 Butler Service', 'Jacuzzi']
    },
    {
      name: 'Deluxe Ocean View',
      size: '65 m²',
      guests: '2 Tamu',
      price: 'Rp 3.800.000',
      description: 'Menyajikan panorama laut tak berujung tepat dari tempat tidur Anda dengan interior kayu jati yang hangat.',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1200',
      features: ['Balcony', 'Sea View', 'Bathtub', 'Espresso Machine']
    },
    {
      name: 'Minimalist Penthouse',
      size: '120 m²',
      guests: '4 Tamu',
      price: 'Rp 8.500.000',
      description: 'Perpaduan sempurna estetika monokrom dengan langit-langit tinggi, ruang tamu pribadi, dan akses elevator eksklusif.',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200',
      features: ['Private Elevator', 'Panoramic Terrace', 'Kitchenette', 'Home Theater']
    }
  ];

  return (
    <section id="rooms" className="py-32 bg-neutral-950 border-t border-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
          <div>
            <span className="text-xs tracking-[0.4em] uppercase text-neutral-500 mb-3 block font-semibold">
              02. ACCOMMODATION
            </span>
            <h2 className="font-serif-luxury text-4xl md:text-5xl uppercase tracking-wider font-light">
              Our Sanctuaries
            </h2>
          </div>
          <p className="text-neutral-400 max-w-md text-xs md:text-sm tracking-wide leading-relaxed mt-4 md:mt-0 font-light">
            Setiap kamar dikonseptualisasikan dengan interior monokromatik modern, menghadirkan nuansa damai yang mewah bagi istirahat Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {rooms.map((room, idx) => (
            <div 
              key={idx}
              className="group border border-neutral-900 bg-neutral-900/20 hover:border-neutral-700 transition-all duration-500 flex flex-col h-full"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={room.image} 
                  alt={room.name} 
                  className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 to-transparent opacity-65" />
                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 text-[11px] uppercase tracking-widest border border-neutral-800">
                  {room.size}
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-serif-luxury text-2xl uppercase tracking-wider">{room.name}</h3>
                  <span className="text-xs text-neutral-400 font-mono">{room.guests}</span>
                </div>
                
                <p className="text-neutral-400 text-xs md:text-sm leading-relaxed mb-6 flex-grow font-light">
                  {room.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {room.features.map((feat, fIdx) => (
                    <span key={fIdx} className="text-[10px] uppercase tracking-wider bg-neutral-900 border border-neutral-800 px-2.5 py-1 text-neutral-400">
                      {feat}
                    </span>
                  ))}
                </div>

                <div className="pt-6 border-t border-neutral-900 flex items-center justify-between mt-auto">
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest block mb-0.5">Mulai dari</span>
                    <span className="text-md font-medium tracking-wide font-mono text-white">{room.price} <span className="text-neutral-500 text-xs">/ malam</span></span>
                  </div>
                  <button 
                    onClick={() => onSelectRoom(room.name)}
                    className="bg-white text-black p-3 hover:bg-neutral-200 transition-colors flex items-center justify-center group-hover:-translate-y-1 transition-transform duration-300"
                    title="Pesan Kamar Ini"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
