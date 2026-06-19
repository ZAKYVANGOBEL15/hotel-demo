import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 py-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h3 className="font-serif-luxury text-xl uppercase tracking-widest text-white">Hotel Demo</h3>
          <p className="text-neutral-500 text-xs leading-relaxed max-w-xs font-light">
            Menghadirkan kenyamanan modern dengan arsitektur elegan monokromatik berkelas bintang lima.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">Hubungi Kami</h4>
          <ul className="space-y-3 text-xs text-neutral-500">
            <li className="flex items-center gap-2.5">
              <Phone className="w-3.5 h-3.5 text-neutral-600" />
              <span>+62 895-4029-45495</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-3.5 h-3.5 text-neutral-600" />
              <span>info@hoteldemo.com</span>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="w-3.5 h-3.5 text-neutral-600" />
              <span>Jl. Luxury No. 1, Jakarta, Indonesia</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">Tautan Navigasi</h4>
          <ul className="space-y-2.5 text-xs text-neutral-500">
            <li><a href="#hero" className="hover:text-white transition-colors">Utama</a></li>
            <li><a href="#rooms" className="hover:text-white transition-colors">Daftar Kamar</a></li>
            <li><a href="#amenities" className="hover:text-white transition-colors">Layanan & Fasilitas</a></li>
            <li><a href="#reservation" className="hover:text-white transition-colors">Pemesanan</a></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">Jam Operasional</h4>
          <ul className="space-y-2 text-xs text-neutral-500 font-light">
            <li>Senin – Jumat: 08.00 – 22.00</li>
            <li>Sabtu – Minggu: 07.00 – 23.00</li>
            <li>Hari Libur: 08.00 – 21.00</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-neutral-900 flex flex-col md:flex-row items-center justify-between text-xs text-neutral-600 gap-4">
        <p>© 2026 Hotel Demo. Hak cipta dilindungi.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-neutral-400 transition-colors">Kebijakan Privasi</a>
          <a href="#" className="hover:text-neutral-400 transition-colors">Syarat & Ketentuan</a>
        </div>
      </div>
    </footer>
  );
}
