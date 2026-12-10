# Sistem Pemesanan Kamar Hotel

**Mata Kuliah:** Pemrograman Dasar  
**Dosen Pengampu:** Salnan Ratih Asriningtias, ST., MT.  
**Kelas:** T1-B | **Kelompok:** 3  
**Program Studi:** Teknologi Informasi, Fakultas Vokasi, Universitas Brawijaya  
**Repository:** [ProjectUAS](https://github.com/diandramaharani08/ProjectUAS.git)
**Laporan:** [Laporan UAS Kelompok3](https://docs.google.com/document/d/1SjjDp0AP0AWNe9p2J2TSe8KgijgqPrFd/edit?usp=sharing&ouid=111156460251088435018&rtpof=true&sd=true)

---

## Penjelasan Program "Sistem Pemesanan Kamar Hotel"

Program ini dibuat untuk membantu proses pemesanan kamar hotel dengan menghitung total biaya yang harus dibayar oleh tamu. Pengguna sistem ini adalah petugas resepsionis hotel yang bertugas memasukkan data pemesanan tamu.
## Daftar Fitur

| No | Fitur | Keterangan |
|---|---|---|
| 1 | Tambah reservasi (Create) | Input data tamu dengan validasi, ID unik 6 angka dibuat otomatis, nota langsung tampil |
| 2 | Lihat semua reservasi (Read) | Tabel rapi beserta jumlah data, total, dan rata-rata pendapatan |
| 3 | Lihat detail reservasi (Read) | Nota lengkap berdasarkan ID |
| 4 | Ubah reservasi (Update) | Ubah data berdasarkan ID, total dihitung ulang |
| 5 | Hapus reservasi (Delete) | Hapus berdasarkan ID dengan konfirmasi (Y/T) |
| 6 | Cari reservasi (Search) | Kata kunci nama (tidak sensitif huruf besar/kecil) + filter tipe kamar, fasilitas, dan batas harga |
| 0 | Keluar | Menghentikan program |

## Daftar Fitur

| No | Fitur | Keterangan |
|---|---|---|
| 1 | Tambah reservasi (Create) | Input data tamu dengan validasi, ID unik 6 angka dibuat otomatis, nota langsung tampil |
| 2 | Lihat semua reservasi (Read) | Tabel rapi beserta jumlah data, total, dan rata-rata pendapatan |
| 3 | Lihat detail reservasi (Read) | Nota lengkap berdasarkan ID |
| 4 | Ubah reservasi (Update) | Ubah data berdasarkan ID, total dihitung ulang |
| 5 | Hapus reservasi (Delete) | Hapus berdasarkan ID dengan konfirmasi (Y/T) |
| 6 | Cari reservasi (Search) | Kata kunci nama (tidak sensitif huruf besar/kecil) + filter tipe kamar, fasilitas, dan batas harga |
| 0 | Keluar | Menghentikan program |

## Cara Instal dan Menjalankan

1. Pastikan **Node.js** sudah terpasang.
2. Clone repository:
   ```bash
   git clone https://github.com/diandramaharani08/ProjectUAS.git
   cd ProjectUAS
   ```
3. Instal dependensi:
   ```bash
   npm install
   ```
4. Jalankan program (di terminal)
   ```bash
   npx ts-node src/index.ts
   ```

## Daftar Anggota Kelompok

| No. | Nama Lengkap Mahasiswa | NIM | Akun GitHub |
| :---: | :--- | :--- | :--- |
| 1 | Diandra Maharani | 263140700111007 | [@diandramaharani08](https://github.com/diandramaharani08) |
| 2 | Salwa Rezekiya Pribadi | 263140701111003 | [@salwarzkiyaa](https://github.com/salwarzkiyaa) |
| 3 | Yuvanez Arnavau Al Vannan | 263140700111053 | [@yuvanezarnavau](https://github.com/yuvanezarnavau) |

---

## Tabel Pembagian Tugas Progress 1 (23 November 2026)

| Nama & NIM | Akun GitHub | Tugas yang Dikerjakan |
| :--- | :--- | :--- |
| **Diandra Maharani**<br>NIM: `263140700111007` | `@diandramaharani08` | 1. Setup repositori<br>2. Mengisi `README.md` dengan daftar anggota, akun GitHub, dan tabel pembagian tugas<br>3. Mengerjakan laporan 1.2<br>4. Melakukan percobaan *hello console* |
| **Salwa Rezekiya Pribadi**<br>NIM: `263140701111003` | `@salwarzkiyaa` | 1. Membantu pengisian `README.md`<br>2. Mengerjakan laporan 1.1<br>3. Melakukan percobaan *hello console* |
| **Yuvanez Arnavau Al Vannan**<br>NIM: `263140700111053` | `@yuvanezarnavau` | 1. Menentukan tema dan judul sistem<br>2. Mengerjakan laporan 3.2<br>3. Melakukan percobaan *hello console* |

## Tabel Pembagian Tugas Progress 2 (27 November 2026)

| Nama & NIM | Akun GitHub | Tugas yang Dikerjakan |
|---|---|---|
| **Diandra Maharani**<br>NIM: `263140700111007` | `@diandramaharani08` | 1. Merancang fitur fungsi dasar<br>2. Membuat flowchart menu utama<br>3. Merancang laporan 1.3, 1.4, dan 1.5<br>4. Memperbarui `README.md` |
| **Salwa Rezekiya Pribadi**<br>NIM: `263140701111003` | `@salwarzkiyaa` | 1. Merancang fitur kerangka menu utama<br>2. Merancang laporan 3.1<br>3. Mengambil screenshot terminal<br>4. Memperbarui `README.md` |
| **Yuvanez Arnavau Al Vannan**<br>NIM: `263140700111053` | `@yuvanezarnavau` | 1. Merancang fitur struktur data<br>2. Merancang laporan 2.1 dan 2.2<br>3. Membantu merancang flowchart<br>4. Memperbarui `README.md` |

## Tabel Pembagian Tugas Progress 3 (30 November 2026)

| Nama & NIM | Akun GitHub | Tugas yang Dikerjakan |
|---|---|---|
| **Diandra Maharani**<br>NIM: 263140700111007 | @diandramaharani08 | 1. Merancang fungsi input dengan validasi<br>2. Memperbarui laporan 3.1<br>3. Mengambil screenshot terminal |
| **Salwa Rezekiya Pribadi**<br>NIM: 263140701111003 | @salwarzkiyaa | 1. Merancang fitur create (tambah reservasi)<br>2. Memperbarui `README.md`<br>3. Memperbarui laporan 3.2 |
| **Yuvanez Arnavau Al Vannan**<br>NIM: 263140700111053 | @yuvanezarnavau | 1. Merancang fungsi pembuat ID baru<br>2. Memperbarui laporan 1.5<br>3. Memperbarui README.md |

## Tabel Pembagian Tugas Progress 4 (2 Desember 2026)

| Nama & NIM | Akun GitHub | Tugas yang Dikerjakan |
|---|---|---|
| **Diandra Maharani**<br>NIM: 263140700111007 | @diandramaharani08 | 1. Merancang fitur read (membaca seluruh data reservasi)<br>2. Memperbarui `README.md`<br>3. Memperbarui laporan 1.5 |
| **Salwa Rezekiya Pribadi**<br>NIM: 263140701111003 | @salwarzkiyaa | 1. Memperbarui kode program case 1 case 2 pada menu utama<br>2. Memperbarui laporan 3.1<br>3. Memperbarui `README.md` |
| **Yuvanez Arnavau Al Vannan**<br>NIM: 263140700111053 | @yuvanezarnavau | 1. Merancang fitur read (membaca salah satu detail reservasi)<br>2. Memperbarui laporan 3.2<br>3. Mengambil screenshot terminal |

## Tabel Pembagian Tugas Progress 5 (4 Desember 2026)

| Nama & NIM | Akun GitHub | Tugas yang Dikerjakan |
|---|---|---|
| **Diandra Maharani**<br>NIM: `263140700111007` | `@diandramaharani08` | 1. Merancang fitur update (ubah reservasi)<br>2. Memperbarui `README.md`<br>3. Memperbarui laporan 1.5 |
| **Salwa Rezekiya Pribadi**<br>NIM: `263140701111003` | `@salwarzkiyaa` | 1. Membantu merancang fitur update<br>2. Memperbarui laporan 3.2<br>3. Mengambil screenshot terminal |
| **Yuvanez Arnavau Al Vannan**<br>NIM: `263140700111053` | `@yuvanezarnavau` | 1. Merancang fitur delete (hapus reservasi)<br>2. Memperbarui laporan 3.1<br>3. Mengambil screenshot terminal |

## Tabel Pembagian Tugas Progress 6 (7 Desember 2026)

| Nama & NIM | Akun GitHub | Tugas yang Dikerjakan |
|---|---|---|
| **Diandra Maharani**<br>NIM: 263140700111007 | @diandramaharani08 | 1. Memperbaiki kode fitur search<br>2. Memperbarui laporan 3.1<br>3. Mengambil screenshot terminal<br>4. Memperbarui README.md |
| **Salwa Rezekiya Pribadi**<br>NIM: 263140701111003 | @salwarzkiyaa | 1. Memperbarui README.md<br>2. Memperbarui laporan 3.2<br>3. Memperbaiki kode fitur search |
| **Yuvanez Arnavau Al Vannan**<br>NIM: 263140700111053 | @yuvanezarnavau | 1. Merancang fitur search<br>2. Memperbarui laporan 1.5<br>3. Memperbarui README.md |

### Pembagian Tugas Progress 7

| Nama & NIM | Akun GitHub | Tugas yang Dikerjakan |
|10|12|2026|
| Diandra Maharani<br>`263140700111007` | [@diandramaharani08](https://github.com/diandramaharani08) | 1. Memperbarui README.md dengan menambahkan file screenshot dan instruksi cara instal<br>2. Melakukan pengujian program final |
| Salwa Rezekiya Pribadi<br>`263140701111003` | [@salwarzkiyaa](https://github.com/salwarzkiyaa) | 1. Memperbarui README.md pada bagian pembagian tugas Progress 7<br>2. Melakukan pengujian program final |
| Yuvanez Arnavau Al Vannan<br>`263140700111053` | [@yuvanezarnavau](https://github.com/yuvanezarnavau) | 1. Memperbarui README.md dengan menambahkan daftar fitur program<br>2. Melakukan pengujian program final |

| Fitur | Tampilan |
|---|---|
| Menu utama | ![Menu utama](docs/screenshots/menuUtama.png) |
| Tambah reservasi | ![Tambah 1](docs/screenshots/create1.png) ![Tambah 2](docs/screenshots/create2.png) ![Tambah 3](docs/screenshots/create3.png) |
| Lihat semua / detail | ![Lihat 1](docs/screenshots/read1.png) ![Lihat 2](docs/screenshots/read2.png) |
| Ubah reservasi | ![Ubah 1](docs/screenshots/update1.png) ![Ubah 2](docs/screenshots/update2.png) ![Ubah 3](docs/screenshots/update3.png) |
| Hapus reservasi | ![Hapus](docs/screenshots/delete.png) |
| Cari reservasi | ![Cari](docs/screenshots/search.png) |