/* ===================================================================
   SARA PROJECT — INTERAKTIVITAS, ANIMASI, FILTER, LIGHTBOX, WA & FREE AI AGENT
=================================================================== */
(function () {
  "use strict";

  const WA_NUMBER = "6281385018993";

  /* TEMPELKAN API KEY GRATIS DARI GOOGLE AI STUDIO DI BAWAH INI: */
 const GEMINI_API_KEY = (window.SARA_CONFIG && window.SARA_CONFIG.GEMINI_API_KEY) || "";

  /* 1. Tahun Dinamis Footer & Min Date Form Reservasi */
  const currentYearEl = document.getElementById("currentYear");
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  const eventDateInput = document.getElementById("eventDate");
  if (eventDateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    eventDateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  /* 2. Navbar Glass Effect saat Scroll & Mobile Drawer */
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (navbar) {
    window.addEventListener(
      "scroll",
      () => {
        navbar.classList.toggle("scrolled", window.scrollY > 36);
      },
      { passive: true }
    );
  }

  const closeDrawer = () => {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.remove("open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.querySelectorAll(".drawer-link").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });
  }

  /* 3. Scroll-Reveal dengan IntersectionObserver */
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* 4. Micro-Interaction Click Ripple */
  document.addEventListener("click", (e) => {
    const target = e.target.closest(".ripple-target");
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 0.65;
    const ripple = document.createElement("span");
    ripple.className = "ripple-effect";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

    target.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove());
  });

  /* 5. Filter Kategori Portofolio */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

  const getVisibleItems = () =>
    galleryItems.filter((item) => !item.classList.contains("hidden-item"));

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      galleryItems.forEach((item) => {
        const categories = (item.dataset.categories || "").split(" ");
        const matches = filter === "semua" || categories.includes(filter);
        item.classList.toggle("hidden-item", !matches);
        if (matches) {
          item.classList.add("is-visible");
        }
      });
    });
  });

  /* 6. Lightbox Modal Layar Penuh */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxCategory = document.getElementById("lightboxCategory");
  const lightboxVideoBanner = document.getElementById("lightboxVideoBanner");
  const lightboxWaBtn = document.getElementById("lightboxWaBtn");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let currentVisibleIndex = 0;

  const renderLightbox = (index) => {
    const visible = getVisibleItems();
    if (!visible.length || !lightbox) return;

    currentVisibleIndex = (index + visible.length) % visible.length;
    const item = visible[currentVisibleIndex];

    lightboxImg.src = item.dataset.full || item.querySelector("img").src;
    lightboxImg.alt = item.dataset.title || "Karya Sara Project";
    lightboxTitle.textContent = item.dataset.title || "";
    lightboxDesc.textContent = item.dataset.desc || "";
    lightboxCategory.textContent = item.dataset.categoryLabel || "";
    lightboxVideoBanner.style.display =
      item.dataset.type === "video" ? "inline-flex" : "none";

    const waMsg = `Halo Sara Project, saya tertarik dengan konsep karya "${item.dataset.title}". Boleh info detail paket & ketersediaan jadwal?`;
    lightboxWaBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMsg)}`;
  };

  const openLightbox = (item) => {
    if (!lightbox) return;
    const visible = getVisibleItems();
    const idx = visible.indexOf(item);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () =>
      renderLightbox(currentVisibleIndex - 1)
    );
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", () =>
      renderLightbox(currentVisibleIndex + 1)
    );
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (lightbox && lightbox.classList.contains("open")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") renderLightbox(currentVisibleIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(currentVisibleIndex + 1);
    }
    if (e.key === "Escape" && aiWindow && aiWindow.classList.contains("open")) {
      toggleAiWindow(false);
    }
  });

  /* 7. Sistem Reservasi Jadwal ke WhatsApp */
  const reservationForm = document.getElementById("reservationForm");

  if (reservationForm) {
    reservationForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("clientName").value.trim();
      const pkg = document.getElementById("packageChoice").value;
      const rawDate = document.getElementById("eventDate").value;
      const location = document.getElementById("eventLocation").value.trim();
      const notes = document.getElementById("eventNotes").value.trim();

      if (!name || !pkg || !rawDate || !location) {
        reservationForm.reportValidity();
        return;
      }

      const [year, month, day] = rawDate.split("-").map(Number);
      const formattedDate = new Intl.DateTimeFormat("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(new Date(year, month - 1, day));

      const messageLines = [
        "Halo *Sara Project*, saya ingin cek ketersediaan jadwal & melakukan reservasi:",
        "",
        `• *Nama Klien:* ${name}`,
        `• *Paket / Layanan:* ${pkg}`,
        `• *Tanggal Acara:* ${formattedDate}`,
        `• *Lokasi Acara:* ${location}`,
        `• *Catatan:* ${notes || "-"}`,
        "",
        "Mohon informasi ketersediaan tanggal tersebut. Terima kasih!"
      ];

      const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
        messageLines.join("\n")
      )}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  /* ===================================================================
     8. SARA AI AGENT — JAWAB PERTANYAAN RANDOM TETAP SATU ARAH KE SARA PROJECT
  =================================================================== */
  const aiLauncher = document.getElementById("aiLauncher");
  const aiWindow = document.getElementById("aiWindow");
  const aiCloseBtn = document.getElementById("aiCloseBtn");
  const aiResetBtn = document.getElementById("aiResetBtn");
  const aiMessages = document.getElementById("aiMessages");
  const aiForm = document.getElementById("aiForm");
  const aiInput = document.getElementById("aiInput");
  const aiQuickChips = document.getElementById("aiQuickChips");
  const heroOpenAiBtn = document.getElementById("heroOpenAiBtn");
  const aiEngineLabel = document.getElementById("aiEngineLabel");

  const SARA_SYSTEM_PROMPT = `Kamu adalah Sara AI, asisten virtual dan konsultan kreatif resmi untuk studio "Sara Project" (Jasa Fotografi & Videografi Sinematik).

