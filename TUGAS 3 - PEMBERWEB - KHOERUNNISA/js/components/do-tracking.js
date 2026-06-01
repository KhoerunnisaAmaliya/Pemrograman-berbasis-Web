// Komponen Tracking DO untuk Tugas Praktik 3
Vue.component("do-tracking", {
  template: "#do-tracking",
  data() {
    const today = new Date().toISOString().slice(0, 10);
    return {
      searchKeyword: "",
      searchBy: "nomor",
      activeDoId: null,
      statusInput: "",
      form: {
        nim: "",
        nama: "",
        upbjj: "",
        ekspedisi: "",
        paket: "",
        tanggalKirim: today,
        total: 0,
      },
    };
  },
  computed: {
    trackingList() {
      return this.$root.trackingData;
    },
    paketList() {
      return this.$root.paketData;
    },
    upbjjList() {
      return this.$root.upbjjList;
    },
    pengirimanList() {
      return this.$root.pengirimanList || [];
    },
    filteredDoList() {
      const keyword = this.searchKeyword.trim().toLowerCase();
      if (!keyword) return this.trackingList;
      return this.trackingList.filter((item) => {
        if (this.searchBy === "nim") {
          return item.nim.toLowerCase().includes(keyword);
        }
        return item.nomor.toLowerCase().includes(keyword);
      });
    },
    activeDo() {
      return this.trackingList.find((item) => item.nomor === this.activeDoId);
    },
    paketTerpilih() {
      return this.paketList.find((paket) => paket.kode === this.form.paket);
    },
    inTransitCount() {
      return this.trackingList.filter(
        (item) => item.status === "Dalam Perjalanan"
      ).length;
    },
    searchPlaceholder() {
      return this.searchBy === "nim"
        ? "Contoh: 123456789"
        : "Contoh: DO2025-0001";
    },
  },
  watch: {
    "form.paket"(value) {
      const paket = this.paketList.find((item) => item.kode === value);
      this.form.total = paket ? paket.harga : 0;
    },
    searchKeyword(value) {
      if (!value) {
        this.activeDoId = null;
      }
    },
  },
  methods: {
    formatDisplayDate(date) {
      return new Date(date).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });
    },
    statusToBadge(status) {
      if (status === "Selesai") return "aman";
      if (status === "Dalam Perjalanan") return "menipis";
      return "kosong";
    },
    selectDo(item) {
      this.activeDoId = item.nomor;
      this.statusInput = "";
    },
    applySearch() {
      if (!this.filteredDoList.length) {
        Swal.fire(
          "Tidak ditemukan",
          "Periksa kembali kata kunci pencarian.",
          "info"
        );
      } else if (this.filteredDoList.length === 1) {
        this.selectDo(this.filteredDoList[0]);
      }
    },
    resetSearch() {
      this.searchKeyword = "";
      this.activeDoId = null;
    },
    generateDoNumber() {
      const prefix = "DO2025-";
      const existingNumbers = this.trackingList
        .map((item) => parseInt(item.nomor.split("-")[1], 10))
        .filter((num) => !isNaN(num));
      const next = (Math.max(0, ...existingNumbers) + 1)
        .toString()
        .padStart(4, "0");
      return `${prefix}${next}`;
    },
    resetForm() {
      const today = new Date().toISOString().slice(0, 10);
      this.form = {
        nim: "",
        nama: "",
        upbjj: "",
        ekspedisi: "",
        paket: "",
        tanggalKirim: today,
        total: 0,
      };
    },
    handleSubmit() {
      if (!this.form.paket || !this.form.ekspedisi || !this.form.upbjj) {
        Swal.fire("Validasi", "Lengkapi seluruh isian form.", "warning");
        return;
      }

      const newDo = {
        nomor: this.generateDoNumber(),
        nim: this.form.nim,
        nama: this.form.nama,
        upbjj: this.form.upbjj,
        ekspedisi: this.form.ekspedisi,
        paket: this.form.paket,
        tanggalKirim: this.form.tanggalKirim,
        total: this.form.total,
        status: "Dalam Perjalanan",
        perjalanan: [
          {
            waktu: new Date().toLocaleString("id-ID"),
            keterangan: "Pesanan dibuat via aplikasi.",
          },
        ],
      };

      this.$root.trackingData.unshift(newDo);
      this.activeDoId = newDo.nomor;
      this.resetForm();
      Swal.fire("Berhasil", "DO baru berhasil ditambahkan.", "success");
    },
    addStatus() {
      if (!this.activeDo || !this.statusInput.trim()) return;
      this.activeDo.perjalanan.push({
        waktu: new Date().toLocaleString("id-ID"),
        keterangan: this.statusInput,
      });
      if (this.statusInput.toLowerCase().includes("diterima")) {
        this.activeDo.status = "Selesai";
      }
      this.statusInput = "";
      Swal.fire("Tersimpan", "Status perjalanan diperbarui.", "success");
    },
  },
  async mounted() {
    if (!this.trackingList.length) {
      await this.$root.loadInitialData();
    }
    if (!this.$root.pengirimanList) {
      this.$set(this.$root, "pengirimanList", await api.getPengirimanList());
    }
  },
});
