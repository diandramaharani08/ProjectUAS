import * as readline from "readline-sync";

const tanya = (pertanyaan: string): string => {
    // trim() berfungsi untuk menghapus spasi di awal dan akhir input
    return readline.question(pertanyaan).trim(); 
    // readline.question() menunggu sampai pengguna menekan Enter, lalu mengembalikan jawabannya
};

// Struktur data dan tipe data untuk satu reservasi tamu
interface Reservasi {
    id: number;              // id unik yang didapat tamu
    namaTamu: string;        // nama tamu yang memesan kamar
    jumlahTamu: number;      // jumlah tamu yang menginap
    kodeKamar: number;       // kode tipe kamar yang dipilih (1-3)
    kodeFasilitas: number;   // kode fasilitas bintang yang dipilih (1-3)
    jumlahHari: number;      // jumlah hari menginap
    kodePaket: number;       // kode paket makan (1-4)
    kodeLayanan: number;     // kode layanan tambahan (1-3)
    bawaElektronik: boolean; // true jika tamu membawa alat elektronik
    kodeBayar: number;       // kode metode pembayaran (1-4)
}

// Struktur data untuk pilihan paket makan, layanan, dan metode bayar
interface Pilihan {
    kode: number;  // nomor pilihan
    nama: string;  // nama pilihan
    harga: number; // harga pilihan (untuk metode bayar & biaya admin)
}

// Struktur data untuk hasil perhitungan biaya reservasi
interface Rincian {
    tipeKamar: string;  // nama tipe kamar yang dipilih
    hargaKamar: number; // harga sebelum diskon
    diskon: number;     // presentase diskon 
    potongan: number;   // potongan khusus kartu debit
    admin: number;      // biaya admin metode pembayaran
    totalBayar: number; // total yang harus dibayar
}

// Data tetap (const) dan data yang berubah (let)
// Biaya tambahan jika tamu membawa alat elektronik (nilai tetap)
const HARGA_ELEKTRONIK: number = 150000;

// Daftar tipe kamar dan harganya per malam
const DAFTAR_KAMAR: Pilihan[] = [
    { kode: 1, nama: "Standard", harga: 500000 },
    { kode: 2, nama: "Deluxe", harga: 700000 },
    { kode: 3, nama: "Suite", harga: 1000000 },
];

// Daftar fasilitas hotel berdasarkan bintang beserta biaya tambahannya
const DAFTAR_FASILITAS: Pilihan[] = [
    { kode: 1, nama: "Bintang 3", harga: 150000 },
    { kode: 2, nama: "Bintang 4", harga: 250000 },
    { kode: 3, nama: "Bintang 5", harga: 350000 },
];

// Batas minimal dan maksimal ID tamu
const ID_MIN: number = 100000;
const ID_MAX: number = 999999;

// Daftar paket makan beserta harganya
const DAFTAR_PAKET: Pilihan[] = [
    { kode: 1, nama: "Paket sarapan prasmanan", harga: 100000 },
    { kode: 2, nama: "Paket sarapan standar", harga: 50000 },
    { kode: 3, nama: "Paket 3x makan prasmanan", harga: 200000 },
    { kode: 4, nama: "Paket 3x makan standar", harga: 150000 },
];

// Daftar layanan tambahan beserta harganya
const DAFTAR_LAYANAN: Pilihan[] = [
    { kode: 1, nama: "Laundry", harga: 70000 },
    { kode: 2, nama: "Pembersihan kamar", harga: 100000 },
    { kode: 3, nama: "Penjemputan di bandara", harga: 50000 },
];

// Daftar metode pembayaran dan biaya adminnya
const DAFTAR_BAYAR: Pilihan[] = [
    { kode: 1, nama: "Kartu debit", harga: 2500 },
    { kode: 2, nama: "Transfer bank", harga: 5000 },
    { kode: 3, nama: "Uang tunai", harga: 0 },
    { kode: 4, nama: "QRIS", harga: 1500 },
];

// Array untuk menyimpan seluruh data reservasi
let dataReservasi: Reservasi[] = [];

