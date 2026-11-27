// Konfigurasi Tailwind Play CDN — dimuat setelah script cdn.tailwindcss.com
tailwind.config = {
  // Kelas yang hanya ditambahkan lewat JS (animasi teks ajakan WhatsApp di layout.js)
  safelist: ["opacity-0", "-translate-y-2", "translate-y-2", "overflow-hidden"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#1d3fae",   // biru logo
          deep: "#122a7a",
          yellow: "#f5c518", // kuning logo
          ink: "#0b1533",
        },
        // Warna logo Nies World Foundation (dipakai di CTA yayasan)
        yayasan: {
          green: "#3fa83a",  // hijau peta
          dark: "#0f2e17",   // hijau gelap latar
          gold: "#d9a52b",   // emas cincin & bintang
          cream: "#efe6d2",  // krem teks logo
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
    },
  },
};
