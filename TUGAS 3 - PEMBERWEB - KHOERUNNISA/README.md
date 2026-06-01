## **Tugas Praktik 3 Pemrograman Berbasis Web – Catatan Pengerjaan**

### **Struktur Project**

```
tugas3/
├── index.html               # Root: mount #app, berisi navigasi tab dan area komponen
├── assets/
│   ├── css/
│   │   └── style.css        # Gaya global dengan variable CSS
│   └── img/                 # Ikon/gambar (opsional, untuk simbol status stok)
├── data/
│   └── dataBahanAjar.json   # Sumber data dummy (JSON) untuk bahan ajar, paket, dan DO
├── js/
│   ├── app.js               # Inisialisasi Vue root, mengelola state tab dan data global
│   ├── components/
│   │   ├── stock-table.js   # Komponen <stock-table> untuk tabel stok bahan ajar
│   │   ├── do-tracking.js   # Komponen <do-tracking> untuk tracking DO
│   │   ├── order-form.js    # Komponen <order-form> untuk form pemesanan bahan ajar
│   │   ├── status-badge.js  # Komponen <status-badge> untuk badge status stok
│   │   └── app-modal.js     # Komponen <app-modal> untuk modal konfirmasi/hapus
│   └── services/
│       └── api.js           # Service untuk fetch JSON
└── templates/
    ├── stock-table.html     # Template untuk <stock-table>
    ├── do-tracking.html     # Template untuk <do-tracking>
    ├── order-form.html      # Template untuk <order-form>
    ├── status-badge.html    # Template untuk <status-badge>
    └── app-modal.html       # Template untuk <app-modal>
```

---

### **Halaman Utama (index.html)**

Halaman root yang menggunakan Vue untuk mounting aplikasi di `#app`. Berisi navigasi tab sederhana untuk beralih antara halaman:

- **Stok Bahan Ajar** (tab: 'stok')
- **Tracking Delivery Order** (tab: 'tracking')
- **Pemesanan Bahan Ajar** (tab: 'order') – Ditambahkan untuk fitur pemesanan baru.

Setiap tab menampilkan komponen Vue yang sesuai. Data global dikelola di `app.js`, termasuk state tab dan data dari `api.js`.

---

### **Komponen Stock Table (<stock-table>)**

Komponen utama untuk halaman stok bahan ajar, menggunakan template `stock-table.html`. Menampilkan daftar stok dalam tabel interaktif dengan kolom: Kode/Nama MK, Kategori, UT-Daerah, Lokasi Rak, Harga (diformat Rp), Stok (diformat buah), Safety (diformat buah), Status, dan Catatan (tooltip on hover).

**Status Stok (menggunakan <status-badge>):**

- **Aman** (hijau, simbol aman) jika stok >= safety.
- **Menipis** (oranye, simbol warning) jika stok < safety.
- **Kosong** (merah, simbol bahaya) jika stok = 0.

**Filter & Sort:**

- Filter berdasarkan **UT-Daerah** (dari upbjjList), **Kategori** (dependent, muncul setelah UT-Daerah dipilih), dan kondisi stok (qty < safety atau qty = 0).
- Sort berdasarkan **Judul**, **Stok**, atau **Harga**.
- Tombol **Reset Filter** untuk clear semua filter.
- Menggunakan computed property untuk filter/sort tanpa recompute berulang.

**CRUD Operations:**

- **Tambah Data**: Form modal kecil (<app-modal>) dengan validasi sederhana; simpan on 'Enter'.
- **Edit Data**: Form modal dengan data pre-filled; update on 'Enter'.
- **Hapus Data**: Klik icon delete, muncul modal konfirmasi (<app-modal>).

**Fitur Tambahan:**

- Tooltip catatanHTML on hover status.
- Formatting harga dan qty menggunakan filter Vue.

---

### **Komponen DO Tracking (<do-tracking>)**

Komponen untuk halaman tracking DO, menggunakan template `do-tracking.html`. Menampilkan form pencarian berdasarkan Nomor DO atau NIM (submit on 'Enter', clear on 'Esc').

**Tambah DO Baru:**

