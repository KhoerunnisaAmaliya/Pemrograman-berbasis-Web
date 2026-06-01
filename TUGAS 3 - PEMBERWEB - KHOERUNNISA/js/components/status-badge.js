// Komponen Status Badge untuk Tugas Praktik 3
Vue.component("status-badge", {
  template: "#status-badge",
  props: {
    status: {
      type: String,
      required: true,
    },
  },
  computed: {
    badgeClass() {
      switch (this.status) {
        case "aman":
          return "status-badge status-aman";
        case "menipis":
          return "status-badge status-menipis";
        case "kosong":
          return "status-badge status-kosong";
        default:
          return "status-badge";
      }
    },
    iconClass() {
      switch (this.status) {
        case "aman":
          return "fas fa-check-circle";
        case "menipis":
          return "fas fa-exclamation-triangle";
        case "kosong":
          return "fas fa-times-circle";
        default:
          return "fas fa-question-circle";
      }
    },
    statusText() {
      switch (this.status) {
        case "aman":
          return "Aman";
        case "menipis":
          return "Menipis";
        case "kosong":
          return "Kosong";
        default:
          return "Unknown";
      }
    },
  },
});
