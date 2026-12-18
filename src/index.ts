import readlineSync from "readline-sync";

type Barang = {
    id: string;
    nama: string;
    kategori: string;
    harga: number;
    stok: number;
};

let daftarBarang: Barang[] = [
    { id: "BR001", nama: "Indomie Goreng", kategori: "Makanan", harga: 3500, stok: 50 },
    { id: "BR002", nama: "Aqua 600ml", kategori: "Minuman", harga: 4000, stok: 35 },
    { id: "BR003", nama: "Chitato", kategori: "Snack", harga: 12000, stok: 20 },
    { id: "BR004", nama: "Sabun Lifebuoy", kategori: "Perawatan", harga: 5000, stok: 25 },
    { id: "BR005", nama: "Kopi Good Day", kategori: "Minuman", harga: 2500, stok: 40 }
];

// FUNGSI UMUM

// Fungsi tanpa parameter dan tanpa return
function tampilkanGaris(): void {
    console.log("==================================================");
}

// Fungsi tanpa parameter dengan return
function hitungJumlahJenisBarang(): number {
    return daftarBarang.length;
}

// Fungsi dengan parameter dan return
function cariBarangById(id: string): Barang | undefined {
    return daftarBarang.find(
        (barang: Barang) => barang.id.toLowerCase() === id.toLowerCase()
    );
}

// Fungsi dengan parameter tanpa return
function tampilkanDetailBarang(barang: Barang): void {
    tampilkanGaris();
    console.log("                 DETAIL BARANG");
    tampilkanGaris();
    console.log(`ID       : ${barang.id}`);
    console.log(`Nama     : ${barang.nama}`);
    console.log(`Kategori : ${barang.kategori}`);
    console.log(`Harga    : Rp${barang.harga.toLocaleString("id-ID")}`);
    console.log(`Stok     : ${barang.stok}`);
    console.log(`Status   : ${barang.stok > 0 ? "Tersedia" : "Habis"}`);
    tampilkanGaris();
}

// Meminta input teks yang tidak boleh kosong
function inputTeks(pesan: string): string {
    let hasil = "";

    while (hasil.trim() === "") {
        hasil = readlineSync.question(pesan).trim();

        if (hasil === "") {
            console.log("Input tidak boleh kosong. Silakan coba lagi.");
        }
    }

    return hasil;
}

// Meminta input angka dan melakukan validasi
function inputAngka(
    pesan: string,
    minimal: number,
    bolehDesimal: boolean = false
): number {
    let angka = NaN;
    let valid = false;

    while (!valid) {
        const input = readlineSync.question(pesan).trim();
        angka = Number(input);

        if (input === "" || !Number.isFinite(angka)) {
            console.log("Input harus berupa angka yang valid.");

        } else if (angka < minimal) {
            console.log(`Angka minimal adalah ${minimal}.`);

        } else if (!bolehDesimal && !Number.isInteger(angka)) {
            console.log("Input harus berupa bilangan bulat.");
        } else {
            valid = true;
        }
    }

    return angka;
}

// Menghitung total nilai seluruh persediaan
function hitungTotalNilaiStok(): number {
    let totalNilai = 0;

    for (const barang of daftarBarang) {
        totalNilai += barang.harga * barang.stok;
    }

    return totalNilai;
}

// ============================================================
// 1. CREATE - MENAMBAHKAN BARANG
// ============================================================

function tambahBarang(): void {
    tampilkanGaris();
    console.log("                 TAMBAH BARANG");
    tampilkanGaris();

    let id = inputTeks("Masukkan ID barang: ").toUpperCase();

    // Validasi agar ID tidak duplikat
    while (cariBarangById(id) !== undefined) {
        console.log("ID sudah digunakan. Masukkan ID berbeda.");
        id = inputTeks("Masukkan ID barang: ").toUpperCase();
    }

    const nama = inputTeks("Masukkan nama barang: ");
    const kategori = inputTeks("Masukkan kategori barang: ");
    const harga = inputAngka("Masukkan harga barang (Rp): ", 1, true);
    const stok = inputAngka("Masukkan jumlah stok: ", 0);

    // Nested if untuk menentukan kondisi stok
    if (stok === 0) {
        console.log("Perhatian: Barang tersimpan dengan status HABIS.");
    } else {
        if (stok <= 5) {
            console.log("Perhatian: Stok barang tergolong sedikit.");
        } else {
            console.log("Stok barang mencukupi.");
        }
    }

    const barangBaru: Barang = {
        id,
        nama,
        kategori,
        harga,
        stok
    };

    // Menambahkan barang menggunakan push
    daftarBarang.push(barangBaru);

    console.log("\nBarang berhasil ditambahkan!");
    tampilkanDetailBarang(barangBaru);
}

