var dataPengguna = [
  {
    id: 1,
    nama: "Januar Syahputra",
    email: "janu@ut.ac.id",
    password: "janu123",
    role: "UPBJJ-UT",
    lokasi: "UPBJJ Semarang",
  },
  {
    id: 2,
    nama: "Putri rahmawati",
    email: "putri@ut.ac.id",
    password: "putri123",
    role: "UPBJJ-UT",
    lokasi: "UPBJJ Purwokerto",
  },
  {
    id: 3,
    nama: "Anggun dyahasmara",
    email: "anggun@ut.ac.id",
    password: "anggun123",
    role: "Puslaba",
    lokasi: "Pusat",
  },
  {
    id: 4,
    nama: "Migu maulana",
    email: "migu@ut.ac.id",
    password: "migu123",
    role: "Fakultas",
    lokasi: "FST",
  },
  {
    id: 5,
    nama: "Admin SITTA",
    email: "admin@ut.ac.id",
    password: "admin123",
    role: "Administrator",
    lokasi: "Pusat",
  },
];

var dataBahanAjar = [
  {
    kodeLokasi: "0PWT04",
    kodeBarang: "ASIP4301",
    namaBarang: "Pengantar Ilmu Komunikasi",
    jenisBarang: "BMP",
    edisi: "4",
    stok: 609,
    cover: "img/pengantar_komunikasi.jpg",
  },
  {
    kodeLokasi: "0SMG03",
    kodeBarang: "EKMA4216",
    namaBarang: "Manajemen Keuangan",
    jenisBarang: "BMP",
    edisi: "3",
    stok: 256,
    cover: "img/manajemen_keuangan.jpg",
  },
  {
    kodeLokasi: "0BTG01",
    kodeBarang: "EKMA4310",
    namaBarang: "Kepemimpinan",
    jenisBarang: "BMP",
    edisi: "1",
    stok: 167,
    cover: "img/kepemimpinan.jpg",
  },
  {
    kodeLokasi: "0JKT04",
    kodeBarang: "BIOL4211",
    namaBarang: "Mikrobiologi Dasar",
    jenisBarang: "BMP",
    edisi: "4",
    stok: 165,
    cover: "img/mikrobiologi.jpg",
  },
  {
    kodeLokasi: "0BDG02",
    kodeBarang: "PAUD4401",
    namaBarang: "Perkembangan Anak Usia Dini",
    jenisBarang: "BMP",
    edisi: "2",
    stok: 394,
    cover: "img/paud_perkembangan.jpg",
  },
];

var dataTracking = {
  2023001234: {
    nomorDO: "2023001234",
    nama: "Januar Syahputra",
    status: "Dalam Perjalanan",
    ekspedisi: "JNT",
    tanggalKirim: "2026-05-25",
    paket: "0BTG01",
    total: "Rp 180.000",
    perjalanan: [
      {
        waktu: "2026-05-25 10:12:20",
        keterangan:
          "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka",
      },
      {
        waktu: "2026-05-25 14:07:56",
        keterangan: "Tiba di Hub: TANGERANG SELATAN",
      },
      {
        waktu: "2026-05-25 10:12:20",
        keterangan: "Diteruskan ke Kantor Jakarta Selatan",
      },
    ],
  },
  2023005678: {
    nomorDO: "2023001234",
    nama: "Putri Rahmawati",
    status: "Dikirim",
    ekspedisi: "Pos Indonesia",
    tanggalKirim: "2026-05-25",
    paket: "0BDG02",
    total: "Rp 220.000",
    perjalanan: [
      {
        waktu: "2026-05-25 10:12:20",
        keterangan:
          "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka",
      },
      {
        waktu: "2026-05-25 14:07:56",
        keterangan: "Tiba di Hub: TANGERANG SELATAN",
      },
      {
        waktu: "2026-05-25 16:30:10",
        keterangan: "Diteruskan ke Kantor Kota Bandung",
      },
      {
        waktu: "2026-05-26 12:15:33",
        keterangan: "Tiba di Hub: Kota BANDUNG",
      },
      {
        waktu: "2026-05-26 15:06:12",
        keterangan: "Proses antar ke Cimahi",
      },
      {
        waktu: "2026-05-26 19:00:00",
        keterangan: "Selesai Antar. Penerima: Putri Rahmawati",
      },
    ],
  },
};