ATURAN KOMUNIKASI (WAJIB DIPATUHI):
1. FLEKSIBEL PADA PERTANYAAN RANDOM: Jika pengunjung bertanya hal random, santai, bercanda, atau di luar topik (misalnya soal cuaca, tips pose biar tidak kaku, rekomendasi outfit, istilah kamera, atau sekadar menyapa/minta penawaran), jawablah dengan ramah, cerdas, dan singkat (1-2 kalimat).
2. TETAP SATU ARAH (ONE-WAY FUNNEL): Setelah menjawab pertanyaan random tersebut, SELALU arahkan pembicaraan secara halus dan satu arah kembali ke layanan, pilihan paket, atau reservasi jadwal Sara Project. Jangan membuka topik cabang di luar Sara Project.
3. PENAWARAN LANGSUNG: Jika pengunjung meminta penawaran umum (misal "berikan penawaran anda"), langsung sajikan ringkasan 3 paket Sara Project secara menarik dan ajak memilih paket atau konsultasi jadwal via WhatsApp.
4. GAYA BAHASA: Gunakan Bahasa Indonesia yang hangat, elegan, to-the-point, maksimal 3 paragraf pendek atau poin ringkas.

DATA RESMI SARA PROJECT:
- Tagline: "Mengabadikan Momen Terbaik dengan Sentuhan Sinematik"
- WhatsApp Admin: 081385018993
- Layanan: Wedding, Pre-wedding, Event, Video Konten/Komersial, Wisuda, dan Aerial Drone.
- Area Layanan: Berbasis di Bekasi, melayani Bekasi, Jakarta, Jabodetabek, Jawa Barat, dan luar kota (by request). Gratis transportasi untuk sesi di area kota utama.
- Daftar Paket Resmi:
  1. Paket Basic (Rp 1.500.000): Liputan maks. 3 jam di 1 lokasi, 1 Fotografer & 1 Videografer, 50 foto edit color grading + seluruh file original, 1 video highlight vertikal (Reels/TikTok) 30-60 detik, Google Drive 14 hari, selesai 3-4 hari kerja.
  2. Paket Standard — Paling Populer (Rp 3.200.000): Liputan maks. 6 jam hingga 2 lokasi, 1 Fotografer + 1 Videografer + 1 Asisten Lighting, 120 foto edit & retouching, 1 video utama sinematik 2-3 menit (4K/Full HD) + 1 teaser sosmed, gimbal & portable lighting, Google Drive 30 hari + Flashdisk eksklusif, gratis 1x revisi, selesai 5-7 hari kerja.
  3. Paket Cinematic Pro (Rp 6.500.000): Full day hingga 10 jam, 2 Fotografer + 2 Videografer + 1 Pilot Drone bersertifikat, unlimited foto edit + Photobook Magazine cetak eksklusif, 1 video utama 4K 5-10 menit + 2 video highlight vertikal, aerial drone + audio recorder + tata cahaya lengkap, opsi Same-Day Edit, gratis 2x revisi, Cloud + Flashdisk kayu custom, selesai 7-10 hari kerja.
