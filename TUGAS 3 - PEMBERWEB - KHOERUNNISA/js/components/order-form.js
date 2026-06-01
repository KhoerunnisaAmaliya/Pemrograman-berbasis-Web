// Komponen Order Form untuk Tugas Praktik 3
Vue.component("order-form", {
  template: "#order-form",
  data() {
    return {
      selectedKode: "",
      orderQty: 1,
      catatan: "",
      recentOrders: [],
    };
  },
  computed: {
    stokList() {
      return this.$root.stokData;
    },
    selectedItem() {
      return this.stokList.find((item) => item.kode === this.selectedKode);
    },
    maxQty() {
      return this.selectedItem ? Math.max(this.selectedItem.qty, 0) : 1;
    },
    totalHarga() {
      if (!this.selectedItem) return 0;
      return this.orderQty * this.selectedItem.harga;
    },
    canSubmit() {
      return (
        this.selectedItem &&
        this.maxQty > 0 &&
        this.orderQty > 0 &&
        this.orderQty <= this.maxQty
      );
    },
    totalQtyDipesan() {
      return this.recentOrders.reduce((sum, order) => sum + order.qty, 0);
    },
  },
  watch: {
    selectedKode() {
      this.orderQty = 1;
    },
    orderQty(value) {
      if (!this.selectedItem) return;
      if (this.maxQty === 0) {
        this.orderQty = 0;
        return;
      }
      if (value < 1) this.orderQty = 1;
      if (value > this.maxQty) this.orderQty = this.maxQty;
    },
  },
  methods: {
    resetForm() {
      this.selectedKode = "";
      this.orderQty = 1;
      this.catatan = "";
    },
    submitOrder() {
      if (!this.canSubmit) {
        Swal.fire("Validasi", "Pastikan stok masih tersedia.", "warning");
        return;
      }

      const stokIndex = this.stokList.findIndex(
        (item) => item.kode === this.selectedKode
      );
      if (stokIndex === -1) return;

      const order = {
        id: Date.now(),
        nomor: `ORD-${Date.now()}`,
        kode: this.selectedItem.kode,
        judul: this.selectedItem.judul,
        qty: this.orderQty,
        total: this.totalHarga,
        catatan: this.catatan,
        waktu: new Date().toLocaleString("id-ID"),
      };

      this.$root.stokData[stokIndex].qty -= this.orderQty;
      this.recentOrders.unshift(order);
      this.recentOrders = this.recentOrders.slice(0, 5);

      Swal.fire("Berhasil", "Pesanan berhasil diproses.", "success");
      this.resetForm();
    },
  },
  async mounted() {
    if (!this.stokList.length) {
      await this.$root.loadInitialData();
    }
  },
});
