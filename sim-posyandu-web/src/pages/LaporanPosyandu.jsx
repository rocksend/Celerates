import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  FileSpreadsheet,
  Info,
  ClipboardList,
} from 'lucide-react';
import { initialJadwal, getPemeriksaanList } from '../data/mockData';
import GrafikPemeriksaanBalita from '../components/GrafikPemeriksaanBalita';

const BULAN_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];
const BULAN_SINGKAT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
];

export default function LaporanPosyandu() {
  const [bulanAktif, setBulanAktif] = useState(10); // November
  const [tahunAktif, setTahunAktif] = useState(2026);

  const jadwalBulanIni = initialJadwal.filter((item) => {
    const d = new Date(item.tanggal_kegiatan);
    return d.getMonth() === bulanAktif && d.getFullYear() === tahunAktif;
  });

  const pemeriksaanBulanIni = getPemeriksaanList().filter((item) => {
    const d = new Date(item.tanggal_pemeriksaan);
    return d.getMonth() === bulanAktif && d.getFullYear() === tahunAktif;
  });

  const handlePrevMonth = () => {
    if (bulanAktif === 0) {
      setBulanAktif(11);
      setTahunAktif((y) => y - 1);
    } else {
      setBulanAktif((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (bulanAktif === 11) {
      setBulanAktif(0);
      setTahunAktif((y) => y + 1);
    } else {
      setBulanAktif((m) => m + 1);
    }
  };

  const formatTanggal = (dateStr) => {
    const d = new Date(dateStr);
    return `${d.getDate()} ${BULAN_SINGKAT[d.getMonth()]} ${d.getFullYear()}`;
  };

  // Ekspor ke Excel (format CSV UTF-8)
  const handleExportExcel = () => {
    const headers = [
      'Nama Balita',
      'Nama Ibu',
      'Tanggal Periksa',
      'Usia (Bulan)',
      'BB (kg)',
      'PB/TB (cm)',
      'Skrining Gizi',
    ];

    const rows = pemeriksaanBulanIni.map((item) => [
      `"${item.nama_balita}"`,
      `"${item.nama_ibu}"`,
      `"${formatTanggal(item.tanggal_pemeriksaan)}"`,
      item.usia_bulan,
      item.berat_badan,
      item.tinggi_badan,
      `"${item.status_gizi}"`,
    ]);

    const csvContent =
      '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Laporan-Posyandu-${BULAN_ID[bulanAktif]}-${tahunAktif}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Ekspor ke PDF (Print Dialog Browser)
  const handleExportPDF = () => {
    window.print();
  };

  const getBadgeClass = (status) => {
    const s = status.toLowerCase();
    if (s.includes('buruk') || s.includes('lebih')) {
      return 'bg-rose-50 text-rose-700 border-rose-200';
    }
    if (s.includes('kurang') || s.includes('risiko')) {
      return 'bg-amber-50 text-amber-700 border-amber-200';
    }
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Laporan Posyandu</h2>
          <p className="text-sm text-slate-500 mt-1">
            Tinjau kegiatan dan catatan pemeriksaan, lalu unduh laporan bulanan.
          </p>
        </div>

        {/* Tombol Ekspor */}
        <div className="flex items-center gap-2.5 print:hidden">
          <button
            onClick={handleExportPDF}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-sm font-semibold rounded-xl transition-colors cursor-pointer"
          >
            <FileText size={16} className="text-rose-600" />
            <span>Ekspor PDF</span>
          </button>
          <button
            onClick={handleExportExcel}
            disabled={pemeriksaanBulanIni.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-teal-700 hover:bg-teal-800 disabled:bg-slate-300 text-white text-sm font-semibold rounded-xl shadow-sm transition-colors cursor-pointer"
          >
            <FileSpreadsheet size={16} />
            <span>Ekspor Excel</span>
          </button>
        </div>
      </div>

      {/* Periode & Ringkasan Bulanan */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Ringkasan bulanan
          </p>
          <p className="text-base font-bold text-slate-900 mt-1">
            {BULAN_ID[bulanAktif]} {tahunAktif} · {jadwalBulanIni.length} kegiatan ·{' '}
            {pemeriksaanBulanIni.length} pemeriksaan
          </p>
        </div>

        {/* Filter Bulan & Tahun */}
        <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl p-1 print:hidden">
          <button
            onClick={handlePrevMonth}
            className="p-1.5 hover:bg-white rounded-lg text-slate-600 transition-colors cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-sm font-semibold text-slate-800 px-3 min-w-[130px] text-center">
            {BULAN_ID[bulanAktif]} {tahunAktif}
          </span>
          <button
            onClick={handleNextMonth}
            className="p-1.5 hover:bg-white rounded-lg text-slate-600 transition-colors cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      {/* Grafik Pemeriksaan dan Distribusi Status Gizi */}
      <GrafikPemeriksaanBalita
        key={`${tahunAktif}-${bulanAktif}`}
        pemeriksaanList={pemeriksaanBulanIni}
        bulanAktif={bulanAktif}
        tahunAktif={tahunAktif}
        bulanLabel={BULAN_ID[bulanAktif]}
        modeLaporan
      />
      {/* Tabel Catatan Kesehatan Balita */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-900">
            Catatan kesehatan balita
          </h3>
        </div>

        {pemeriksaanBulanIni.length === 0 ? (
          <div className="p-12 text-center">
            <ClipboardList size={36} className="mx-auto text-slate-300 mb-3" />
            <p className="text-sm font-semibold text-slate-700">
              Belum ada data pemeriksaan
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Tidak ada catatan pemeriksaan balita pada {BULAN_ID[bulanAktif]} {tahunAktif}.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Nama balita</th>
                  <th className="py-3.5 px-5">Tanggal periksa</th>
                  <th className="py-3.5 px-5">Usia</th>
                  <th className="py-3.5 px-5">BB (kg)</th>
                  <th className="py-3.5 px-5">PB/TB (cm)</th>
                  <th className="py-3.5 px-5">Skrining gizi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {pemeriksaanBulanIni.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-5">
                      <p className="font-semibold text-slate-900">{item.nama_balita}</p>
                      <p className="text-xs text-slate-500">{item.nama_ibu}</p>
                    </td>
                    <td className="py-3.5 px-5 text-slate-600 whitespace-nowrap">
                      {formatTanggal(item.tanggal_pemeriksaan)}
                    </td>
                    <td className="py-3.5 px-5 text-slate-600 whitespace-nowrap">
                      {item.usia_bulan} bulan
                    </td>
                    <td className="py-3.5 px-5 font-medium text-slate-800">
                      {item.berat_badan}
                    </td>
                    <td className="py-3.5 px-5 font-medium text-slate-800">
                      {item.tinggi_badan}
                    </td>
                    <td className="py-3.5 px-5 whitespace-nowrap">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold border ${getBadgeClass(
                          item.status_gizi
                        )}`}
                      >
                        {item.status_gizi}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Disclaimer Standar WHO */}
      <div className="bg-teal-50/70 border border-teal-100 rounded-2xl p-6 flex items-start gap-3 text-xs text-teal-900 leading-relaxed">
        <Info size={16} className="text-teal-700 shrink-0 mt-0.5" />
        <p>
          Hasil ini adalah skrining awal berdasarkan standar WHO (BB/PB atau BB/TB), bukan
          diagnosis. Hasil perlu diverifikasi tenaga kesehatan. Stunting dinilai dengan
          indikator PB/U atau TB/U, bukan BB/PB atau BB/TB.
        </p>
      </div>
    </div>
  );
}