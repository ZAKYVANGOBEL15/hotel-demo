import React, { useState } from 'react';
import { Settings, X, Info, Check, Copy } from 'lucide-react';

export default function DemoPanel({ config, setConfig }) {
  const [showConfig, setShowConfig] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const handleConfigChange = (e) => {
    const { name, value } = e.target;
    setConfig((prev) => ({ ...prev, [name]: value }));
  };

  const appsScriptCode = `function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var params = e.parameter;
  
  // Append form data
  sheet.appendRow([
    new Date(),
    params.name,
    params.whatsapp,
    params.checkIn,
    params.checkOut,
    params.roomType,
    params.guests,
    params.notes
  ]);
  
  return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeader("Access-Control-Allow-Origin", "*");
}`;

  const copyScriptToClipboard = () => {
    navigator.clipboard.writeText(appsScriptCode);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <>
      {/* Floating Demo settings toggle button */}
      <button
        onClick={() => setShowConfig(true)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-white text-black shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center gap-2 font-medium text-xs tracking-wider border border-neutral-200"
        title="Demo Settings"
      >
        <Settings className="w-4 h-4 animate-spin-slow" />
        PANEL DEMO
      </button>

      {/* Demo config Modal */}
      {showConfig && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
          <div className="bg-neutral-900 border border-neutral-800 p-8 max-w-xl w-full rounded-none relative">
            <button
              onClick={() => setShowConfig(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <Settings className="w-5 h-5 text-neutral-400" />
              <h3 className="font-serif-luxury text-2xl uppercase tracking-widest">Demo Control Panel</h3>
            </div>

            <p className="text-neutral-400 text-xs mb-6 leading-relaxed">
              Gunakan panel ini untuk menguji fungsionalitas integrasi formulir reservasi Anda ke WhatsApp pemilik hotel dan Google Sheets secara real-time.
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2 font-medium">
                  Nomor WhatsApp Pemilik / Teller (Gunakan format 62...)
                </label>
                <input
                  type="text"
                  name="whatsappNumber"
                  value={config.whatsappNumber}
                  onChange={handleConfigChange}
                  className="w-full bg-neutral-950 border border-neutral-800 p-3 text-sm focus:outline-none focus:border-white transition-colors text-white"
                  placeholder="Contoh: 628123456789"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2 font-medium">
                  URL Google Apps Script Web App (Opsional)
                </label>
                <input
                  type="text"
                  name="googleSheetsUrl"
                  value={config.googleSheetsUrl}
                  onChange={handleConfigChange}
                  className="w-full bg-neutral-950 border border-neutral-800 p-3 text-sm focus:outline-none focus:border-white transition-colors text-white"
                  placeholder="https://script.google.com/macros/s/.../exec"
                />
                <p className="text-[10px] text-neutral-500 mt-1">
                  *Jika dikosongkan, formulir akan melakukan simulasi penyimpanan lalu langsung meneruskan detail ke WhatsApp.
                </p>
              </div>
            </div>

            {/* Instruction for Google sheets */}
            <div className="border border-neutral-800 p-4 bg-neutral-950 rounded-none mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold tracking-wider uppercase flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-neutral-400" />
                  Langkah Setup Google Sheets
                </span>
                <button
                  onClick={copyScriptToClipboard}
                  className="text-[11px] text-neutral-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  {copySuccess ? (
                    <>
                      <Check className="w-3 h-3 text-green-400" />
                      Disalin!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      Salin Script
                    </>
                  )}
                </button>
              </div>
              <ol className="text-[11px] text-neutral-400 list-decimal list-inside space-y-1">
                <li>Buat Spreadsheet baru di Google Sheets.</li>
                <li>Pilih menu <b>Extensions &gt; Apps Script</b>.</li>
                <li>Hapus kode bawaan, lalu tempelkan script di atas.</li>
                <li>Klik tombol <b>Deploy &gt; New deployment</b>.</li>
                <li>Pilih tipe <b>Web app</b>, ubah akses ke <b>Anyone</b>, klik Deploy.</li>
                <li>Salin <b>Web app URL</b> lalu tempel di input atas.</li>
              </ol>
            </div>

            <button
              onClick={() => setShowConfig(false)}
              className="w-full bg-white text-black py-3 text-xs uppercase tracking-widest font-semibold hover:bg-neutral-200 transition-colors"
            >
              Simpan & Terapkan
            </button>
          </div>
        </div>
      )}
    </>
  );
}
