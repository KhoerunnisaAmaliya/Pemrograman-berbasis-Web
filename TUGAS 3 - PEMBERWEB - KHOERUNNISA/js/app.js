// Global filters untuk formatting
Vue.filter("rupiah", (value) => {
  if (isNaN(value)) return "Rp 0";
  return `Rp ${Number(value).toLocaleString("id-ID")}`;
});

Vue.filter("qty", (value) => {
  if (isNaN(value)) return "0 buah";
  return `${value} buah`;
});

// Inisialisasi Vue root untuk Tugas Praktik 3
new Vue({
  el: "#app",
  data: {
    currentTab: "stok", // Default tab aktif (stok bahan ajar)
    stokData: [], // Data stok bahan ajar
    upbjjList: [], // List UT-Daerah
    kategoriList: [], // List kategori
    paketData: [], // Data paket bahan ajar
    trackingData: [], // Data tracking DO
    pengirimanList: [], // Data ekspedisi
  },
  async created() {
    // Load data awal saat aplikasi mount
    await this.loadInitialData();
  },
  methods: {
    async loadInitialData() {
      try {
        // Fetch data dari api.js
        this.stokData = await api.getStok();
        this.upbjjList = await api.getUpbjjList();
        this.kategoriList = await api.getKategoriList();
        this.paketData = await api.getPaket();
        this.trackingData = await api.getTracking();
        this.pengirimanList = await api.getPengirimanList();
        console.log("Data loaded successfully");
      } catch (error) {
        console.error("Error loading initial data:", error);
        // Fallback: alert atau handle error
        Swal.fire("Error", "Gagal memuat data awal. Periksa koneksi.", "error");
      }
    },
  },
});