// Fungsi tanpa parameter yang mengembalikan ID acak 6 angka yang unik
const buatIdBaru = (): number => {
    let idBaru: number;
    do {
        // Membuat angka acak dari 100000 sampai 999999
        idBaru = Math.floor(Math.random() * (ID_MAX - ID_MIN + 1)) + ID_MIN;
        // Ulangi jika ID tersebut sudah dipakai reservasi lain
    } while (dataReservasi.some((r) => r.id === idBaru));
    return idBaru;
};

//Fungsi fungsi
// Fungsi untuk memberi format rupiah dengan titik ribuan
const formatRupiah = (angka: number): string => {
    // toLocaleString('id-ID') berfungsi untuk memberikan titik ribuan
    return "Rp" + Math.round(angka).toLocaleString("id-ID");
    // Math.round() berfungsi untuk membulatkan angka desimal ke bilangan bulat terdekat
};

// Fungsi untuk mencari pilihan berdasarkan kode memakai find()
function cariPilihan(daftar: Pilihan[], kode: number): Pilihan {
    const hasil: Pilihan | undefined = daftar.find((p) => p.kode === kode);
    // Jika tidak ditemukan, kembalikan pilihan pertama sebagai cadangan
    return hasil !== undefined ? hasil : daftar[0]; 
}

// Fungsi untuk menghitung potongan harga berdasarkan jumlah hari menginap
function hitungPotonganHari(jumlahHari: number): number {
    if (jumlahHari < 4) {
        return 0;
    } else if (jumlahHari >= 4 && jumlahHari <= 8) { // if dengan 2 kondisi (&&)
        return 200000;
    } else {
        return 300000;
    }
}

// Fungsi yang mengembalikan nilai hasil hitung seluruh biaya satu reservasi
function hitungRincian(r: Reservasi): Rincian {
    // Mengambil data kamar, fasilitas, paket makan, dan layanan sesuai kode
    const kamar: Pilihan = cariPilihan(DAFTAR_KAMAR, r.kodeKamar);
    const fasilitas: Pilihan = cariPilihan(DAFTAR_FASILITAS, r.kodeFasilitas);
    const paket: Pilihan = cariPilihan(DAFTAR_PAKET, r.kodePaket);
    const layanan: Pilihan = cariPilihan(DAFTAR_LAYANAN, r.kodeLayanan);

    // Menghitung harga kamar: harga per malam dikali jumlah hari
    let hargaKamar: number = kamar.harga * r.jumlahHari;
    hargaKamar -= hitungPotonganHari(r.jumlahHari); // dikurangi potongan hari
    hargaKamar += fasilitas.harga;                  // ditambah biaya fasilitas bintang
    hargaKamar += paket.harga + layanan.harga;      // ditambah paket & layanan
    // Ditambah biaya elektronik jika tamu membawa alat elektronik
    if (r.bawaElektronik) {
        hargaKamar += HARGA_ELEKTRONIK;
    }

    // Menentukan diskon berdasarkan total harga kamar
    let diskon: number;
    if (hargaKamar < 1000000) {
        diskon = 0;
    } else if (hargaKamar >= 1000000 && hargaKamar < 5000000) {
        diskon = 15;
    } else {
        diskon = 25;
    }

    // Menghitung total harga setelah diskon
    let totalHarga: number = hargaKamar;
    totalHarga *= (100 - diskon) / 100; // operator compound perkalian

    // Biaya admin diambil dari daftar metode pembayaran
    const admin: number = cariPilihan(DAFTAR_BAYAR, r.kodeBayar).harga;

    // Potongan khusus pembayaran kartu debit (nested 3 tingkat)
    let potongan: number = 0;
    if (r.kodeBayar === 1) {                 // tingkat 1: bayar pakai kartu debit
        if (totalHarga >= 500000) {          // tingkat 2: memenuhi syarat minimal
            if (totalHarga <= 1000000) {     // tingkat 3: menentukan besar potongan
                potongan = 100000;
            } else {
                potongan = 150000;
            }
        }
    }

    // Menghitung total bayar akhir
    let totalBayar: number = totalHarga;
    totalBayar -= potongan; // dikurangi potongan kartu debit
    totalBayar += admin;    // ditambah biaya admin

    // Mengembalikan seluruh hasil perhitungan
    return { tipeKamar: kamar.nama, hargaKamar, diskon, potongan, admin, totalBayar };
}

