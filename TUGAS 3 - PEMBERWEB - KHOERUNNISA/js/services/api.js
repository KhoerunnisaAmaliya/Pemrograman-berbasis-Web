// Service API untuk fetch data JSON di Tugas Praktik 3
const api = {
  // Fetch semua data stok bahan ajar dari JSON
  async getStok() {
    try {
      const response = await fetch("data/dataBahanAjar.json");
      if (!response.ok) throw new Error("Failed to fetch stok data");
      const data = await response.json();
      return data.stok || []; // Array stok bahan ajar
    } catch (error) {
      console.error("Error fetching stok:", error);
      return [];
    }
  },

  // Fetch list UPBJJ (UT-Daerah)
  async getUpbjjList() {
    try {
      const response = await fetch("data/dataBahanAjar.json");
      if (!response.ok) throw new Error("Failed to fetch upbjj list");
      const data = await response.json();
      return data.upbjjList || []; // Array string
    } catch (error) {
      console.error("Error fetching upbjj list:", error);
      return [];
    }
  },

  // Fetch list kategori
  async getKategoriList() {
    try {
      const response = await fetch("data/dataBahanAjar.json");
      if (!response.ok) throw new Error("Failed to fetch kategori list");
      const data = await response.json();
      return data.kategoriList || []; // Array string
    } catch (error) {
      console.error("Error fetching kategori list:", error);
      return [];
    }
  },

  // Fetch list pengiriman
  async getPengirimanList() {
    try {
      const response = await fetch("data/dataBahanAjar.json");
      if (!response.ok) throw new Error("Failed to fetch pengiriman list");
      const data = await response.json();
      return data.pengirimanList || []; // Array objek
    } catch (error) {
      console.error("Error fetching pengiriman list:", error);
      return [];
    }
  },

  // Fetch paket bahan ajar
  async getPaket() {
    try {
      const response = await fetch("data/dataBahanAjar.json");
      if (!response.ok) throw new Error("Failed to fetch paket data");
      const data = await response.json();
      return data.paket || []; // Array objek paket
    } catch (error) {
      console.error("Error fetching paket:", error);
      return [];
    }
  },

  // Fetch data tracking DO
  async getTracking() {
    try {
      const response = await fetch("data/dataBahanAjar.json");
      if (!response.ok) throw new Error("Failed to fetch tracking data");
      const data = await response.json();
      return data.tracking || []; // Array objek DO
    } catch (error) {
      console.error("Error fetching tracking:", error);
      return [];
    }
  },

  // Simpan/update data stok (simulasi, virtual update)
  async saveStok(updatedData) {
    console.log("Simulating save stok:", updatedData);
    return true; // Return success
  },

  // Simpan DO baru
  async saveTracking(newDO) {
    console.log("Simulating save tracking:", newDO);
    return true;
  },
};

// Export untuk digunakan di komponen
window.api = api; // Global access
