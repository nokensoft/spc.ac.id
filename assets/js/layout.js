/*
 * Layout bersama: header + footer disisipkan ke setiap halaman.
 * Setiap halaman menetapkan:
 *   <body data-root="../" data-page="profil">
 *   data-root  : path relatif menuju root situs ("" untuk beranda, "../" untuk subfolder)
 *   data-page  : kunci menu aktif (beranda | profil | tim | galeri | kontak)
 * Script ini dimuat sinkron di akhir <body>, sebelum Alpine (defer) berjalan.
 */
(function () {
  var body = document.body;
  var root = body.dataset.root || "";
  var page = body.dataset.page || "beranda";

  var SITE = {
    nama: "Sekolah Papua Cerdas",
    singkat: "SPC",
    wa: "6285398186443",
    waLabel: "+62 853-9818-6443",
    email: "smplogotpaga@gmail.com",
    alamat: "Jln. Wamena–Lani, Desa Logotpaga, Distrik Asologaima, Kabupaten Jayawijaya, Papua Pegunungan",
    npsn: "70049037",
  };
  window.SITE = SITE;

  var MENU = [
    { key: "beranda", label: "Beranda", href: root || "./" },
    { key: "profil", label: "Profil", href: root + "profil/" },
    { key: "tim", label: "Tim", href: root + "tim/" },
    { key: "galeri", label: "Galeri", href: root + "galeri/" },
    { key: "kontak", label: "Kontak", href: root + "kontak/" },
  ];

  function link(m, mobile) {
    var active = m.key === page;
    if (mobile) {
      return '<a href="' + m.href + '" @click="open = false" ' +
        'class="group flex items-center justify-between border-b border-white/10 py-4 text-4xl font-extrabold tracking-tight transition sm:text-5xl ' +
        (active ? "text-brand-yellow" : "text-white hover:text-brand-yellow") + '"' +
        (active ? ' aria-current="page"' : "") + ">" + m.label +
        '<i class="fa-solid fa-arrow-right text-xl transition ' +
        (active ? "text-brand-yellow" : "text-white/30 group-hover:translate-x-1 group-hover:text-brand-yellow") + '"></i></a>';
    }
    return '<a href="' + m.href + '" class="nav-link text-lg font-semibold tracking-wide transition ' +
      (active ? "is-active text-brand-yellow" : "text-white/80 hover:text-white") + '"' +
      (active ? ' aria-current="page"' : "") + ">" + m.label + "</a>";
  }

  function brand(size) {
    return '<a href="' + (root || "./") + '" class="flex min-w-0 items-center gap-3">' +
      '<img src="' + root + 'assets/img/logo.jpg" alt="Logo ' + SITE.nama + '" class="' + size + ' shrink-0 rounded-full bg-white object-cover">' +
      '<span class="truncate text-base font-extrabold uppercase tracking-wider text-white sm:text-lg lg:text-2xl">' + SITE.nama + "</span></a>";
  }

  // Header dan menu mobile dibungkus satu x-data. Menu mobile SENGAJA diletakkan di luar <header>:
  // backdrop-filter pada header (efek kaca) membuat elemen `fixed` di dalamnya terkurung setinggi header.
  var header =
    '<div x-data="{ open: false, scrolled: window.scrollY > 40 }" ' +
    '@scroll.window="scrolled = window.scrollY > 40" ' +
    '@resize.window="if (window.innerWidth >= 1024) open = false" ' +
    '@keydown.escape.window="open = false" ' +
    'x-effect="document.documentElement.classList.toggle(\'overflow-hidden\', open)">' +
    '<header ' +
    // belum scroll: efek kaca transparan · sudah scroll: biru brand
    ':class="scrolled ? \'bg-brand-blue/95 backdrop-blur shadow-lg\' : \'bg-white/10 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_-1px_0_rgba(255,255,255,0.15)]\'" ' +
    'class="fixed inset-x-0 top-0 z-50 transition-colors duration-300">' +
    '<nav class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:py-4">' +
    brand("h-11 w-11 lg:h-14 lg:w-14") +
    '<div class="hidden items-center gap-10 lg:flex">' + MENU.map(function (m) { return link(m, false); }).join("") + "</div>" +
    '<button type="button" @click="open = true" :aria-expanded="open" aria-controls="menu-mobile" aria-label="Buka menu" ' +
    'class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-xl text-white transition hover:bg-white/20 lg:hidden">' +
    '<i class="fa-solid fa-bars"></i></button>' +
    "</nav></header>" +
    // Menu mobile layar penuh
    '<div id="menu-mobile" x-show="open" x-cloak role="dialog" aria-modal="true" aria-label="Menu navigasi" ' +
    'x-transition:enter="transition duration-300 ease-out" x-transition:enter-start="opacity-0 -translate-y-4" x-transition:enter-end="opacity-100 translate-y-0" ' +
    'x-transition:leave="transition duration-200 ease-in" x-transition:leave-start="opacity-100" x-transition:leave-end="opacity-0" ' +
    'class="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-brand-blue px-4 py-3 sm:px-6 lg:hidden">' +
    '<div class="flex items-center justify-between gap-4">' + brand("h-11 w-11") +
    '<button type="button" @click="open = false" x-ref="tutup" x-effect="open && $nextTick(() => $refs.tutup.focus())" aria-label="Tutup menu" ' +
    'class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-xl text-white transition hover:bg-white/20">' +
    '<i class="fa-solid fa-xmark"></i></button></div>' +
    '<nav class="mt-10 flex flex-col">' + MENU.map(function (m) { return link(m, true); }).join("") + "</nav>" +
    // Kontak cepat di bawah menu
    '<div class="mt-auto space-y-3 pb-4 pt-10 text-white/80">' +
    '<a href="https://wa.me/' + SITE.wa + '" target="_blank" rel="noopener" class="flex items-center gap-3 hover:text-brand-yellow">' +
    '<i class="fa-brands fa-whatsapp w-5 text-xl"></i>' + SITE.waLabel + "</a>" +
    '<a href="mailto:' + SITE.email + '" class="flex items-center gap-3 break-all hover:text-brand-yellow">' +
    '<i class="fa-solid fa-envelope w-5 text-lg"></i>' + SITE.email + "</a>" +
    "</div></div></div>";

  var year = new Date().getFullYear();
  var YAYASAN = "https://niesworldfoundation.org/";
  var cta =
    '<section class="relative flex min-h-screen items-center overflow-hidden bg-yayasan-dark text-yayasan-cream">' +
    // aksen cincin emas & cahaya hijau, mengikuti bentuk logo
    '<div aria-hidden="true" class="pointer-events-none absolute left-1/2 top-1/2 h-[44rem] w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3rem] border-yayasan-gold/10"></div>' +
    '<div aria-hidden="true" class="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yayasan-green/20 blur-3xl"></div>' +
    '<div class="relative mx-auto flex w-full max-w-7xl flex-col items-center px-6 py-24 text-center">' +
    '<h2><img src="' + root + 'assets/img/logo-yayasan.png" alt="Nies World Foundation" ' +
    'class="mx-auto w-full max-w-3xl drop-shadow-[0_10px_30px_rgba(0,0,0,0.45)]" loading="lazy"></h2>' +
    '<p class="mx-auto mt-10 max-w-xl text-lg text-yayasan-cream/80">' +
    "Sekolah Papua Cerdas bernaung di bawah Nies World Foundation. Kenali yayasan, program, dan cara ikut mendukung pendidikan di Papua.</p>" +
    '<a href="' + YAYASAN + '" target="_blank" rel="noopener" ' +
    'class="group mt-10 inline-flex items-center gap-3 rounded-full bg-yayasan-gold px-8 py-4 text-lg font-semibold text-yayasan-dark transition hover:bg-yayasan-green hover:text-white">' +
    '<i class="fa-solid fa-globe"></i> Kunjungi Website Yayasan ' +
    '<i class="fa-solid fa-arrow-up-right-from-square text-sm transition group-hover:translate-x-1 group-hover:-translate-y-1"></i></a>' +
    "</div></section>";

  var footer = cta +
    '<footer class="bg-brand-ink text-white/70">' +
    // Rata tengah: ikon media sosial di atas, lalu 3 baris teks (nama · alamat · hak cipta)
    '<div class="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 py-12 text-center">' +
    '<div class="flex items-center gap-4 text-xl">' + [
      { href: "https://wa.me/" + SITE.wa, icon: "fa-brands fa-whatsapp", label: "WhatsApp", ext: true },
      { href: "mailto:" + SITE.email, icon: "fa-solid fa-envelope", label: "Email", ext: false },
      { href: "https://www.facebook.com/search/top?q=Sekolah%20Papua%20Cerdas", icon: "fa-brands fa-facebook-f", label: "Facebook", ext: true },
    ].map(function (s) {
      return '<a href="' + s.href + '"' + (s.ext ? ' target="_blank" rel="noopener"' : "") +
        ' aria-label="' + s.label + '" title="' + s.label + '" ' +
        'class="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:-translate-y-1 hover:bg-brand-yellow hover:text-brand-ink">' +
        '<i class="' + s.icon + '"></i></a>';
    }).join("") + "</div>" +
    '<div class="space-y-2">' +
    '<p class="text-lg font-extrabold uppercase tracking-wider text-white">' + SITE.nama + "</p>" +
    '<p class="mx-auto max-w-2xl text-sm">' + SITE.alamat + "</p>" +
    '<p class="text-sm text-white/50">&copy; ' + year + " " + SITE.nama + " &middot; NPSN " + SITE.npsn + "</p>" +
    "</div></div>" +
    // Baris paling bawah: kredit pengembang. Di HP diberi ruang bawah ekstra agar tidak tertutup tombol WhatsApp mengambang.
    '<div class="border-t border-white/10 pb-24 sm:pb-0">' +
    '<p class="mx-auto flex max-w-7xl items-center justify-center gap-2 px-6 py-5 text-xs text-white/50">Powered by ' +
    '<a href="https://nokensoft.com" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 font-semibold text-white/80 transition hover:text-[#0bb8f5]">' +
    '<img src="' + root + 'assets/img/nokensoft.png" alt="" width="18" height="20" class="h-5 w-auto">Nokensoft.com</a></p>' +
    "</div></footer>";

  var h = document.getElementById("site-header");
  var f = document.getElementById("site-footer");
  if (h) h.outerHTML = header;
  if (f) f.outerHTML = footer;

  // Tombol mengambang chat WhatsApp (kanan bawah, di bawah lapisan menu mobile z-50)
  // disertai balon teks yang bergantian mengajak berkolaborasi.
  var waText = encodeURIComponent("Halo " + SITE.nama + ", saya tertarik untuk berkolaborasi.");
  var waHref = "https://wa.me/" + SITE.wa + "?text=" + waText;
  var AJAKAN = [
    "Yuk, berkolaborasi bersama kami!",
    "Punya ide program? Chat kami",
    "Mari dukung pendidikan di Papua",
    "Jadi mitra Sekolah Papua Cerdas",
  ];

  var wa = document.createElement("div");
  wa.className = "fixed bottom-6 right-6 z-40 flex items-center gap-3";
  wa.innerHTML =
    // Balon teks (ikut membuka WhatsApp saat diklik)
    '<div class="wa-bubble relative">' +
    '<a href="' + waHref + '" target="_blank" rel="noopener" ' +
    'class="block max-w-[14rem] rounded-2xl rounded-br-sm bg-white py-3 pl-4 pr-8 text-sm font-semibold text-brand-ink shadow-xl shadow-black/15 ring-1 ring-black/5 transition hover:text-brand-blue sm:max-w-none sm:whitespace-nowrap">' +
    '<span class="wa-msg inline-block transition duration-300" aria-live="polite">' + AJAKAN[0] + "</span></a>" +
    '<button type="button" class="wa-close absolute right-2 top-1.5 text-xs text-slate-400 hover:text-slate-700" aria-label="Tutup ajakan"><i class="fa-solid fa-xmark"></i></button>' +
    "</div>" +
    // Tombol bulat WhatsApp
    '<a href="' + waHref + '" target="_blank" rel="noopener" aria-label="Chat via WhatsApp" title="Chat via WhatsApp" ' +
    'class="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-4xl text-white shadow-xl shadow-black/30 transition hover:scale-110 hover:bg-[#1ebe5a] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25d366]/50">' +
    '<span aria-hidden="true" class="absolute inset-0 rounded-full bg-[#25d366] opacity-60 animate-ping motion-reduce:hidden"></span>' +
    '<i class="fa-brands fa-whatsapp relative"></i></a>';
  body.appendChild(wa);

  var bubble = wa.querySelector(".wa-bubble");
  var msg = wa.querySelector(".wa-msg");
  var idx = 0;
  var rotate = setInterval(function () {
    // keluar: pudar + geser ke atas, lalu ganti teks dan masuk dari bawah
    msg.classList.add("opacity-0", "-translate-y-2");
    setTimeout(function () {
      idx = (idx + 1) % AJAKAN.length;
      msg.textContent = AJAKAN[idx];
      msg.classList.remove("-translate-y-2");
      msg.classList.add("translate-y-2");
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { msg.classList.remove("opacity-0", "translate-y-2"); });
      });
    }, 300);
  }, 3500);

  wa.querySelector(".wa-close").addEventListener("click", function () {
    clearInterval(rotate);
    bubble.remove();
  });

  // Progress bar scroll: border bawah navbar yang memanjang saat scroll turun & memendek saat naik
  var track = document.createElement("div");
  track.className = "scroll-track";
  track.setAttribute("aria-hidden", "true");
  var bar = document.createElement("div");
  bar.className = "scroll-progress";
  track.appendChild(bar);
  (document.querySelector("header") || document.body).appendChild(track);

  var ticking = false;
  function update() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    bar.style.transform = "scaleX(" + p + ")";
    ticking = false;
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  window.addEventListener("load", update);
  update();
})();