// ============================================================
// 2. READ - MENAMPILKAN SELURUH BARANG
// ============================================================

function tampilkanSemuaBarang(): void {
    tampilkanGaris();
    console.log("              DAFTAR INVENTARIS TOKO");
    tampilkanGaris();

    if (daftarBarang.length === 0) {
        console.log("Belum ada data barang.");
        return;
    }

    console.log(
        "ID".padEnd(9) +
        "NAMA BARANG".padEnd(22) +
        "KATEGORI".padEnd(14) +
        "HARGA".padEnd(14) +
        "STOK".padEnd(8) +
        "STATUS"
    );

    tampilkanGaris();

    // Perulangan for untuk menampilkan data
    for (let i = 0; i < daftarBarang.length; i++) {
        const barang = daftarBarang[i];

        if (!barang) {
            continue;
        }

        const status = barang.stok > 0 ? "Tersedia" : "Habis";

        console.log(
            barang.id.padEnd(9) +
            barang.nama.substring(0, 20).padEnd(22) +
            barang.kategori.substring(0, 12).padEnd(14) +
            `Rp${barang.harga.toLocaleString("id-ID")}`.padEnd(14) +
            String(barang.stok).padEnd(8) +
            status
        );
    }

    tampilkanGaris();

    console.log(`Jumlah jenis barang: ${hitungJumlahJenisBarang()}`);

    console.log(
        `Total nilai persediaan: Rp${hitungTotalNilaiStok().toLocaleString("id-ID")}`
    );

    // Menghitung jumlah barang dengan stok genap
    let jumlahStokGenap = 0;

    daftarBarang.forEach((barang: Barang) => {
        if (barang.stok % 2 === 0) {
            jumlahStokGenap++;
        }
    });

    console.log(`Jumlah barang dengan stok genap: ${jumlahStokGenap}`);
}

// ============================================================
// 3. READ - DETAIL BARANG BERDASARKAN ID
// ============================================================

function lihatDetailBarang(): void {
    tampilkanGaris();
    console.log("                DETAIL BARANG");
    tampilkanGaris();

    const id = inputTeks("Masukkan ID barang yang dicari: ");
    const barang = cariBarangById(id);

    if (barang !== undefined) {
        tampilkanDetailBarang(barang);
    } else {
        console.log("Barang dengan ID tersebut tidak ditemukan.");
    }
}

// ============================================================
// 4. UPDATE - MENGUBAH DATA BARANG
// ============================================================

function ubahBarang(): void {
    tampilkanGaris();
    console.log("                 UBAH DATA BARANG");
    tampilkanGaris();

    const id = inputTeks("Masukkan ID barang yang akan diubah: ");

    const indeks = daftarBarang.findIndex(
        (barang: Barang) => barang.id.toLowerCase() === id.toLowerCase()
    );

    if (indeks === -1) {
        console.log("Barang tidak ditemukan. Data tidak dapat diubah.");
        return;
    }

    const barang = daftarBarang[indeks];

    if (!barang) {
        console.log("Data barang tidak ditemukan.");
        return;
    }

    console.log("\nData lama:");
    tampilkanDetailBarang(barang);

    console.log("Tekan ENTER jika data tidak ingin diubah.");

    const namaBaru = readlineSync.question(
        `Nama baru (${barang.nama}): `
    ).trim();

    const kategoriBaru = readlineSync.question(
        `Kategori baru (${barang.kategori}): `
    ).trim();

    const hargaBaru = readlineSync.question(
        `Harga baru (${barang.harga}): `
    ).trim();

    const stokBaru = readlineSync.question(
        `Stok baru (${barang.stok}): `
    ).trim();

    if (namaBaru !== "") {
        barang.nama = namaBaru;
    }

    if (kategoriBaru !== "") {
        barang.kategori = kategoriBaru;
    }

    if (hargaBaru !== "") {
        const angkaHarga = Number(hargaBaru);

        if (
            Number.isFinite(angkaHarga) &&
            angkaHarga > 0
        ) {
            barang.harga = angkaHarga;
        } else {
            console.log("Harga tidak valid. Harga lama tetap digunakan.");
        }
    }

    if (stokBaru !== "") {
        const angkaStok = Number(stokBaru);

        if (
            Number.isInteger(angkaStok) &&
            angkaStok >= 0
        ) {
            barang.stok = angkaStok;
        } else {
            console.log("Stok tidak valid. Stok lama tetap digunakan.");
        }
    }

    console.log("\nData barang berhasil diperbarui!");
    tampilkanDetailBarang(barang);
}