// Meminta input teks yang tidak boleh kosong (memakai do...while)
function inputTeks(pertanyaan: string): string {
    let jawaban: string;
    do {
        jawaban = tanya(pertanyaan);
        // Tampilkan pesan jika input kosong
        if (jawaban === "") {
            console.log("Input tidak boleh kosong!");
        }
    } while (jawaban === ""); // ulangi selama input masih kosong
    return jawaban;
}

// Meminta input angka bulat dalam rentang min sampai max
function inputAngka(pertanyaan: string, min: number, max: number): number {
    let angka: number = 0;
    let valid: boolean = false;
    // Ulangi terus sampai input valid
    while (!valid) {
        const teks: string = tanya(pertanyaan);
        angka = Number(teks); // konversi dari string ke number
        // Input salah jika kosong, bukan angka, bukan bilangan bulat, atau di luar rentang
        if (teks === "" || isNaN(angka) || !Number.isInteger(angka) || angka < min || angka > max) {
            console.log(`Input harus berupa angka bulat dari ${min} sampai ${max}!`);
        } else {
            valid = true;
        }
    }
    return angka;
}

// Meminta jawaban Y/T dan mengubahnya menjadi boolean
function inputYT(pertanyaan: string): boolean {
    while (true) {
        // toUpperCase berfungsi untuk mengubah input menjadi huruf kapital
        const jawaban: string = (tanya(pertanyaan)).toUpperCase();
        if (jawaban === "Y") return true;
        if (jawaban === "T") return false;
        console.log("Jawab dengan Y atau T saja!");
    }
}

// Fungsi tampilan
// Fungsi tanpa parameter dan tanpa return (void) untuk menampilkan menu utama
function tampilkanMenu(): void {
    console.log("\n========== MENU RESERVASI HOTEL ==========");
    console.log("1. Tambah reservasi");
    console.log("2. Lihat semua reservasi");
    console.log("3. Lihat detail reservasi");
    console.log("4. Ubah reservasi");
    console.log("5. Hapus reservasi");
    console.log("6. Cari reservasi");
    console.log("0. Keluar");
}

// Fungsi void untuk menampilkan daftar pilihan memakai forEach
function tampilkanPilihan(judul: string, daftar: Pilihan[]): void {
    console.log(`\n===== ${judul} =====`);
    daftar.forEach((p) => {
        console.log(`${p.kode}. ${p.nama} (${formatRupiah(p.harga)})`);
    });
}

// Fungsi void untuk menampilkan nota lengkap satu reservasi
function tampilkanNota(r: Reservasi): void {
    const rincian: Rincian = hitungRincian(r);
    // Mengubah jumlah hari menjadi minggu dan sisa hari (memakai / dan %)
    const minggu: number = Math.floor(r.jumlahHari / 7);
    const sisaHari: number = r.jumlahHari % 7;

    console.log("\n=========== NOTA PESANAN ===========");
    console.log("ID Reservasi       : " + r.id);
    console.log("Nama Tamu          : " + r.namaTamu);
    console.log("Jumlah Tamu        : " + r.jumlahTamu);
    console.log("Tipe Kamar         : " + rincian.tipeKamar);
    console.log("Fasilitas          : " + cariPilihan(DAFTAR_FASILITAS, r.kodeFasilitas).nama);
    console.log(`Lama Menginap      : ${r.jumlahHari} hari (${minggu} minggu ${sisaHari} hari)`);
    console.log("Paket Makan        : " + cariPilihan(DAFTAR_PAKET, r.kodePaket).nama);
    console.log("Layanan Tambahan   : " + cariPilihan(DAFTAR_LAYANAN, r.kodeLayanan).nama);
    console.log("Membawa Elektronik : " + (r.bawaElektronik ? "Ya" : "Tidak"));
    console.log("Metode Pembayaran  : " + cariPilihan(DAFTAR_BAYAR, r.kodeBayar).nama);
    console.log("____________________________________");
    console.log("Harga Kamar        : " + formatRupiah(rincian.hargaKamar));
    console.log("Diskon             : " + rincian.diskon + "%");
    console.log("Potongan Biaya     : " + formatRupiah(rincian.potongan));
    console.log("Biaya Admin        : " + formatRupiah(rincian.admin));
    console.log("____________________________________");
    console.log("Total Pesanan      : " + formatRupiah(rincian.totalBayar));
}

