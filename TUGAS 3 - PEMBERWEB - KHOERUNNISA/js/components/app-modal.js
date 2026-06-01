// Komponen App Modal untuk Tugas Praktik 3
Vue.component("app-modal", {
  template: "#app-modal",
  props: {
    title: {
      type: String,
      default: "Modal Title",
    },
    show: {
      type: Boolean,
      default: false,
    },
  },
  mounted() {
    document.body.appendChild(this.$el);
    document.addEventListener("keydown", this.handleEscape);
  },
  beforeDestroy() {
    document.removeEventListener("keydown", this.handleEscape);
    if (this.$el && this.$el.parentNode) {
      this.$el.parentNode.removeChild(this.$el);
    }
  },
  methods: {
    closeModal() {
      this.$emit("close");
    },
    handleEscape(event) {
      if (event.key === "Escape" && this.show) {
        this.closeModal();
      }
    },
  },
});
