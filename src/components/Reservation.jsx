import React, { useState } from 'react';
import { Calendar, Users, MessageSquare, ArrowRight, Check, X } from 'lucide-react';

export default function Reservation({ formData, setFormData, config }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle'); // idle, success, error

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Create the message text for WhatsApp
    const message = `Halo Hotel Demo, saya ingin melakukan reservasi. Berikut adalah detail pesanan saya:

*Nama:* ${formData.name}
*No. WhatsApp:* ${formData.whatsapp}
*Tipe Kamar:* ${formData.roomType}
*Check-In:* ${formData.checkIn}
*Check-Out:* ${formData.checkOut}
*Jumlah Tamu:* ${formData.guests} Orang
*Catatan Tambahan:* ${formData.notes || '-'}

Mohon konfirmasi ketersediaan kamar. Terima kasih!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${config.whatsappNumber}&text=${encodedMessage}`;

    // If Google Sheets URL is configured, send the data
    if (config.googleSheetsUrl.trim() !== '') {
      try {
        const params = new URLSearchParams();
        Object.keys(formData).forEach((key) => {
          params.append(key, formData[key]);
        });

        await fetch(config.googleSheetsUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: params.toString(),
        });

        setSubmitStatus('success');
        setTimeout(() => {
          setIsSubmitting(false);
          window.open(whatsappUrl, '_blank');
        }, 1500);
      } catch (error) {
        console.error('Error submitting to Google Sheets:', error);
        setSubmitStatus('error');
        setIsSubmitting(false);
        if (confirm('Gagal menyimpan ke Google Sheets, apakah ingin tetap langsung lanjut ke WhatsApp?')) {
          window.open(whatsappUrl, '_blank');
        }
      }
    } else {
      // Simulation mode
      setTimeout(() => {
        setSubmitStatus('success');
        setTimeout(() => {
          setIsSubmitting(false);
          window.open(whatsappUrl, '_blank');
        }, 1200);
      }, 1000);
    }
  };

  return (
    <section id="reservation" className="py-32 bg-neutral-950 border-t border-neutral-900 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs tracking-[0.4em] uppercase text-neutral-500 mb-3 block font-semibold">
            04. BOOK YOUR STAY
          </span>
          <h2 className="font-serif-luxury text-4xl md:text-5xl uppercase tracking-wider font-light mb-4">
            Reserve A Residence
          </h2>
          <div className="w-12 h-[1px] bg-neutral-700 mx-auto mb-6" />
          <p className="text-neutral-400 text-xs md:text-sm max-w-md mx-auto leading-relaxed font-light">
            Lengkapi formulir di bawah. Kami akan memproses reservasi Anda ke sistem dan mengarahkan Anda ke WhatsApp teller kami untuk konfirmasi instan.
          </p>
        </div>

        <div className="bg-neutral-900/30 border border-neutral-900 p-8 md:p-12 relative overflow-hidden">
          {/* Custom loader/success screen overlay */}
          {isSubmitting && (
            <div className="absolute inset-0 bg-neutral-950/95 backdrop-blur-sm z-30 flex flex-col items-center justify-center text-center p-6 transition-all duration-300">
              {submitStatus === 'idle' ? (
                <div className="space-y-4">
                  <div className="w-12 h-12 border-2 border-neutral-700 border-t-white rounded-full animate-spin mx-auto" />
                  <p className="text-xs uppercase tracking-widest text-neutral-400">Menyimpan Reservasi ke Google Sheets...</p>
                </div>
              ) : submitStatus === 'success' ? (
                <div className="space-y-6">
                  <div className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center mx-auto scale-105 transition-transform duration-500">
                    <Check className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-serif-luxury text-2xl uppercase tracking-widest text-white mb-2">Reservasi Terkirim!</h4>
                    <p className="text-xs text-neutral-400 max-w-xs mx-auto leading-relaxed">
                      Data berhasil disimpan. Sistem sedang mengalihkan Anda ke WhatsApp teller untuk proses konfirmasi pembayaran.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-red-950/50 border border-red-500 text-red-500 rounded-full flex items-center justify-center mx-auto">
                    <X className="w-8 h-8" />
                  </div>
                  <p className="text-xs text-neutral-400">Terjadi kesalahan saat memproses data. Silakan coba kembali.</p>
                </div>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Full name */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleFormChange}
                  placeholder="Contoh: Budi Santoso"
                  className="w-full bg-transparent border-b border-neutral-800 py-3 text-sm focus:outline-none focus:border-white transition-colors placeholder:text-neutral-600 text-white"
                />
              </div>

              {/* WhatsApp number */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
                  Nomor WhatsApp / Telp *
                </label>
                <input
                  type="tel"
                  name="whatsapp"
                  required
                  value={formData.whatsapp}
                  onChange={handleFormChange}
                  placeholder="Contoh: 081234567890"
                  className="w-full bg-transparent border-b border-neutral-800 py-3 text-sm focus:outline-none focus:border-white transition-colors placeholder:text-neutral-600 text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Room Type select */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
                  Tipe Kamar Pilihan *
                </label>
                <select
                  name="roomType"
                  value={formData.roomType}
                  onChange={handleFormChange}
                  className="w-full bg-transparent border-b border-neutral-800 py-3 text-sm focus:outline-none focus:border-white transition-colors text-white cursor-pointer"
                >
                  <option value="Suite Presidential" className="bg-neutral-900 text-white">Suite Presidential</option>
                  <option value="Deluxe Ocean View" className="bg-neutral-900 text-white">Deluxe Ocean View</option>
                  <option value="Minimalist Penthouse" className="bg-neutral-900 text-white">Minimalist Penthouse</option>
                </select>
              </div>

              {/* Total Guests select */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-widest text-neutral-400 font-semibold flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-neutral-500" />
                  Jumlah Tamu *
                </label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleFormChange}
                  className="w-full bg-transparent border-b border-neutral-800 py-3 text-sm focus:outline-none focus:border-white transition-colors text-white cursor-pointer"
                >
                  <option value="1" className="bg-neutral-900">1 Tamu</option>
                  <option value="2" className="bg-neutral-900">2 Tamu</option>
                  <option value="3" className="bg-neutral-900">3 Tamu</option>
                  <option value="4" className="bg-neutral-900">4 Tamu</option>
                  <option value="5" className="bg-neutral-900">5+ Tamu</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Check In Date */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-widest text-neutral-400 font-semibold flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                  Check-In *
                </label>
                <input
                  type="date"
                  name="checkIn"
                  required
                  value={formData.checkIn}
                  onChange={handleFormChange}
                  className="w-full bg-transparent border-b border-neutral-800 py-3 text-sm focus:outline-none focus:border-white transition-colors text-neutral-300"
                />
              </div>

              {/* Check Out Date */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-widest text-neutral-400 font-semibold flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                  Check-Out *
                </label>
                <input
                  type="date"
                  name="checkOut"
                  required
                  value={formData.checkOut}
                  onChange={handleFormChange}
                  className="w-full bg-transparent border-b border-neutral-800 py-3 text-sm focus:outline-none focus:border-white transition-colors text-neutral-300"
                />
              </div>
            </div>

            {/* Special request / notes */}
            <div className="space-y-2">
              <label className="block text-[10px] uppercase tracking-widest text-neutral-400 font-semibold flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-neutral-500" />
                Catatan Tambahan
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleFormChange}
                placeholder="Beri tahu kami preferensi Anda (misal: ranjang besar, lantai atas, dsb.)"
                rows="3"
                className="w-full bg-transparent border-b border-neutral-800 py-3 text-sm focus:outline-none focus:border-white transition-colors resize-none placeholder:text-neutral-600 text-white"
              />
            </div>

            {/* Submit reservation button */}
            <button
              type="submit"
              className="w-full bg-white text-black py-4 uppercase tracking-[0.2em] text-xs font-semibold hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
            >
              Kirim Reservasi & Hubungi WhatsApp
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