// Fungsi void untuk menampilkan daftar reservasi dalam bentuk tabel
function tampilkanTabel(daftar: Reservasi[]): void {
    // Pesan khusus jika data masih kosong
    if (daftar.length === 0) {
        console.log("Data reservasi kosong.");
        return;
    }

    // Judul kolom tabel, padEnd untuk merapikan lebar kolom
    console.log("\n" + "No".padEnd(4) + "ID".padEnd(8) + "Nama Tamu".padEnd(20) +
        "Kamar".padEnd(10) + "Fasilitas".padEnd(11) + "Hari".padEnd(6) + "Total Bayar");
    console.log("-".repeat(72));

    // Menampilkan setiap data memakai perulangan for
    for (let i = 0; i < daftar.length; i++) {
        const r: Reservasi = daftar[i];
        const rincian: Rincian = hitungRincian(r);
        const fasilitas: string = cariPilihan(DAFTAR_FASILITAS, r.kodeFasilitas).nama;
        console.log(String(i + 1).padEnd(4) + String(r.id).padEnd(8) + r.namaTamu.padEnd(20) +
            rincian.tipeKamar.padEnd(10) + fasilitas.padEnd(11) + String(r.jumlahHari).padEnd(6) +
            formatRupiah(rincian.totalBayar));
    }

    // Menghitung total dan rata-rata pendapatan memakai for...of
    let totalPendapatan: number = 0;
    for (const r of daftar) {
        totalPendapatan += hitungRincian(r).totalBayar;
    }
    let rataRata: number = totalPendapatan;
    rataRata /= daftar.length; // operator compound pembagian

    console.log("-".repeat(72));
    console.log(`Jumlah data: ${daftar.length} | Total: ${formatRupiah(totalPendapatan)} | Rata-rata: ${formatRupiah(rataRata)}`);
}

// CREATE: menambah reservasi baru
function tambahReservasi(): void {
    console.log("\n===== TAMBAH RESERVASI =====");
    // Input data tamu dengan validasi
    const namaTamu: string = inputTeks("Masukkan nama tamu: ");
    const jumlahTamu: number = inputAngka("Masukkan jumlah tamu: ", 1, 20);

    // Memilih tipe kamar sendiri
    tampilkanPilihan("TIPE KAMAR (harga per malam)", DAFTAR_KAMAR);
    const kodeKamar: number = inputAngka("Masukkan tipe kamar pilihan tamu (1-3): ", 1, 3);

    // Memilih fasilitas hotel berdasarkan bintang
    tampilkanPilihan("FASILITAS", DAFTAR_FASILITAS);
    const kodeFasilitas: number = inputAngka("Masukkan fasilitas pilihan tamu (1-3): ", 1, 3);

    const jumlahHari: number = inputAngka("Masukkan jumlah hari menginap: ", 1, 60);

    // Memilih paket makan
    tampilkanPilihan("PAKET MAKAN", DAFTAR_PAKET);
    const kodePaket: number = inputAngka("Masukkan paket pilihan tamu (1-4): ", 1, 4);

    // Memilih layanan tambahan
    tampilkanPilihan("LAYANAN TAMBAHAN", DAFTAR_LAYANAN);
    const kodeLayanan: number = inputAngka("Masukkan layanan pilihan tamu (1-3): ", 1, 3);

    // Menanyakan alat elektronik
    const bawaElektronik: boolean = inputYT("\nApakah tamu membawa alat elektronik? (Y/T): ");

    // Memilih metode pembayaran
    tampilkanPilihan("METODE PEMBAYARAN (biaya admin)", DAFTAR_BAYAR);
    const kodeBayar: number = inputAngka("Masukkan metode pembayaran (1-4): ", 1, 4);

    // Membuat objek reservasi baru dengan id unik
    const baru: Reservasi = {
        id: buatIdBaru(),
        namaTamu, jumlahTamu, kodeKamar, kodeFasilitas, jumlahHari, kodePaket, kodeLayanan, bawaElektronik, kodeBayar,
    };

    // Menyimpan ke array memakai push
    dataReservasi.push(baru);
    console.log(`\nReservasi berhasil ditambahkan dengan ID ${baru.id}.`);
    tampilkanNota(baru);
}

