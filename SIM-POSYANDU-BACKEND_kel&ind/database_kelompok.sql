CREATE TABLE pemeriksaan (
    id SERIAL PRIMARY KEY,
    nama_balita VARCHAR(100) NOT NULL,
    umur_bulan INTEGER,
    tanggal_periksa DATE NOT NULL,
    berat_badan DECIMAL(5,2),
    tinggi_badan DECIMAL(5,2),
    status_gizi VARCHAR(50),
    catatan TEXT
);