- Form input: Nomor DO (otomatis generate, e.g., DO2025-001), NIM, Nama, Ekspedisi (dari upbjjList), Paket (select, menampilkan kode dan nama; detail isi muncul otomatis), Tanggal Kirim (manual atau local time, format: 25 Agustus 2025), Total Harga (dari paket, format Rp).
- Validasi sederhana; data langsung muncul di tabel bawah form.

**Update Status Progress:**

- Tambah status baru dengan waktu (local Date) dan keterangan (input pengguna).

**Fitur Utama:**

- Menggunakan v-for untuk list DO dan status.
- Watcher untuk update detail paket dan harga saat ekspedisi/paket berubah.

---

### **Komponen Order Form (<order-form>)**

Komponen baru untuk halaman pemesanan bahan ajar, menggunakan template `order-form.html`. Form untuk memesan bahan ajar berdasarkan stok yang tersedia.

**Fitur:**

- Pilih bahan ajar dari list (v-for dari data stok).
- Input jumlah pesanan dengan validasi (tidak boleh > stok).
- Hitung total harga otomatis (computed property).
- Submit pesanan; update stok secara virtual (kurangi qty).
- Validasi sederhana; event handler on 'Enter'.

---

### **Komponen Status Badge (<status-badge>)**

Komponen reusable untuk menampilkan badge status stok, menggunakan template `status-badge.html`. Menerima props status dan menampilkan simbol/teks dengan warna sesuai (hijau/oranye/merah).

---

### **Komponen App Modal (<app-modal>)**

Komponen reusable untuk modal konfirmasi/form, menggunakan template `app-modal.html`. Digunakan untuk konfirmasi hapus, form tambah/edit, dll. Menerima props untuk title, content, dan actions.

---

### **Desain (style.css)**

- Semua gaya di `style.css` dengan variable CSS untuk konsistensi.
- Warna:
  - Primary: #0066cc (biru)
  - Secondary: #ffcc00 (kuning)
  - Accent: #ff7b00 (oranye)
  - Success: #28a745 (hijau untuk aman)
  - Warning: #ffc107 (oranye untuk menipis)
  - Danger: #dc3545 (merah untuk kosong)
  - Text: #333333 (hitam abu)
  - Text Muted: #666666 (abu sedang)
  - Background: #f8f9fa (putih abu muda)
  - Border: #e0e0e0 (abu netral)
- Layout menggunakan Flexbox/Grid.
- Modal dengan overlay transparan.
- Efek hover/transisi pada tombol/tabel.
- Icon menggunakan Font Awesome.
- Alert menggunakan SweetAlert atau native modal.

---

### **Interaktivitas (Vue.js)**

- **Vue Components & Templates**: Semua fitur dibungkus dalam komponen dengan template terpisah, menggunakan kebab-case naming (e.g., <stock-table>).
- **Data Binding & Directives**: v-model untuk form, v-bind untuk atribut, mustaches/v-text untuk display, v-html untuk catatan.
- **Conditionals**: v-if/v-else/v-show untuk status, filter dependent, dll.
- **Array Handling**: v-for untuk list stok, DO, paket.
- **Computed Properties**: Untuk filter, sort, nomor DO otomatis, total harga.
- **Watchers**: Minimal 2, e.g., pantau perubahan filter UPBJJ untuk update kategori; pantau paket untuk update detail/harga.
- **Filters**: Untuk formatting harga (Rp) dan qty (buah).
- **Event Handlers**: Mouse click, keyboard 'Enter'/'Esc' untuk submit/clear.
- **Data Service**: `api.js` menggunakan fetch untuk load JSON; data diolah di komponen.
- Semua interaksi real-time tanpa reload, fokus pada UX yang nyaman dan kreatif (e.g., animasi transisi tab).

---

### **Perubahan Utama dari Tugas 2 ke Tugas 3**

- **Modularitas**: Tugas 2 linear per halaman; Tugas 3 komponen-based untuk reusability.
- **Data Handling**: Dari import JS ke fetch JSON via services.
- **Fitur Tambahan**: Order form, modal komponen, status badge, lebih banyak watchers, dan filters.
- **UX Enhancements**: Tooltip on hover, dependent filters, dan validasi lebih ketat.
- **Kode Reusability**: Komponen seperti <status-badge> bisa digunakan di multiple tempat.