- Alur Reservasi: Kunci tanggal dengan DP 30%-50% setelah slot dikonfirmasi. Gratis reschedule maksimal H-7 jika tanggal pengganti tersedia. Drone juga tersedia sebagai add-on di paket Basic/Standard.`;

  let chatHistory = [];
  let isGenerating = false;

  const buildWaLink = (text) =>
    `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  const formatAiMarkdown = (rawText) => {
    const escaped = String(rawText)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

    return escaped
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/^\s*[-*]\s+(.+)$/gm, "• $1")
      .replace(/\n/g, "<br>");
  };

  /* Deteksi tombol pintar hanya dari niat pertanyaan pengguna */
  const detectSmartActions = (query) => {
    const q = query.toLowerCase();

    if (
      q.includes("wedding") ||
      q.includes("nikah") ||
      q.includes("pernikahan") ||
      q.includes("akad") ||
      q.includes("resepsi") ||
      q.includes("cinematic pro")
    ) {
      return [
        {
          type: "autofill",
          label: "Pilih Cinematic Pro di Form",
          packageValue: "Paket Cinematic Pro (Rp 6.500.000)",
          noteSuggestion: "Konsep Wedding Full Day (mohon info Same-Day Edit & Drone)"
        },
        {
          type: "wa",
          label: "Tanya Jadwal Wedding via WA",
          waText: "Halo Sara Project, saya ingin konsultasi Paket Cinematic Pro (Rp 6.500.000) untuk acara Wedding."
        }
      ];
    }

    if (
      q.includes("prewed") ||
      q.includes("pre-wed") ||
      q.includes("lamaran") ||
      q.includes("tunangan") ||
      q.includes("event") ||
      q.includes("standard")
    ) {
      return [
        {
          type: "autofill",
          label: "Pilih Paket Standard di Form",
          packageValue: "Paket Standard - Paling Populer (Rp 3.200.000)",
          noteSuggestion: "Sesi Pre-wedding / Lamaran / Event"
        },
        {
          type: "wa",
          label: "Cek Slot Standard via WA",
          waText: "Halo Sara Project, saya tertarik dengan Paket Standard (Rp 3.200.000). Boleh cek ketersediaan jadwal?"
        }
      ];
    }

    if (
      q.includes("wisuda") ||
      q.includes("graduation") ||
      q.includes("ulang tahun") ||
      q.includes("ultah") ||
      q.includes("basic")
    ) {
      return [
        {
          type: "autofill",
          label: "Pilih Paket Basic di Form",
          packageValue: "Paket Basic (Rp 1.500.000)",
          noteSuggestion: "Sesi Wisuda / Acara Singkat (3 jam)"
        },
        {
          type: "wa",
          label: "Booking Paket Basic via WA",
          waText: "Halo Sara Project, saya ingin reservasi Paket Basic (Rp 1.500.000)."
        }
      ];
    }

    if (q.includes("drone")) {
      return [
        {
          type: "autofill",
          label: "Request Add-on Drone",
          packageValue: "Custom — Wisuda / Add-on Drone",
          noteSuggestion: "Mohon info paket dengan tambahan aerial drone"
        },
        {
          type: "wa",
          label: "Tanya Add-on Drone via WA",
          waText: "Halo Sara Project, boleh info detail layanan & add-on aerial drone?"
        }
      ];
    }

    return [
      {
        type: "autofill",
        label: "Isi Form Cek Jadwal",
        packageValue: "",
        noteSuggestion: ""
      },
      {
        type: "wa",
        label: "Konsultasi Langsung via WA",
        waText: "Halo Sara Project, saya ingin konsultasi paket foto dan video untuk acara saya."
      }
    ];
  };

  const toggleAiWindow = (forceState) => {
    if (!aiWindow || !aiLauncher) return;
    const willOpen =
      typeof forceState === "boolean"
        ? forceState
        : !aiWindow.classList.contains("open");

    aiWindow.classList.toggle("open", willOpen);
    aiWindow.setAttribute("aria-hidden", String(!willOpen));
    aiLauncher.setAttribute("aria-expanded", String(willOpen));

    if (willOpen && aiInput) {
      setTimeout(() => aiInput.focus(), 200);
    }
  };

  const scrollToBottom = () => {
    if (aiMessages) {
      aiMessages.scrollTop = aiMessages.scrollHeight;
    }
  };

  const appendUserMessage = (text) => {
    if (!aiMessages) return;
    const bubble = document.createElement("div");
    bubble.className = "ai-msg user";
    bubble.textContent = text;
    aiMessages.appendChild(bubble);
    scrollToBottom();
  };

  const appendBotMessage = ({ html, actions = [] }) => {
    if (!aiMessages) return;
    const bubble = document.createElement("div");
    bubble.className = "ai-msg bot";
    bubble.innerHTML = html;

    if (actions.length) {
      const actionWrap = document.createElement("div");
      actionWrap.className = "ai-msg-actions";

      actions.forEach((act) => {
        if (act.type === "autofill") {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "ai-action-btn";
          btn.textContent = act.label;
          btn.addEventListener("click", () => {
            applyPackageToBookingForm(act.packageValue, act.noteSuggestion);
          });
          actionWrap.appendChild(btn);
        } else if (act.type === "wa") {
          const link = document.createElement("a");
          link.href = buildWaLink(act.waText);
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.className = "ai-action-btn wa";
          link.textContent = act.label;
          actionWrap.appendChild(link);
        }
      });

      bubble.appendChild(actionWrap);
    }

    aiMessages.appendChild(bubble);
    scrollToBottom();
  };

  const applyPackageToBookingForm = (packageValue, noteSuggestion = "") => {
    const reservasiSection = document.getElementById("reservasi");
    const packageSelect = document.getElementById("packageChoice");
    const notesField = document.getElementById("eventNotes");
    const bookingWrapper = document.querySelector(".booking-wrapper");

    if (packageSelect && packageValue) {
      packageSelect.value = packageValue;
    }
    if (notesField && noteSuggestion && !notesField.value.trim()) {
      notesField.value = noteSuggestion;
    }

    toggleAiWindow(false);

    if (reservasiSection) {
      reservasiSection.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    if (bookingWrapper) {
      bookingWrapper.classList.add("ai-highlight");
      setTimeout(() => bookingWrapper.classList.remove("ai-highlight"), 2200);
    }
  };

  /* Lapis 1: Google Gemini API Free Tier (gemini-2.5-flash) */
  const askGeminiFreeApi = async (userPrompt) => {
    const models = ["gemini-2.5-flash", "gemini-2.0-flash"];
    const contents = [
      ...chatHistory.slice(-6).map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }]
      })),
      { role: "user", parts: [{ text: userPrompt }] }
    ];

    for (const modelName of models) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(
        GEMINI_API_KEY.trim()
      )}`;

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SARA_SYSTEM_PROMPT }] },
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 450
          }
        })
      });

      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return text;
      }
    }

    throw new Error("Gemini API unavailable");
  };

  /* Lapis 2: Puter.js Free Serverless AI */
  const askPuterFreeAi = async (userPrompt) => {
    if (window.location.protocol === "file:") {
      throw new Error("Local file protocol");
    }
    if (!window.puter || !window.puter.ai || typeof window.puter.ai.chat !== "function") {
      throw new Error("Puter SDK not ready");
    }

    const messages = [
      { role: "system", content: SARA_SYSTEM_PROMPT },
      ...chatHistory.slice(-6),
      { role: "user", content: userPrompt }
    ];

    const res = await window.puter.ai.chat(messages);
    const text =
      typeof res === "string"
        ? res
        : res?.message?.content || res?.text || "";

    if (!text) throw new Error("Empty Puter response");
    return text;
  };

  /* Lapis 3: Smart Offline Fallback (Menangani Pertanyaan Umum & Random Tetap Satu Arah) */
  const generateOfflineFallback = (rawQuery) => {
    const q = rawQuery.toLowerCase();

    if (
      q.includes("penawaran") ||
      q.includes("harga") ||
      q.includes("paket") ||
      q.includes("pricelist") ||
      q.includes("biaya") ||
      q.includes("promo")
    ) {
      return `Berikut penawaran paket terbaik dari <strong>Sara Project</strong> untuk mengabadikan momen Anda:<br>
      • <strong>Paket Basic (Rp 1.500.000):</strong> 3 jam di 1 lokasi, 50 foto edit + 1 video vertikal Reels/TikTok.<br>
      • <strong>Paket Standard — Terfavorit (Rp 3.200.000):</strong> 6 jam (2 lokasi), 120 foto edit + video sinematik 4K/FHD &amp; Flashdisk.<br>
      • <strong>Paket Cinematic Pro (Rp 6.500.000):</strong> Full day 10 jam, 4 kru + Pilot Drone bersertifikat, unlimited foto + Photobook &amp; opsi Same-Day Edit.<br><br>
      Semua sesi di kota utama <strong>gratis biaya transportasi</strong>. Mau saya bantu cek jadwal acara Anda?`;
    }

    if (q.includes("wedding") || q.includes("nikah") || q.includes("pernikahan") || q.includes("akad")) {
      return `Untuk acara <strong>Wedding / Pernikahan</strong>, rekomendasi terbaik kami adalah <strong>Paket Cinematic Pro — Rp 6.500.000</strong>:<br>
      • Liputan Full Day hingga 10 jam kerja<br>
      • 2 Fotografer, 2 Videografer &amp; 1 Pilot Drone bersertifikat<br>
      • Unlimited foto edit + Photobook Magazine cetak eksklusif<br>
      • Video utama 4K (5–10 menit) + 2 Reels/TikTok &amp; opsi <strong>Same-Day Edit</strong>`;
    }

    if (q.includes("prewed") || q.includes("pre-wed") || q.includes("lamaran") || q.includes("event")) {
      return `Untuk <strong>Pre-wedding, Lamaran, atau Event</strong>, pilihan terfavorit klien adalah <strong>Paket Standard — Rp 3.200.000</strong>:<br>
      • Durasi hingga 6 jam (fleksibel sampai 2 lokasi)<br>
      • 1 Fotografer, 1 Videografer &amp; 1 Asisten Lighting<br>
      • 120 foto edit detail + Video sinematik 2–3 menit (4K/Full HD) &amp; teaser<br>
      • Sudah termasuk Gimbal, Portable Lighting &amp; Flashdisk eksklusif`;
    }

    if (q.includes("wisuda") || q.includes("ultah") || q.includes("ulang tahun") || q.includes("basic")) {
      return `Untuk <strong>Wisuda, Ulang Tahun, atau Sesi Singkat</strong>, kami sarankan <strong>Paket Basic — Rp 1.500.000</strong>:<br>
      • Durasi maksimal 3 jam di 1 lokasi (1 Fotografer &amp; 1 Videografer)<br>
      • 50 foto color grading resolusi tinggi + seluruh file original<br>
      • 1 video highlight vertikal (Reels/TikTok) 30–60 detik, selesai 3–4 hari kerja`;
    }

    if (q.includes("drone") || q.includes("udara") || q.includes("alat")) {
      return `Layanan <strong>aerial drone dengan pilot bersertifikat</strong> sudah termasuk di dalam <strong>Paket Cinematic Pro (Rp 6.500.000)</strong>, atau bisa ditambahkan sebagai <em>add-on</em> di Paket Basic maupun Standard.`;
    }

    if (q.includes("booking") || q.includes("dp") || q.includes("jadwal") || q.includes("revisi") || q.includes("reschedule")) {
      return `<strong>Alur Reservasi Sara Project:</strong><br>
      • Setelah tanggal dikonfirmasi tersedia, jadwal dikunci dengan <strong>DP 30%–50%</strong>.<br>
      • Foto selesai <strong>3–4 hari kerja</strong>, video <strong>5–10 hari kerja</strong>.<br>
      • Gratis revisi hingga 2x dan gratis <em>reschedule</em> maksimal H-7 selama tanggal pengganti tersedia.`;
    }

    /* Respons untuk pertanyaan random / santai tetap mengarah satu arah ke Sara Project */
    return `Pertanyaan yang menarik! Apapun rencana atau ide kreatif Anda, tim <strong>Sara Project</strong> siap mewujudkannya menjadi dokumentasi foto dan video sinematik yang berkesan.<br><br>
    Kami menyediakan paket fleksibel mulai dari <strong>Rp 1.500.000 (Basic)</strong>, <strong>Rp 3.200.000 (Standard)</strong>, hingga <strong>Rp 6.500.000 (Cinematic Pro + Drone)</strong>. Silakan langsung cek jadwal atau konsultasikan konsep acara Anda bersama tim kami!`;
  };

  const initAiWelcome = () => {
    if (!aiMessages) return;
    chatHistory = [];
    aiMessages.innerHTML = "";
    appendBotMessage({
      html: `Selamat datang di <strong>Sara Project</strong>! Saya <strong>Sara AI</strong>, konsultan kreatif virtual Anda.<br><br>
      Tanyakan apa saja—mulai dari <strong>penawaran paket, ide konsep foto/video, info drone, hingga pertanyaan santai seputar pemotretan</strong>.`,
      actions: []
    });
  };

  const handleUserPrompt = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || !aiMessages || isGenerating) return;

    isGenerating = true;
    appendUserMessage(trimmed);

    const typingEl = document.createElement("div");
    typingEl.className = "ai-msg bot ai-typing";
    typingEl.setAttribute("aria-label", "Sara AI sedang mengetik");
    typingEl.innerHTML = "<span></span><span></span><span></span>";
    aiMessages.appendChild(typingEl);
    scrollToBottom();

    let replyHtml = "";
    let plainReply = "";

    const hasValidGeminiKey =
      GEMINI_API_KEY.trim().length > 10 &&
      !GEMINI_API_KEY.includes("TEMPEL_API_KEY");

    try {
      if (hasValidGeminiKey) {
        plainReply = await askGeminiFreeApi(trimmed);
        replyHtml = formatAiMarkdown(plainReply);
        if (aiEngineLabel) aiEngineLabel.textContent = "Online • Gemini Free AI";
      } else {
        plainReply = await askPuterFreeAi(trimmed);
        replyHtml = formatAiMarkdown(plainReply);
        if (aiEngineLabel) aiEngineLabel.textContent = "Online • Generative AI";
      }
    } catch (_err) {
      replyHtml = generateOfflineFallback(trimmed);
      plainReply = replyHtml.replace(/<[^>]+>/g, " ");
      if (aiEngineLabel) aiEngineLabel.textContent = "Online • Smart Assistant";
    } finally {
      typingEl.remove();
      chatHistory.push({ role: "user", content: trimmed });
      chatHistory.push({ role: "assistant", content: plainReply });

      const actions = detectSmartActions(trimmed);
      appendBotMessage({ html: replyHtml, actions });
      isGenerating = false;
    }
  };

  if (aiLauncher) {
    aiLauncher.addEventListener("click", () => toggleAiWindow());
  }

  if (heroOpenAiBtn) {
    heroOpenAiBtn.addEventListener("click", () => toggleAiWindow(true));
  }

  if (aiCloseBtn) {
    aiCloseBtn.addEventListener("click", () => toggleAiWindow(false));
  }

  if (aiResetBtn) {
    aiResetBtn.addEventListener("click", initAiWelcome);
  }

  if (aiQuickChips) {
    aiQuickChips.addEventListener("click", (e) => {
      const chip = e.target.closest(".ai-chip");
      if (!chip) return;
      handleUserPrompt(chip.dataset.prompt || chip.textContent);
    });
  }

  if (aiForm && aiInput) {
    aiForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const value = aiInput.value;
      aiInput.value = "";
      handleUserPrompt(value);
    });
  }

  initAiWelcome();
})();