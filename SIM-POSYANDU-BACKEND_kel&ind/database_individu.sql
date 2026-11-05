CREATE TABLE orang_tua (
    id SERIAL PRIMARY KEY,
    nama_ibu VARCHAR(100),
    no_hp VARCHAR(15),
    alamat TEXT
);

CREATE TABLE balita (
    id SERIAL PRIMARY KEY,
    id_orang_tua INTEGER REFERENCES orang_tua(id),
    nama_balita VARCHAR(100),
    tanggal_lahir DATE,
    jenis_kelamin VARCHAR(10)
);

CREATE TABLE buku_kia (
    id SERIAL PRIMARY KEY,
    id_balita INTEGER UNIQUE REFERENCES balita(id),
    no_registrasi VARCHAR(50),
    tanggal_diterbitkan DATE
);

CREATE TABLE kader (
    id SERIAL PRIMARY KEY,
    nama_kader VARCHAR(100),
    jabatan VARCHAR(50)
);

CREATE TABLE jadwal_posyandu (
    id SERIAL PRIMARY KEY,
    tanggal_kegiatan DATE,
    lokasi VARCHAR(100),
    tema_kegiatan TEXT
);

CREATE TABLE penugasan_kader (
    id_kader INTEGER REFERENCES kader(id),
    id_jadwal INTEGER REFERENCES jadwal_posyandu(id),
    PRIMARY KEY (id_kader, id_jadwal)
);

CREATE TABLE pemeriksaan (
    id SERIAL PRIMARY KEY,
    id_balita INTEGER REFERENCES balita(id),
    id_jadwal INTEGER REFERENCES jadwal_posyandu(id),
    berat_badan DECIMAL(5,2),
    tinggi_badan DECIMAL(5,2),
    status_gizi VARCHAR(50),
    catatan TEXT
);