// ============================================================
// 5. DELETE - MENGHAPUS BARANG
// ============================================================

function hapusBarang(): void {
    tampilkanGaris();
    console.log("                 HAPUS BARANG");
    tampilkanGaris();

    const id = inputTeks("Masukkan ID barang yang akan dihapus: ");

    const indeks = daftarBarang.findIndex(
        (barang: Barang) => barang.id.toLowerCase() === id.toLowerCase()
    );

    if (indeks === -1) {
        console.log("Barang tidak ditemukan. Tidak ada data yang dihapus.");
        return;
    }

    const barang = daftarBarang[indeks];

    if (!barang) {
        console.log("Data barang tidak ditemukan.");
        return;
    }

    tampilkanDetailBarang(barang);

    const konfirmasi = readlineSync.question(
        "Yakin ingin menghapus barang ini? (Y/N): "
    ).trim().toUpperCase();

    if (konfirmasi === "Y") {
        const namaBarang = barang.nama;

        // Menghapus data menggunakan splice
        daftarBarang.splice(indeks, 1);

        console.log(`Barang ${namaBarang} berhasil dihapus.`);
    } else if (konfirmasi === "N") {
        console.log("Penghapusan dibatalkan.");
    } else {
        console.log("Pilihan tidak valid. Penghapusan dibatalkan.");
    }
}

// ============================================================
// 6. SEARCH - PENCARIAN BARANG
// ============================================================

function cariBarang(): void {
    tampilkanGaris();
    console.log("                 CARI BARANG");
    tampilkanGaris();

    const kataKunci = inputTeks(
        "Masukkan ID atau nama barang: "
    ).toLowerCase();

    const kategoriFilter = readlineSync.question(
        "Filter kategori (kosongkan jika semua): "
    ).trim().toLowerCase();

    // Filter berdasarkan ID, nama, dan kategori
    const hasil = daftarBarang.filter((barang: Barang) => {
        const cocokKataKunci =
            barang.id.toLowerCase().includes(kataKunci) ||
            barang.nama.toLowerCase().includes(kataKunci);

        const cocokKategori =
            kategoriFilter === "" ||
            barang.kategori.toLowerCase() === kategoriFilter;

        return cocokKataKunci && cocokKategori;
    });

    if (hasil.length === 0) {
        console.log("Barang yang sesuai tidak ditemukan.");
    } else {
        console.log(`Ditemukan ${hasil.length} barang:`);

        // Perulangan for...of
        for (const barang of hasil) {
            tampilkanDetailBarang(barang);
        }
    }
}

// ============================================================
// 7. FILTER - MENYARING BARANG
// ============================================================

function filterBarang(): void {
    tampilkanGaris();
    console.log("                 FILTER BARANG");
    tampilkanGaris();

    console.log("1. Berdasarkan kategori");
    console.log("2. Berdasarkan rentang harga");

    const pilihan = readlineSync.question("Pilih filter: ").trim();

    let hasil: Barang[] = [];

    if (pilihan === "1") {
        const kategori = inputTeks(
            "Masukkan kategori: "
        ).toLowerCase();

        hasil = daftarBarang.filter(
            (barang: Barang) =>
                barang.kategori.toLowerCase() === kategori
        );

    } else if (pilihan === "2") {
        const hargaMinimum = inputAngka(
            "Harga minimum: Rp",
            0,
            true
        );

        const hargaMaksimum = inputAngka(
            "Harga maksimum: Rp",
            hargaMinimum,
            true
        );

        hasil = daftarBarang.filter(
            (barang: Barang) =>
                barang.harga >= hargaMinimum &&
                barang.harga <= hargaMaksimum
        );

    } else {
        console.log("Pilihan filter tidak valid.");
        return;
    }

    if (hasil.length === 0) {
        console.log("Tidak ada barang yang sesuai dengan filter.");
    } else {
        console.log(`Ditemukan ${hasil.length} barang:`);

        hasil.forEach((barang: Barang) => {
            tampilkanDetailBarang(barang);
        });
    }
}

