<<<<<<< HEAD
import { useState, useEffect } from 'react';
=======
import { useState } from 'react';
>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
import {
  Baby,
  Weight,
  Ruler,
  Calendar,
  Activity,
  MessageSquare,
  Info,
  Clock,
<<<<<<< HEAD
  Plus,
  Edit3,
  Trash2,
  Loader2,
  AlertCircle,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react';
import { api } from '../services/api';

const toIsoDateOnly = (tanggal) => {
  if (!tanggal) return '';
  const match = String(tanggal).match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : '';
};

const formatTanggal = (tanggal) => {
  if (!tanggal) return 'Belum tercatat';
  const isoMatch = String(tanggal).match(/^(\d{4})-(\d{2})-(\d{2})/);
  const d = isoMatch
    ? new Date(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]))
    : new Date(tanggal);
  if (Number.isNaN(d.getTime())) return 'Belum tercatat';

  return d.toLocaleDateString('id-ID', {
=======
  Plus, 
} from 'lucide-react';

import { getPemeriksaanList } from '../data/mockData';

const formatTanggal = (tanggal) => {
  if (!tanggal) return 'Belum tercatat';

  return new Date(tanggal).toLocaleDateString('id-ID', {
>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

<<<<<<< HEAD
const formatJenisKelamin = (jk) => {
  if (jk === 'L') return 'Laki-laki';
  if (jk === 'P') return 'Perempuan';
  return jk || 'Belum tercatat';
};

const normalisasi = (text) => (text || '').trim().toLowerCase();

const statusStyle = (status) => {
  const s = String(status || '').toLowerCase();
  if (s === 'normal' || s.includes('normal')) {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  }
  if (s === 'gizi kurang' || s === 'berisiko gizi lebih') {
    return 'bg-amber-50 text-amber-700 border-amber-200';
  }
  if (s === 'malnutrisi' || s === 'gizi buruk' || s === 'gizi lebih') {
    return 'bg-rose-50 text-rose-700 border-rose-200';
  }
  return 'bg-slate-50 text-slate-600 border-slate-200';
};

function KartuPengukuran({ icon, label, nilai, satuan }) {
  const IconComponent = icon;
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 bg-teal-50 text-teal-700 rounded-xl flex items-center justify-center shrink-0">
          <IconComponent size={22} />
=======
const normalisasi = (text) =>
  (text || '').trim().toLowerCase();

const statusStyle = (status) => {
  if (status === 'Normal') {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  }

  if (
    status === 'Gizi kurang' ||
    status === 'Berisiko gizi lebih'
  ) {
    return 'bg-amber-50 text-amber-700 border-amber-200';
  }

  if (status === 'Malnutrisi' || status === 'Gizi lebih') {
    return 'bg-rose-50 text-rose-700 border-rose-200';
  }

  return 'bg-slate-50 text-slate-600 border-slate-200';
};

function KartuPengukuran({ icon: Icon, label, nilai, satuan }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5">
      <div className="flex items-center gap-3">

        <div className="w-11 h-11 bg-teal-50 text-teal-700 rounded-xl flex items-center justify-center shrink-0">
          <Icon size={22} />
>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
        </div>

        <div>
          <p className="text-xs text-slate-500">{label}</p>
<<<<<<< HEAD
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {nilai ?? '—'}
=======

          <p className="text-2xl font-bold text-slate-900 mt-1">
            {nilai ?? '—'}

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
            <span className="text-sm font-medium text-slate-500 ml-1">
              {nilai != null ? satuan : ''}
            </span>
          </p>
        </div>
<<<<<<< HEAD
=======

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
      </div>
    </div>
  );
}

<<<<<<< HEAD
function ProfilAnak({ anak, onEdit, onDelete }) {
  const catatan = anak.catatan ?? anak.catatan_konsultasi;
  const tanggalPeriksa = anak.tanggal_periksa ?? anak.tanggal_pemeriksaan;

  return (
    <div className="space-y-5">
      {/* Banner Profil Anak */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0C4A46] via-[#0E6A61] to-[#0D8273] text-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
=======
function ProfilAnak({ anak }) {
  return (
    <div className="space-y-5">

      {/* Banner Profil Anak */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0C4A46] via-[#0E6A61] to-[#0D8273] text-white p-6 shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div className="flex items-center gap-4">

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
            <div className="w-16 h-16 rounded-full bg-white/15 flex items-center justify-center">
              <Baby size={32} />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-200">
                Profil Anak
              </p>
<<<<<<< HEAD
              <h2 className="text-2xl font-bold mt-1">{anak.nama_balita}</h2>
=======

              <h2 className="text-2xl font-bold mt-1">
                {anak.nama_balita}
              </h2>

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
              <p className="text-sm text-teal-100 mt-1">
                Orang tua: {anak.nama_ibu}
              </p>
            </div>
<<<<<<< HEAD
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`px-3 py-1.5 border rounded-full text-xs font-semibold ${statusStyle(
                anak.status_gizi
              )}`}
            >
              {anak.status_gizi || 'Belum diperiksa'}
            </span>
            <button
              type="button"
              onClick={() => onEdit(anak)}
              title="Ubah data anak"
              className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
            >
              <Edit3 size={15} />
            </button>
            <button
              type="button"
              onClick={() => onDelete(anak.id)}
              title="Hapus data anak"
              className="p-2 rounded-xl bg-white/15 hover:bg-rose-500/80 text-white transition-colors cursor-pointer"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
=======

          </div>

          <span className={`px-3 py-1.5 border rounded-full text-xs font-semibold ${statusStyle(anak.status_gizi)}`}>
            {anak.status_gizi || 'Belum tercatat'}
          </span>

        </div>

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
      </div>

      {/* Pengukuran Anak */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
<<<<<<< HEAD
=======

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
        <KartuPengukuran
          icon={Weight}
          label="Berat badan"
          nilai={anak.berat_badan}
          satuan="kg"
        />
<<<<<<< HEAD
=======

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
        <KartuPengukuran
          icon={Ruler}
          label="Panjang/tinggi badan"
          nilai={anak.tinggi_badan}
          satuan="cm"
        />
<<<<<<< HEAD
=======

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
        <KartuPengukuran
          icon={Clock}
          label="Usia saat diperiksa"
          nilai={anak.usia_bulan}
          satuan="bulan"
        />
<<<<<<< HEAD
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        {/* Informasi Anak */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4 mb-4">
            <Baby size={19} className="text-teal-700" />
            <h3 className="font-bold text-slate-900">Informasi anak</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-4">
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
              <p className="text-xs text-slate-500">Nama lengkap</p>
=======

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">

        {/* Informasi Anak */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6">

          <div className="flex items-center gap-2 border-b border-slate-100 pb-4 mb-4">
            <Baby size={19} className="text-teal-700" />

            <h3 className="font-bold text-slate-900">
              Informasi anak
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-4">

            <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
              <p className="text-xs text-slate-500">
                Nama lengkap
              </p>

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
              <p className="text-sm font-semibold text-slate-800 mt-2">
                {anak.nama_balita}
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
<<<<<<< HEAD
              <p className="text-xs text-slate-500">Tanggal lahir</p>
=======
              <p className="text-xs text-slate-500">
                Tanggal lahir
              </p>

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
              <p className="text-sm font-semibold text-slate-800 mt-2">
                {formatTanggal(anak.tanggal_lahir)}
              </p>
            </div>
<<<<<<< HEAD

            <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
              <p className="text-xs text-slate-500">Jenis kelamin</p>
              <p className="text-sm font-semibold text-slate-800 mt-2">
                {formatJenisKelamin(anak.jenis_kelamin)}
=======
            {/* Jenis Kelamin */}
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
              <p className="text-xs text-slate-500">
                Jenis kelamin
              </p>

              <p className="text-sm font-semibold text-slate-800 mt-2">
                {anak.jenis_kelamin || 'Belum tercatat'}
>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
<<<<<<< HEAD
              <p className="text-xs text-slate-500">Usia saat diperiksa</p>
=======
              <p className="text-xs text-slate-500">
                Usia saat diperiksa
              </p>

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
              <p className="text-sm font-semibold text-slate-800 mt-2">
                {anak.usia_bulan != null
                  ? `${anak.usia_bulan} bulan`
                  : 'Belum tercatat'}
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
<<<<<<< HEAD
              <p className="text-xs text-slate-500">Status gizi</p>
              <span
                className={`inline-block mt-2 px-2.5 py-1 rounded-full border text-xs font-semibold ${statusStyle(
                  anak.status_gizi
                )}`}
              >
                {anak.status_gizi || 'Belum diperiksa'}
              </span>
            </div>
=======
              <p className="text-xs text-slate-500">
                Status gizi
              </p>

              <span className={`inline-block mt-2 px-2.5 py-1 rounded-full border text-xs font-semibold ${statusStyle(anak.status_gizi)}`}>
                {anak.status_gizi || 'Belum tercatat'}
              </span>
            </div>

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 mt-4">
            <Calendar size={15} />
<<<<<<< HEAD
            Pemeriksaan terakhir: {formatTanggal(tanggalPeriksa)}
          </div>
=======

            Pemeriksaan terakhir:
            {' '}
            {formatTanggal(anak.tanggal_pemeriksaan)}
          </div>

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
        </div>

        {/* Hasil Konsultasi Kader */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col">
<<<<<<< HEAD
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4 mb-4">
            <MessageSquare size={19} className="text-teal-700" />
=======

          <div className="flex items-center gap-2 border-b border-slate-100 pb-4 mb-4">
            <MessageSquare size={19} className="text-teal-700" />

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
            <h3 className="font-bold text-slate-900">
              Hasil Konsultasi dengan Kader
            </h3>
          </div>

<<<<<<< HEAD
          {catatan?.trim() ? (
            <div className="flex-1 bg-teal-50/60 border border-teal-100 rounded-xl p-5">
              <div className="flex items-center gap-2 text-teal-800 mb-3">
                <Activity size={17} />
                <p className="text-sm font-semibold">Catatan kader</p>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap break-words">
                {catatan}
              </p>
            </div>
          ) : (
            <div className="flex-1 min-h-[180px] bg-slate-50 border border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center">
              <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 mb-3">
                <MessageSquare size={20} />
              </div>
              <p className="text-sm font-semibold text-slate-700">
                Belum ada catatan konsultasi
              </p>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Hasil konsultasi akan ditampilkan setelah kader menambahkan
                catatan pemeriksaan anak.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
=======
          {anak.catatan_konsultasi?.trim() ? (

            <div className="flex-1 bg-teal-50/60 border border-teal-100 rounded-xl p-5">

              <div className="flex items-center gap-2 text-teal-800 mb-3">
                <Activity size={17} />

                <p className="text-sm font-semibold">
                  Catatan kader
                </p>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap break-words">
                {anak.catatan_konsultasi}
              </p>

            </div>

          ) : (

            <div className="flex-1 min-h-[180px] bg-slate-50 border border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center">

              <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 mb-3">
                <MessageSquare size={20} />
              </div>

              <p className="text-sm font-semibold text-slate-700">
                Belum ada catatan konsultasi
              </p>

              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Hasil konsultasi akan ditampilkan setelah
                kader menambahkan catatan pemeriksaan anak.
              </p>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}
const initialAnak = [
  {
    id: 'anak-1',
    nama_balita: 'Aisyah Putri',
    tanggal_lahir: '',
  },
  {
    id: 'anak-2',
    nama_balita: 'Naila Putri',
    tanggal_lahir: '2025-05-10',
  },
];
>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585

const initialFormAnak = {
  nama_balita: '',
  tanggal_lahir: '',
<<<<<<< HEAD
  jenis_kelamin: '',
};

export default function DataAnakWarga({ user }) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formAnak, setFormAnak] = useState(initialFormAnak);
  const [daftarAnak, setDaftarAnak] = useState([]);
  const [pemeriksaanList, setPemeriksaanList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState('');

  const [refreshKey, setRefreshKey] = useState(0);
  const userId = user?.id;

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleRetry = () => {
    setLoading(true);
    setLoadError('');
    setRefreshKey((k) => k + 1);
  };

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    Promise.all([api.getBalita(userId), api.getPemeriksaan()])
      .then(([balitaData, pemeriksaanData]) => {
        if (cancelled) return;
        setDaftarAnak(balitaData || []);
        setPemeriksaanList(pemeriksaanData || []);
        setLoadError('');
      })
      .catch((err) => {
        if (cancelled) return;
        setLoadError(err.message || 'Gagal memuat data anak dari server.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [userId, refreshKey]);

  // Menggabungkan profil anak dengan pemeriksaan terbarunya
  const dataAnak = daftarAnak.map((anak) => {
    const latestPemeriksaan = pemeriksaanList.find(
      (p) =>
        p.balita_id === anak.id ||
        (normalisasi(p.nama_balita) === normalisasi(anak.nama_balita) &&
          normalisasi(p.nama_ibu) === normalisasi(anak.nama_ibu))
    );

    if (!latestPemeriksaan) {
      return {
        ...anak,
        status_gizi: 'Belum diperiksa',
      };
    }

    return {
      ...anak,
      berat_badan: latestPemeriksaan.berat_badan,
      tinggi_badan: latestPemeriksaan.tinggi_badan,
      usia_bulan: latestPemeriksaan.usia_bulan,
      status_gizi: latestPemeriksaan.status_gizi,
      tanggal_periksa: latestPemeriksaan.tanggal_periksa,
      catatan: latestPemeriksaan.catatan,
    };
  });

=======
  jenis_kelamin:''
};

export default function DataAnakWarga({ user }) {

  const isWargaDemo =
    normalisasi(user?.email) === 'warga@posyandu.id';

  const storageKey =
    `sim_posyandu_anak_${normalisasi(user?.email)}`;

  const [showForm, setShowForm] = useState(false);

  const [formAnak, setFormAnak] = useState(initialFormAnak);

  const [error, setError] = useState('');

  const [daftarAnak, setDaftarAnak] = useState(() => {
    if (!isWargaDemo) return [];

    try {
      const saved = localStorage.getItem(storageKey);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Gunakan data awal jika penyimpanan gagal dibaca.
    }

    return initialAnak;
  });

  // Mengambil data pemeriksaan dari kader.
  const pemeriksaan = isWargaDemo
    ? getPemeriksaanList()
        .filter(
          (item) =>
            normalisasi(item.nama_ibu) ===
            normalisasi(user?.nama)
        )
        .sort(
          (a, b) =>
            new Date(b.tanggal_pemeriksaan) -
            new Date(a.tanggal_pemeriksaan)
        )
    : [];

  // Menggabungkan profil anak dengan data pemeriksaan.
  const anakMap = new Map(
    daftarAnak.map((item) => [
      normalisasi(item.nama_balita),
      {
        ...item,
        nama_ibu: user?.nama,
        status_gizi: 'Belum diperiksa',
      },
    ])
  );

  const sudahDiproses = new Set();

  pemeriksaan.forEach((item) => {
    const nama = normalisasi(item.nama_balita);

    if (sudahDiproses.has(nama)) return;

    const profilAnak = anakMap.get(nama);

    anakMap.set(nama, {
      ...profilAnak,
      ...item,
      tanggal_lahir:
        item.tanggal_lahir ||
        profilAnak?.tanggal_lahir ||
        '',
    });

    sudahDiproses.add(nama);
  });

  const dataAnak = [...anakMap.values()];

  // Menangani perubahan form.
>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
  const handleChange = (e) => {
    setFormAnak((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

<<<<<<< HEAD
  const handleOpenCreate = () => {
    setEditingId(null);
    setFormAnak(initialFormAnak);
    setError('');
    setShowForm(!showForm);
  };

  const handleStartEdit = (anak) => {
    setEditingId(anak.id);
    setFormAnak({
      nama_balita: anak.nama_balita || '',
      tanggal_lahir: toIsoDateOnly(anak.tanggal_lahir),
      jenis_kelamin: anak.jenis_kelamin || '',
    });
    setError('');
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteAnak = async (id) => {
    try {
      await api.deleteBalita(id);
      setDaftarAnak((prev) => prev.filter((item) => item.id !== id));
      showToast('Data anak berhasil dihapus.');
    } catch (err) {
      setLoadError(err.message || 'Gagal menghapus data anak.');
    }
  };

  const handleSubmitAnak = async (e) => {
    e.preventDefault();
    setError('');

=======
  // Menambahkan anak baru.
  const handleTambahAnak = (e) => {
    e.preventDefault();
    setError('');

    if (!isWargaDemo) return;

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
    if (
      !formAnak.nama_balita.trim() ||
      !formAnak.tanggal_lahir ||
      !formAnak.jenis_kelamin
    ) {
      setError('Harap lengkapi seluruh data anak.');
      return;
    }

<<<<<<< HEAD
    if (new Date(`${formAnak.tanggal_lahir}T00:00:00`) > new Date()) {
=======
    if (
      new Date(`${formAnak.tanggal_lahir}T00:00:00`) >
      new Date()
    ) {
>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
      setError('Tanggal lahir tidak boleh melebihi hari ini.');
      return;
    }

<<<<<<< HEAD
    if (!editingId) {
      const sudahAda = daftarAnak.some(
        (item) =>
          normalisasi(item.nama_balita) === normalisasi(formAnak.nama_balita)
      );
      if (sudahAda) {
        setError('Nama anak tersebut sudah terdaftar.');
        return;
      }
    }

    setIsSubmitting(true);
    try {
      const namaIbu = user?.nama_lengkap || user?.nama || 'Warga';
      if (editingId) {
        const updated = await api.updateBalita(editingId, {
          nama_balita: formAnak.nama_balita.trim(),
          nama_ibu: namaIbu,
          tanggal_lahir: formAnak.tanggal_lahir,
          jenis_kelamin: formAnak.jenis_kelamin,
        });
        setDaftarAnak((prev) =>
          prev.map((item) => (item.id === editingId ? updated : item))
        );
        showToast('Data anak berhasil diperbarui.');
      } else {
        const created = await api.createBalita({
          user_id: user.id,
          nama_balita: formAnak.nama_balita.trim(),
          nama_ibu: namaIbu,
          tanggal_lahir: formAnak.tanggal_lahir,
          jenis_kelamin: formAnak.jenis_kelamin,
        });
        setDaftarAnak((prev) => [created, ...prev]);
        showToast('Data anak berhasil ditambahkan.');
      }

      setFormAnak(initialFormAnak);
      setEditingId(null);
      setShowForm(false);
    } catch (err) {
      setError(err.message || 'Data gagal disimpan. Silakan coba kembali.');
    } finally {
      setIsSubmitting(false);
=======
    const sudahAda = dataAnak.some(
      (item) =>
        normalisasi(item.nama_balita) ===
        normalisasi(formAnak.nama_balita)
    );

    if (sudahAda) {
      setError('Nama anak tersebut sudah terdaftar.');
      return;
    }

    const anakBaru = {
      id: Date.now(),
      nama_balita: formAnak.nama_balita.trim(),
      tanggal_lahir: formAnak.tanggal_lahir,
      jenis_kelamin: formAnak.jenis_kelamin,
    };

    const updated = [...daftarAnak, anakBaru];

    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(updated)
      );

      setDaftarAnak(updated);
      setFormAnak(initialFormAnak);
      setShowForm(false);

    } catch {
      setError('Data gagal disimpan. Silakan coba kembali.');
>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
    }
  };

  return (
    <div className="space-y-6">
<<<<<<< HEAD
      {toast && (
        <div className="fixed top-5 right-5 z-50 bg-emerald-700 text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 text-sm font-medium">
          <CheckCircle2 size={18} />
          <span>{toast}</span>
        </div>
      )}

      {/* Header Halaman */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Data Diri Anak</h2>
          <p className="text-sm text-slate-500 mt-1">
            Pantau data kesehatan dan hasil pemeriksaan anak yang dicatat oleh
            kader Posyandu.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenCreate}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
        >
          <Plus size={18} />
          {showForm ? 'Tutup Form' : 'Tambah Anak'}
        </button>
      </div>

      {/* Error State */}
      {loadError && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <AlertCircle size={18} className="shrink-0" />
            <span>{loadError}</span>
          </div>
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-rose-200 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer shrink-0"
          >
            <RefreshCw size={13} />
            <span>Muat ulang</span>
          </button>
        </div>
      )}

      {/* Form Tambah / Ubah Anak */}
      {showForm && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-5">
            <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <Baby size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                {editingId ? 'Ubah Data Anak' : 'Tambah Data Anak'}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {editingId
                  ? 'Perbarui identitas anak terdaftar.'
                  : 'Daftarkan anak untuk memantau pemeriksaan.'}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmitAnak} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Nama Anak */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Nama lengkap anak
                </label>
                <input
                  type="text"
                  name="nama_balita"
                  value={formAnak.nama_balita}
                  onChange={handleChange}
                  placeholder="Masukkan nama lengkap anak"
                  required
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>

              {/* Tanggal Lahir */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Tanggal lahir
                </label>
                <input
                  type="date"
                  name="tanggal_lahir"
                  value={formAnak.tanggal_lahir}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>

              {/* Jenis Kelamin */}
              <div className="space-y-2 md:col-span-2">
                <label className="block text-sm font-medium text-slate-700">
                  Jenis kelamin
                </label>
                <select
                  name="jenis_kelamin"
                  value={formAnak.jenis_kelamin}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                >
                  <option value="">Pilih jenis kelamin</option>
                  <option value="L">Laki-laki</option>
                  <option value="P">Perempuan</option>
                </select>
              </div>
            </div>

            <div className="bg-teal-50 border border-teal-100 rounded-xl p-4 flex items-start gap-2">
              <Info size={17} className="text-teal-700 shrink-0 mt-0.5" />
              <p className="text-xs text-teal-800 leading-relaxed">
                Berat badan, tinggi badan, status gizi, dan hasil konsultasi
                akan dilengkapi melalui pemeriksaan oleh kader Posyandu.
              </p>
            </div>

=======

      {/* Header Halaman */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Data Diri Anak
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Pantau data kesehatan dan hasil pemeriksaan
            anak yang dicatat oleh kader Posyandu.
          </p>
        </div>

        {isWargaDemo && (
          <button
            type="button"
            onClick={() => {
              setShowForm(!showForm);
              setError('');
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
          >
            <Plus size={18} />

            {showForm ? 'Tutup Form' : 'Tambah Anak'}
          </button>
        )}

      </div>

      {/* Form Tambah Anak */}
      {showForm && isWargaDemo && (

        <div className="bg-white border border-slate-200 rounded-2xl p-6">

          <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-5">

            <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <Baby size={22} />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Tambah Data Anak
              </h3>

              <p className="text-xs text-slate-500 mt-1">
                Daftarkan anak untuk memantau pemeriksaan.
              </p>
            </div>

          </div>

          <form
            onSubmit={handleTambahAnak}
            className="space-y-5"
          >

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Nama Anak */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Nama lengkap anak
              </label>

              <input
                type="text"
                name="nama_balita"
                value={formAnak.nama_balita}
                onChange={handleChange}
                placeholder="Masukkan nama lengkap anak"
                required
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            {/* Tanggal Lahir */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Tanggal lahir
              </label>

              <input
                type="date"
                name="tanggal_lahir"
                value={formAnak.tanggal_lahir}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            {/* Jenis Kelamin */}
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-slate-700">
                Jenis kelamin
              </label>

              <select
                name="jenis_kelamin"
                value={formAnak.jenis_kelamin}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              >
                <option value="">Pilih jenis kelamin</option>
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </div>

          </div>

            <div className="bg-teal-50 border border-teal-100 rounded-xl p-4 flex items-start gap-2">

              <Info
                size={17}
                className="text-teal-700 shrink-0 mt-0.5"
              />

              <p className="text-xs text-teal-800 leading-relaxed">
                Berat badan, tinggi badan, status gizi,
                dan hasil konsultasi akan dilengkapi
                melalui pemeriksaan oleh kader Posyandu.
              </p>

            </div>

            {/* Pesan Error */}
>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
            {error && (
              <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-sm text-rose-700">
                {error}
              </div>
            )}

<<<<<<< HEAD
            <div className="flex items-center justify-end gap-3">
=======
            {/* Tombol Form */}
            <div className="flex items-center justify-end gap-3">

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
<<<<<<< HEAD
                  setEditingId(null);
=======
>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
                  setFormAnak(initialFormAnak);
                  setError('');
                }}
                className="px-4 py-2.5 border border-slate-300 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Batal
              </button>

              <button
                type="submit"
<<<<<<< HEAD
                disabled={isSubmitting}
                className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 disabled:bg-teal-400 text-white text-sm font-semibold rounded-xl cursor-pointer"
              >
                {isSubmitting ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Simpan Anak'}
              </button>
            </div>
          </form>
        </div>
=======
                className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded-xl cursor-pointer"
              >
                Simpan Anak
              </button>

            </div>

          </form>

        </div>

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
      )}

      {/* Judul Daftar Anak */}
      <div className="flex items-center justify-between">
<<<<<<< HEAD
        <h3 className="text-lg font-bold text-slate-900">Daftar Anak</h3>
        <span className="text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-100 px-3 py-1.5 rounded-full">
          {dataAnak.length} anak terdaftar
        </span>
      </div>

      {/* Konten Daftar Anak (Loading / Success / Empty) */}
      {loading ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500 flex flex-col items-center gap-2">
          <Loader2 size={28} className="animate-spin text-teal-700" />
          <p className="text-sm">Memuat data anak...</p>
        </div>
      ) : dataAnak.length > 0 ? (
        <div className="space-y-6">
          {dataAnak.map((anak, index) => (
            <div key={anak.id} className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center text-xs font-bold">
                  {index + 1}
                </span>
                <h3 className="text-sm font-semibold text-slate-600">
                  Anak {index + 1}
                </h3>
              </div>

              <ProfilAnak
                anak={anak}
                onEdit={handleStartEdit}
                onDelete={handleDeleteAnak}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
          <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center text-teal-700 mx-auto mb-4">
            <Baby size={28} />
          </div>
          <h3 className="font-semibold text-slate-800">Belum ada data anak</h3>
          <p className="text-sm text-slate-500 mt-2">
            Tambahkan data anak untuk mulai memantau hasil pemeriksaan.
          </p>
        </div>
=======

        <h3 className="text-lg font-bold text-slate-900">
          Daftar Anak
        </h3>

        <span className="text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-100 px-3 py-1.5 rounded-full">
          {dataAnak.length} anak terdaftar
        </span>

      </div>

      {/* Menampilkan Seluruh Anak */}
      {dataAnak.length > 0 ? (

        <div className="space-y-6">

          {dataAnak.map((anak, index) => (

            <div
              key={normalisasi(anak.nama_balita)}
              className="space-y-3"
            >

              <div className="flex items-center gap-2">

                <span className="w-7 h-7 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center text-xs font-bold">
                  {index + 1}
                </span>

                <h3 className="text-sm font-semibold text-slate-600">
                  Anak {index + 1}
                </h3>

              </div>

              <ProfilAnak anak={anak} />

            </div>

          ))}

        </div>

      ) : (

        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">

          <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center text-teal-700 mx-auto mb-4">
            <Baby size={28} />
          </div>

          <h3 className="font-semibold text-slate-800">
            Belum ada data anak
          </h3>

          <p className="text-sm text-slate-500 mt-2">
            Tambahkan data anak untuk mulai memantau
            hasil pemeriksaan.
          </p>

        </div>

>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
      )}

      {/* Informasi Tambahan */}
      <div className="bg-teal-50/70 border border-teal-100 rounded-2xl p-5 flex items-start gap-3">
<<<<<<< HEAD
        <Info size={18} className="text-teal-700 shrink-0 mt-0.5" />
        <p className="text-xs text-teal-900 leading-relaxed">
          Data kesehatan anak bersumber dari pemeriksaan kader Posyandu dan
          tidak dapat diubah oleh warga. Hasil skrining gizi merupakan informasi
          awal, bukan diagnosis medis.
        </p>
      </div>
    </div>
  );
}
=======

        <Info
          size={18}
          className="text-teal-700 shrink-0 mt-0.5"
        />

        <p className="text-xs text-teal-900 leading-relaxed">
          Data kesehatan anak bersumber dari pemeriksaan
          kader Posyandu dan tidak dapat diubah oleh warga.
          Hasil skrining gizi merupakan informasi awal,
          bukan diagnosis medis.
        </p>

      </div>

    </div>
  );
}
>>>>>>> 5812c20e7d6d933808e36b829669bb4fd740b585
