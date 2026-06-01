// Komponen Stock Table untuk Tugas Praktik 3
Vue.component("stock-table", {
  template: "#stock-table",
  data() {
    return {
      searchKeyword: "",
      filterUpbjj: "",
      filterKategori: "",
      filterKondisi: "",
      sortBy: "judul",
      showModal: false,
      modalTitle: "",
      isEditing: false,
      formData: {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
        catatanHTML: "",
      },
    };
  },
  computed: {
    upbjjList() {
      return this.$root.upbjjList;
    },
    kategoriList() {
      return this.$root.kategoriList;
    },
    stokData() {
      return this.$root.stokData;
    },
    kategoriTerfilter() {
      if (!this.filterUpbjj) return this.kategoriList;
      const kategoriSet = this.stokData
        .filter((item) => item.upbjj === this.filterUpbjj)
        .map((item) => item.kategori);
      return [...new Set(kategoriSet)];
    },
    filteredAndSortedData() {
      const keyword = this.searchKeyword.toLowerCase();
      let data = this.stokData.filter((item) => {
        const matchKeyword =
          keyword.length < 3 ||
          item.judul.toLowerCase().includes(keyword) ||
          item.kode.toLowerCase().includes(keyword);
        return (
          matchKeyword &&
          (!this.filterUpbjj || item.upbjj === this.filterUpbjj) &&
          (!this.filterKategori || item.kategori === this.filterKategori) &&
          (!this.filterKondisi ||
            (this.filterKondisi === "low" &&
              (item.qty < item.safety || item.qty === 0)))
        );
      });
      data.sort((a, b) => {
        if (this.sortBy === "judul") return a.judul.localeCompare(b.judul);
        if (this.sortBy === "qty") return b.qty - a.qty;
        if (this.sortBy === "harga") return b.harga - a.harga;
        return 0;
      });
      return data;
    },
    kritikalCount() {
      return this.stokData.filter((item) => item.qty <= item.safety).length;
    },
    statusRingkasan() {
      return this.stokData.reduce(
        (acc, item) => {
          const status = this.getStatus(item);
          acc[status] = (acc[status] || 0) + 1;
          return acc;
        },
        { aman: 0, menipis: 0, kosong: 0 }
      );
    },
  },
  watch: {
    filterUpbjj() {
      this.filterKategori = "";
    },
    "formData.qty"(value) {
      if (value < 0) this.formData.qty = 0;
    },
    "formData.safety"(value) {
      if (value < 0) this.formData.safety = 0;
    },
  },
  methods: {
    getStatus(item) {
      if (item.qty >= item.safety) return "aman";
      if (item.qty > 0) return "menipis";
      return "kosong";
    },
    onFilterUpbjjChange() {
      if (!this.filterUpbjj) {
        this.filterKategori = "";
      } else if (
        this.filterKategori &&
        !this.kategoriTerfilter.includes(this.filterKategori)
      ) {
        this.filterKategori = "";
      }
    },
    resetFilters() {
      this.filterUpbjj = "";
      this.filterKategori = "";
      this.filterKondisi = "";
      this.searchKeyword = "";
    },
    openAddModal() {
      this.modalTitle = "Tambah Data Bahan Ajar";
      this.isEditing = false;
      this.formData = {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
        catatanHTML: "",
      };
      this.showModal = true;
    },
    openEditModal(item) {
      this.modalTitle = "Edit Data Bahan Ajar";
      this.isEditing = true;
      this.formData = { ...item };
      this.showModal = true;
    },
    async saveData() {
      if (this.isEditing) {
        // Update existing
        const index = this.$root.stokData.findIndex(
          (i) => i.kode === this.formData.kode
        );
        if (index !== -1) this.$root.stokData.splice(index, 1, this.formData);
      } else {
        // Add new
        this.$root.stokData.push(this.formData);
      }
      await api.saveStok(this.formData);
      this.closeModal();
      Swal.fire("Berhasil", "Data disimpan!", "success");
    },
    confirmDelete(item) {
      Swal.fire({
        title: "Konfirmasi Hapus",
        text: "Apakah Anda yakin ingin menghapus data ini?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Hapus",
      }).then(async (result) => {
        if (result.isConfirmed) {
          const index = this.$root.stokData.findIndex(
            (i) => i.kode === item.kode
          );
          if (index !== -1) this.$root.stokData.splice(index, 1);
          await api.saveStok(item); // Simulasi
          Swal.fire("Dihapus!", "Data telah dihapus.", "success");
        }
      });
    },
    closeModal() {
      this.showModal = false;
    },
  },
  async mounted() {
    // Jika data belum load, fetch ulang
    if (!this.stokData.length) await this.$root.loadInitialData();
  },
});