// ============================================================
// 8. LAPORAN RINGKAS INVENTARIS
// ============================================================

function tampilkanLaporan(): void {
    tampilkanGaris();
    console.log("              LAPORAN RINGKAS INVENTARIS");
    tampilkanGaris();

    let totalUnit = 0;
    let totalNilai = 0;
    let jumlahBarangHabis = 0;
    let jumlahBarangTersedia = 0;

    for (const barang of daftarBarang) {
        totalUnit += barang.stok;

        let nilaiBarang = barang.harga;
        nilaiBarang *= barang.stok;

        totalNilai += nilaiBarang;

        if (barang.stok === 0) {
            jumlahBarangHabis++;
        } else {
            jumlahBarangTersedia++;
        }
    }

    let rataRataHarga = 0;

    if (daftarBarang.length > 0) {
        rataRataHarga = totalNilai;
        rataRataHarga /= daftarBarang.length;
    }

    console.log(`Jumlah jenis barang       : ${daftarBarang.length}`);
    console.log(`Total seluruh unit stok   : ${totalUnit}`);
    console.log(`Barang tersedia           : ${jumlahBarangTersedia}`);
    console.log(`Barang habis              : ${jumlahBarangHabis}`);

    console.log(
        `Total nilai persediaan    : Rp${totalNilai.toLocaleString("id-ID")}`
    );

    console.log(
        `Rata-rata nilai per jenis : Rp${rataRataHarga.toLocaleString("id-ID")}`
    );

    tampilkanGaris();
}

// ============================================================
// 9. BARANG MASUK
// ============================================================

function barangMasuk(): void {
    tampilkanGaris();
    console.log("                  BARANG MASUK");
    tampilkanGaris();

    const id = inputTeks("Masukkan ID barang: ");
    const barang = cariBarangById(id);

    if (barang === undefined) {
        console.log("Barang tidak ditemukan.");
        return;
    }

    tampilkanDetailBarang(barang);

    const jumlahMasuk = inputAngka(
        "Masukkan jumlah barang yang masuk: ",
        1
    );

    // Menambahkan stok barang
    barang.stok += jumlahMasuk;

    console.log("\nBarang masuk berhasil dicatat!");
    console.log(`Jumlah barang masuk: ${jumlahMasuk}`);
    console.log(`Stok sekarang: ${barang.stok}`);
    console.log("Status barang: Tersedia");

    tampilkanGaris();
}

// ============================================================
// 10. BARANG KELUAR
// ============================================================

function barangKeluar(): void {
    tampilkanGaris();
    console.log("                  BARANG KELUAR");
    tampilkanGaris();

    const id = inputTeks("Masukkan ID barang: ");
    const barang = cariBarangById(id);

    if (barang === undefined) {
        console.log("Barang tidak ditemukan.");
        return;
    }

    tampilkanDetailBarang(barang);

    if (barang.stok === 0) {
        console.log("Stok barang habis. Barang tidak dapat dikeluarkan.");
        return;
    }

    const jumlahKeluar = inputAngka(
        "Masukkan jumlah barang keluar: ",
        1
    );

    // Validasi agar stok tidak minus
    if (jumlahKeluar > barang.stok) {
        console.log("Stok tidak mencukupi!");
        console.log(`Stok tersedia hanya ${barang.stok}.`);
        return;
    }

    // Mengurangi stok barang
    barang.stok -= jumlahKeluar;

    console.log("\nBarang keluar berhasil dicatat!");
    console.log(`Jumlah barang keluar: ${jumlahKeluar}`);
    console.log(`isa stok sekarang: ${barang.stok}`);

    if (barang.stok === 0) {
        console.log("Perhatian: Stok barang sekarang HABIS.");
    } else {
        console.log("Status barang: Tersedia");
    }

    tampilkanGaris();
}

// ============================================================
// 11. URUTKAN BARANG
// ============================================================