// READ: menampilkan detail satu reservasi berdasarkan id
function lihatDetail(): void {
    // Pesan khusus jika data masih kosong
    if (dataReservasi.length === 0) {
        console.log("Data reservasi kosong.");
        return;
    }
    const id: number = inputAngka("Masukkan ID reservasi (6 angka): ", ID_MIN, ID_MAX);
    // Mencari data berdasarkan id memakai find
    const data: Reservasi | undefined = dataReservasi.find((r) => r.id === id);
    if (!data) {
        console.log(`Reservasi dengan ID ${id} tidak ditemukan.`);
    } else {
        tampilkanNota(data);
    }
}

// UPDATE: mengubah data reservasi berdasarkan id
function ubahReservasi(): void {
    // Pesan khusus jika data masih kosong
    if (dataReservasi.length === 0) {
        console.log("Data reservasi kosong.");
        return;
    }
    const id: number = inputAngka("Masukkan ID reservasi yang akan diubah (6 angka): ", ID_MIN, ID_MAX);
    // find mengembalikan objek asli, jadi perubahan langsung tersimpan di array
    const data: Reservasi | undefined = dataReservasi.find((r) => r.id === id);
    if (data === undefined) {
        console.log(`Reservasi dengan ID ${id} tidak ditemukan.`);
        return;
    }

    tampilkanNota(data);
    let pilihanUbah: number;
    // Menu ubah diulang sampai pengguna memilih 0 (selesai)
    do {
        console.log("\n--- Data yang ingin diubah ---");
        console.log("1. Nama tamu");
        console.log("2. Jumlah tamu");
        console.log("3. Tipe kamar");
        console.log("4. Fasilitas");
        console.log("5. Jumlah hari menginap");
        console.log("6. Paket makan");
        console.log("7. Layanan tambahan");
        console.log("8. Alat elektronik");
        console.log("9. Metode pembayaran");
        console.log("0. Selesai");
                pilihanUbah = inputAngka("Pilih (0-9): ", 0, 9);

     // Mengubah data sesuai pilihan
        switch (pilihanUbah) {
            case 1:
                data.namaTamu = inputTeks("Nama tamu baru: ");
                break;
            case 2:
                data.jumlahTamu = inputAngka("Jumlah tamu baru: ", 1, 20);
                break;
            case 3:
                tampilkanPilihan("TIPE KAMAR (harga per malam)", DAFTAR_KAMAR);
                data.kodeKamar = inputAngka("Tipe kamar baru (1-3): ", 1, 3);
                break;
            case 4:
                tampilkanPilihan("FASILITAS", DAFTAR_FASILITAS);
                data.kodeFasilitas = inputAngka("Fasilitas baru (1-3): ", 1, 3);
                break;
            case 5:
                data.jumlahHari = inputAngka("Jumlah hari menginap baru: ", 1, 60);
                break;
            case 6:
                tampilkanPilihan("PAKET MAKAN", DAFTAR_PAKET);
                data.kodePaket = inputAngka("Paket baru (1-4): ", 1, 4);
                break;
            case 7:
                tampilkanPilihan("LAYANAN TAMBAHAN", DAFTAR_LAYANAN);
                data.kodeLayanan = inputAngka("Layanan baru (1-3): ", 1, 3);
                break;
            case 8:
                data.bawaElektronik = inputYT("Membawa alat elektronik? (Y/T): ");
                break;
            case 9:
                tampilkanPilihan("METODE PEMBAYARAN (biaya admin)", DAFTAR_BAYAR);
                data.kodeBayar = inputAngka("Metode pembayaran baru (1-4): ", 1, 4);
                break;
            case 0:
                console.log("Perubahan disimpan.");
                break;
            default: // Muncul jika pilihan tidak sesuai
                console.log("Pilihan tidak tersedia!");
                break;
        }
      } while (pilihanUbah !== 0); // ulangi selama belum memilih selesai

    // Menampilkan nota terbaru setelah diubah (total dihitung ulang)
    tampilkanNota(data);
}

