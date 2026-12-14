import { useState } from 'react';
import { MessageSquare, CheckCircle2, Clock } from 'lucide-react';
import { initialKeluhan } from '../data/mockData';

export default function KeluhanKader() {
  const [keluhanList, setKeluhanList] = useState(initialKeluhan);

  const handleUbahStatus = (id) => {
    setKeluhanList((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'selesai' ? 'ditinjau' : 'selesai' }
          : item
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-slate-900">Keluhan Warga</h2>
        <p className="text-sm text-slate-500 mt-1">
          Tinjau pesan yang dikirim oleh warga Posyandu Melati.
        </p>
      </div>

      {keluhanList.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
            <MessageSquare size={22} />
          </div>
          <p className="text-sm font-semibold text-slate-800">Belum ada keluhan</p>
          <p className="text-xs text-slate-500 mt-1">
            Pesan yang telah dikirim oleh warga akan muncul di sini.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {keluhanList.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    {item.judul_keluhan}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                      item.status === 'selesai'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {item.status === 'selesai' ? 'Selesai' : 'Baru'}
                  </span>
                </div>
                <p className="text-sm text-slate-600">{item.isi_keluhan}</p>
                <p className="text-xs text-slate-400 pt-1">
                  Dikirim oleh {item.nama_warga} · {item.tanggal}
                </p>
              </div>

              <button
                onClick={() => handleUbahStatus(item.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer shrink-0"
              >
                {item.status === 'selesai' ? <Clock size={14} /> : <CheckCircle2 size={14} />}
                <span>
                  {item.status === 'selesai' ? 'Tandai Belum Selesai' : 'Tandai Selesai'}
                </span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}