function urutkanBarang(): void {
    tampilkanGaris();
    console.log("                  URUTKAN BARANG");
    tampilkanGaris();

    console.log("1. Urutkan berdasarkan nama (A-Z)");
    console.log("2. Urutkan berdasarkan harga (Termurah)");
    console.log("3. Urutkan berdasarkan harga (Termahal)");
    console.log("4. Urutkan berdasarkan stok (Terbanyak)");
    console.log("5. Urutkan berdasarkan stok (Tersedikit)");

    const pilihan = readlineSync.question(
        "Pilih metode pengurutan: "
    ).trim();

    // Membuat salinan array agar urutan data asli tidak berubah
    let hasil = [...daftarBarang];

    switch (pilihan) {
        case "1":
            hasil.sort((a, b) =>
                a.nama.localeCompare(b.nama)
            );
            break;

        case "2":
            hasil.sort((a, b) => a.harga - b.harga);
            break;

        case "3":
            hasil.sort((a, b) => b.harga - a.harga);
            break;

        case "4":
            hasil.sort((a, b) => b.stok - a.stok);
            break;

        case "5":
            hasil.sort((a, b) => a.stok - b.stok);
            break;

        default:
            console.log("Pilihan pengurutan tidak valid.");
            return;
    }
    
    console.log("\nHASIL PENGURUTAN BARANG");
    tampilkanGaris();

    console.log(
        "ID".padEnd(9) +
        "NAMA BARANG".padEnd(22) +
        "KATEGORI".padEnd(14) +
        "HARGA".padEnd(14) +
        "STOK".padEnd(8) +
        "STATUS"
    );

    tampilkanGaris();

    for (const barang of hasil) {
        const status = barang.stok > 0 ? "Tersedia" : "Habis";

        console.log(
            barang.id.padEnd(9) +
            barang.nama.substring(0, 20).padEnd(22) +
            barang.kategori.substring(0, 12).padEnd(14) +
            `Rp${barang.harga.toLocaleString("id-ID")}`.padEnd(14) +
            String(barang.stok).padEnd(8) +
            status
        );
    }

    tampilkanGaris();
    console.log(`Total barang ditampilkan: ${hasil.length}`);
}

// ============================================================
// MENU UTAMA
// ============================================================

function tampilkanMenu(): void {
    tampilkanGaris();
    console.log("          SISTEM MANAJEMEN INVENTARIS TOKO");
    tampilkanGaris();

    console.log("1. Tambah Barang (Create)");
    console.log("2. Lihat Semua Barang (Read)");
    console.log("3. Detail Barang Berdasarkan ID");
    console.log("4. Ubah Barang (Update)");
    console.log("5. Hapus Barang (Delete)");
    console.log("6. Cari Barang (Search)");
    console.log("7. Filter Barang");
    console.log("8. Laporan Ringkas Inventaris");
    console.log("9. Barang Masuk");
    console.log("10. Barang Keluar");
    console.log("11. Urutkan Barang");
    console.log("12. Keluar");

    tampilkanGaris();
}

// ============================================================
// FUNGSI UTAMA PROGRAM
// ============================================================

function main(): void {
    let pilihan = "";

    console.log("\nSELAMAT DATANG DI APLIKASI INVENTARIS TOKO");

    console.log(
        `Data awal berhasil dimuat: ${hitungJumlahJenisBarang()} jenis barang.
    `);

    // While mengulang menu sampai pengguna memilih keluar
    while (pilihan !== "12") {
        tampilkanMenu();

        pilihan = readlineSync.question(
            "Masukkan pilihan menu (1-12): "
        ).trim();

        // Switch menjalankan fitur berdasarkan pilihan
        switch (pilihan) {
            case "1":
                tambahBarang();
                break;

            case "2":
                tampilkanSemuaBarang();
                break;

            case "3":
                lihatDetailBarang();
                break;

            case "4":
                ubahBarang();
                break;

            case "5":
                hapusBarang();
                break;

            case "6":
                cariBarang();
                break;

            case "7":
                filterBarang();
                break;

            case "8":
                tampilkanLaporan();
                break;

            case "9":
                barangMasuk();
                break;

            case "10":
                barangKeluar();
                break;

            case "11":
                urutkanBarang();
                break;

            case "12":
                console.log(
                    "Terima kasih telah menggunakan aplikasi inventaris toko."
                );
                break;

            default:
                console.log(
                    "Pilihan tidak valid. Masukkan angka 1 sampai 12."
                );
                break;
        }

        // Operator perbandingan dan logika
        if (pilihan !== "12" && pilihan !== "") {
            readlineSync.question(
                "\nTekan ENTER untuk kembali ke menu utama..."
            );
        }
    }
}

// ============================================================
// MENJALANKAN PROGRAM
// ============================================================

main();