// DELETE: menghapus reservasi berdasarkan id dengan konfirmasi
function hapusReservasi(): void {
    // Pesan khusus jika data masih kosong
    if (dataReservasi.length === 0) {
        console.log("Data reservasi kosong.");
        return;
    }
    const id: number = inputAngka("Masukkan ID reservasi yang akan dihapus (6 angka): ", ID_MIN, ID_MAX);

 // Mencari posisi data di array memakai findIndex
    const indeks: number = dataReservasi.findIndex((r) => r.id === id);
    if (indeks === -1) {
        console.log(`Reservasi dengan ID ${id} tidak ditemukan.`);
        return;
    }

 // Meminta konfirmasi sebelum menghapus
    const yakin: boolean = inputYT(`Yakin hapus reservasi atas nama ${dataReservasi[indeks].namaTamu}? (Y/T): `);
    if (yakin) {
        dataReservasi.splice(indeks, 1); // menghapus 1 data pada posisi indeks
        console.log("Reservasi berhasil dihapus.");
    } else {
        console.log("Penghapusan dibatalkan.");
    }
}
// SEARCH: mencari reservasi berdasarkan kata kunci nama + filter tipe kamar, fasilitas, dan harga
function cariReservasi(): void {
    // Pesan khusus jika data masih kosong
    if (dataReservasi.length === 0) {
        console.log("Data reservasi kosong.");
        return;
    }
    console.log("\n===== CARI RESERVASI =====");

 // Kata kunci boleh kosong agar bisa mencari dengan filter saja
    const kataKunci: string = (tanya("Kata kunci nama tamu (kosongkan untuk semua): ")).toLowerCase();    

 // Filter tipe kamar
    console.log("Filter tipe kamar: 0. Semua  1. Standard  2. Deluxe  3. Suite");
    const kodeTipe: number = inputAngka("Pilih (0-3): ", 0, 3);    

 // Filter fasilitas bintang
    console.log("Filter fasilitas: 0. Semua  1. Bintang 3  2. Bintang 4  3. Bintang 5");
    const kodeBintang: number = inputAngka("Pilih (0-3): ", 0, 3);

 // Filter batas maksimal total bayar
    const maksHarga: number = inputAngka("Batas maksimal total bayar (0 = tanpa batas): ", 0, 1000000000);

// Menyaring data memakai filter (pencarian tidak sensitif huruf besar/kecil)
    const hasil: Reservasi[] = dataReservasi.filter((r) => {
        const rincian: Rincian = hitungRincian(r);
        const cocokNama: boolean = r.namaTamu.toLowerCase().includes(kataKunci);
        const cocokTipe: boolean = kodeTipe === 0 || r.kodeKamar === kodeTipe;
        const cocokBintang: boolean = kodeBintang === 0 || r.kodeFasilitas === kodeBintang;
        const cocokHarga: boolean = maksHarga === 0 || rincian.totalBayar <= maksHarga;
        return cocokNama && cocokTipe && cocokBintang && cocokHarga;
    });

// Menampilkan hasil pencarian
    if (hasil.length === 1) {
        console.log("Tidak ada reservasi yang cocok.");
    } else {
        console.log(`Ditemukan ${hasil.length} reservasi:`);
        tampilkanTabel(hasil);
    }
}    


// Program utama (kerangka menu)
// Menu utama diulang terus sampai pengguna memilih keluar
function main(): void {
    let berjalan: boolean = true;
    while (berjalan) {
        tampilkanMenu();
        const pilihan: string = tanya("Pilih menu (0-6): ");
        // Menjalankan fitur sesuai pilihan menu
        switch (pilihan) {
            case "1":
                tambahReservasi();
                break;
            case "2":
                console.log("\n===== DAFTAR SEMUA RESERVASI =====");
                tampilkanTabel(dataReservasi);
                break;
            case "3":
                lihatDetail();
                break;
            case "4":
                ubahReservasi();
                break;
            case "5":
                hapusReservasi();
                break;
            case "6":
                console.log("Fitur cari reservasi belum tersedia.");
                break;
            case "0":
                berjalan = false; // menghentikan perulangan menu
                console.log("\n===== TERIMAKASIH =====");
                break;
            default: // Muncul jika menu yang dimasukkan tidak valid
                console.log("Menu tidak valid! Masukkan angka 0 sampai 6.");
                break;
        
        }
    }
}

// Menjalankan program
main();

