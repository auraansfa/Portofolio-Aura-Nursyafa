/* =====================================================================
   CHATBOT "TANYA CARANYA" — Aura Nursyafa Portfolio
   File mandiri: CSS + HTML + logika ada di sini. Tidak butuh library.
   Pasang di index.html (setelah i18n.js, sebelum </body>):
       <script src="js/chatbot.js"></script>

   Bahasa jawaban: mengikuti bahasa PERTANYAAN user.
   Tanya pakai Inggris -> dijawab Inggris, tanya pakai Indonesia -> dijawab
   Indonesia. Kalau tidak bisa dideteksi (mis. cuma "CV"), dipakai bahasa
   pertanyaan sebelumnya, lalu bahasa website. Tampilan chat (judul,
   placeholder, chip) tetap mengikuti tombol ID | EN di website.

   Mode kerja:
   1. Rule-based (default): jawaban dari knowledge base di bawah.
   2. Opsional AI via n8n: isi CONFIG.webhookUrl.
      Request : POST { message, lang, sessionId }
      Response: { "reply": "teks jawaban" }
===================================================================== */
(function () {
  "use strict";

  var CONFIG = {
    webhookUrl: "", // contoh: "https://n8n-kamu.com/webhook/portfolio-chat"
    webhookTimeoutMs: 20000,
  };

  // ---------------------------------------------------------------
  // TEKS UI
  // ---------------------------------------------------------------
  var UI = {
    id: {
      title: "Tanya Caranya",
      sub: "Asisten portfolio Aura",
      placeholder: "Ketik pertanyaan kamu...",
      send: "Kirim",
      open: "Buka chat",
      close: "Tutup chat",
      welcome:
        "Halo! Saya <b>Aura Bot</b> 👋 Saya bisa bantu jelaskan <b>cara memesan jasa, cara mengisi form, layanan, proyek</b>, dan hal lain di website ini. Mau tanya apa?",
      fallback:
        "Hmm, saya belum punya jawaban untuk itu. Coba pilih salah satu topik di bawah, atau kirim pertanyaanmu langsung lewat form kontak ya.",
      error:
        "Maaf, koneksi ke asisten AI sedang bermasalah. Coba lagi sebentar lagi, atau hubungi Aura langsung lewat form kontak.",
      toForm: "Ke form kontak",
      chips: [
        "Cara memesan jasa",
        "Cara isi form",
        "Layanan apa saja?",
        "Berapa lama pengerjaan?",
        "Cara request CV",
      ],
    },
    en: {
      title: "Ask How-To",
      sub: "Aura's portfolio assistant",
      placeholder: "Type your question...",
      send: "Send",
      open: "Open chat",
      close: "Close chat",
      welcome:
        "Hi! I'm <b>Aura Bot</b> 👋 I can explain <b>how to hire Aura, how to fill in the form, services, projects</b>, and anything else on this site. What would you like to know?",
      fallback:
        "Hmm, I don't have an answer for that yet. Try one of the topics below, or send your question through the contact form.",
      error:
        "Sorry, the AI assistant is unavailable right now. Please try again shortly, or contact Aura through the contact form.",
      toForm: "Go to contact form",
      chips: [
        "How to hire Aura",
        "How to fill the form",
        "What services?",
        "How long does it take?",
        "How to request CV",
      ],
    },
  };

  // ---------------------------------------------------------------
  // KNOWLEDGE BASE
  // Nama tombol/menu di jawaban HARUS sama dengan yang tampil di website
  // pada bahasa tersebut (lihat i18n.js).
  // ---------------------------------------------------------------
  var KB = [
    {
      name: "greet",
      keys: [
        "halo",
        "hai",
        "hi",
        "hello",
        "hey",
        "pagi",
        "siang",
        "sore",
        "malam",
        "assalamualaikum",
        "permisi",
      ],
      weak: true,
      a: {
        id: "Halo juga! Ada yang bisa saya bantu? Kamu bisa tanya soal cara memesan jasa, layanan, atau proyek Aura.",
        en: "Hello! How can I help? You can ask about how to hire Aura, services, or projects.",
      },
    },
    {
      name: "hire",
      keys: [
        "cara pesan",
        "cara memesan",
        "memesan",
        "memesen",
        "pesen",
        "pesan",
        "pemesanan",
        "pesan jasa",
        "pakai jasa",
        "gunakan jasa",
        "pakai jasanya",
        "order",
        "beli jasa",
        "hire",
        "hire me",
        "sewa",
        "rekrut",
        "booking jasa",
        "kerja sama",
        "kerjasama",
        "cara kerja sama",
        "mulai proyek",
        "mulai project",
        "cara mulai",
        "gimana cara",
        "how to hire",
        "work with",
        "start a project",
        "how to order",
        "how do i start",
        "booking",
      ],
      a: {
        id:
          "Cara memesan jasa Aura:<br>" +
          "1. Klik tombol <b>Rekrut Saya</b> atau scroll ke bagian <b>Mari Bangun Bersama</b>.<br>" +
          "2. Isi form: nama, email bisnis, nama bisnis, layanan, dan deskripsi masalah.<br>" +
          "3. Kirim. Aura akan membalas dalam <b>1x24 jam kerja</b> dengan rekomendasi solusi awal.<br>" +
          "4. Konsultasi awalnya gratis.",
        en:
          "How to hire Aura:<br>" +
          "1. Click <b>Hire Me</b> or scroll to <b>Let's Build Together</b>.<br>" +
          "2. Fill in the form: name, business email, business name, service, and a description of your problem.<br>" +
          "3. Submit. Aura replies within <b>1 business day</b> with an initial solution recommendation.<br>" +
          "4. The first consultation is free.",
      },
      btn: [{ id: "Ke form kontak", en: "Go to contact form", go: "#contact" }],
    },
    {
      name: "form",
      keys: [
        "form",
        "formulir",
        "isi form",
        "cara isi",
        "inquiry",
        "kirim inquiry",
        "lainnya",
        "layanan lain",
        "fill form",
        "fill the form",
        "how to fill",
        "submit",
      ],
      a: {
        id:
          "Cara mengisi form kontak:<br>" +
          "• <b>Nama Lengkap</b> dan <b>Email Bisnis</b>: data kamu untuk balasan.<br>" +
          "• <b>Nama Bisnis / Perusahaan</b>: tempat kamu bekerja atau usahamu.<br>" +
          "• <b>Layanan yang Dibutuhkan</b>: pilih dari daftar. Kalau kebutuhanmu tidak ada, pilih <b>Lainnya</b> lalu tulis sendiri.<br>" +
          "• <b>Deskripsi Masalah</b>: jelaskan proses manual yang ingin diotomatisasi dan tools yang dipakai (WhatsApp, Google Sheets, CRM, dll).<br>" +
          "Semua kolom bertanda * wajib diisi.",
        en:
          "How to fill in the contact form:<br>" +
          "• <b>Full Name</b> and <b>Business Email</b>: so Aura can reply.<br>" +
          "• <b>Business / Company Name</b>: where you work or your business.<br>" +
          "• <b>Service Needed</b>: pick from the list. If yours isn't there, choose <b>Other</b> and type it.<br>" +
          "• <b>Business Problem Description</b>: explain the manual process you want to automate and the tools you use (WhatsApp, Google Sheets, CRM, etc).<br>" +
          "All fields marked * are required.",
      },
      btn: [{ id: "Buka form", en: "Open form", go: "#inquiry-form" }],
    },
    {
      name: "contact",
      keys: [
        "kontak",
        "hubungi",
        "email",
        "surel",
        "gmail",
        "contact",
        "reach",
        "linkedin",
        "github",
        "sosial media",
        "social media",
        "medsos",
      ],
      a: {
        id:
          "Kamu bisa menghubungi Aura lewat:<br>" +
          "• Email: <b>auraansfa07@gmail.com</b><br>" +
          "• LinkedIn: <b>linkedin.com/in/aura-nursyafa</b><br>" +
          "• GitHub: <b>github.com/auraansfa</b><br>" +
          "Atau langsung pakai form kontak di bawah.",
        en:
          "You can reach Aura via:<br>" +
          "• Email: <b>auraansfa07@gmail.com</b><br>" +
          "• LinkedIn: <b>linkedin.com/in/aura-nursyafa</b><br>" +
          "• GitHub: <b>github.com/auraansfa</b><br>" +
          "Or use the contact form below.",
      },
      btn: [{ id: "Ke bagian kontak", en: "Go to contact", go: "#contact" }],
    },
    {
      name: "cv",
      keys: [
        "cv",
        "resume",
        "curriculum",
        "riwayat hidup",
        "request cv",
        "minta cv",
        "download cv",
        "unduh cv",
      ],
      a: {
        id: "Untuk meminta CV: klik tombol <b>Minta CV →</b> di bagian <b>Siapa Saya</b>, lalu kirim permintaanmu lewat form kontak atau email ke <b>auraansfa07@gmail.com</b>.",
        en: "To request the CV: click <b>Request CV →</b> in the <b>Who Am I</b> section, then send your request via the contact form or email <b>auraansfa07@gmail.com</b>.",
      },
      btn: [{ id: "Ke form kontak", en: "Go to contact form", go: "#contact" }],
    },
    {
      name: "services",
      keys: [
        "layanan",
        "service",
        "services",
        "jasa apa",
        "jasa apa saja",
        "bisa bikin apa",
        "bisa apa",
        "apa saja",
        "what services",
        "what can you",
        "offer",
        "bisa buat",
      ],
      a: {
        id:
          "Layanan yang tersedia:<br>" +
          "1. <b>AI Workflow Automation</b> (n8n, webhook)<br>" +
          "2. <b>AI Agent Development</b> (RAG, SOP perusahaan)<br>" +
          "3. <b>Business Process Automation</b><br>" +
          "4. <b>Document Processing AI</b> (OCR, ekstraksi data)<br>" +
          "5. <b>Telegram &amp; WA Automation</b><br>" +
          "6. <b>Custom AI &amp; Web Apps</b> (dashboard, MVP, API)",
        en:
          "Available services:<br>" +
          "1. <b>AI Workflow Automation</b> (n8n, webhooks)<br>" +
          "2. <b>AI Agent Development</b> (RAG, company SOPs)<br>" +
          "3. <b>Business Process Automation</b><br>" +
          "4. <b>Document Processing AI</b> (OCR, data extraction)<br>" +
          "5. <b>Telegram &amp; WA Automation</b><br>" +
          "6. <b>Custom AI &amp; Web Apps</b> (dashboards, MVPs, APIs)",
      },
      btn: [{ id: "Lihat layanan", en: "See services", go: "#services" }],
    },
    {
      name: "price",
      keys: [
        "harga",
        "biaya",
        "tarif",
        "budget",
        "bayar",
        "price",
        "pricing",
        "cost",
        "rate",
        "fee",
        "berapa harga",
        "how much",
        "gratis",
        "free",
      ],
      a: {
        id: "Biaya tergantung kompleksitas dan kebutuhan proyek, jadi tidak ada harga tetap. Konsultasi awal <b>gratis</b>: ceritakan kebutuhanmu lewat form, lalu Aura akan membalas dengan rekomendasi solusi awal.",
        en: "Pricing depends on the project's complexity and needs, so there is no fixed rate. The initial consultation is <b>free</b>: describe your needs in the form and Aura will reply with an initial recommendation.",
      },
      btn: [
        { id: "Konsultasi gratis", en: "Free consultation", go: "#contact" },
      ],
    },
    {
      name: "timeline",
      keys: [
        "berapa lama",
        "lama pengerjaan",
        "durasi",
        "timeline",
        "estimasi",
        "waktu pengerjaan",
        "kapan selesai",
        "how long",
        "duration",
        "turnaround",
        "deadline",
        "balas",
        "respon",
        "response time",
      ],
      a: {
        id: "Aura membalas inquiry dalam <b>1x24 jam kerja</b>. Lama pengerjaan tergantung proyek. Sebagai gambaran, workflow pengolahan dokumen untuk PLN selesai dalam <b>2 minggu</b> (end-to-end). Estimasi untuk proyekmu akan dibahas saat konsultasi.",
        en: "Aura replies to inquiries within <b>1 business day</b>. Delivery time depends on the project. For reference, the PLN document-processing workflow was completed in <b>2 weeks</b> (end-to-end). Your estimate will be discussed during consultation.",
      },
    },
    {
      name: "warranty",
      keys: [
        "garansi",
        "maintenance",
        "support",
        "dukungan",
        "handover",
        "dokumentasi",
        "warranty",
        "guarantee",
        "after",
        "setelah live",
        "perawatan",
      ],
      a: {
        id: "Setiap proyek dilengkapi <b>dokumentasi teknis lengkap, video handover, dan garansi maintenance 30 hari</b> setelah sistem live.",
        en: "Every project includes <b>full technical documentation, a handover video, and a 30-day maintenance warranty</b> after the system goes live.",
      },
    },
    {
      name: "projects",
      keys: [
        "project",
        "proyek",
        "projek",
        "portfolio",
        "portofolio",
        "karya",
        "selected work",
        "contoh",
        "hasil kerja",
        "work",
        "sample",
        "examples",
      ],
      a: {
        id:
          "Ada 4 proyek di bagian <b>Karya Pilihan</b>:<br>" +
          "• <b>SIMONAGA</b>: monitoring gardu distribusi PLN (web app)<br>" +
          "• <b>Bot Telegram AI</b>: catatan &amp; tugas ke Google Sheets<br>" +
          "• <b>Agen Otomasi Gmail</b>: email ke Google Sheets &amp; Telegram<br>" +
          "• <b>Agen Perekam Transaksi</b>: pencatat keuangan via chat<br>" +
          "Klik <b>Lihat Arsitektur</b> pada kartu proyek untuk melihat detail teknisnya.",
        en:
          "There are 4 projects in <b>Selected Work</b>:<br>" +
          "• <b>SIMONAGA</b>: PLN distribution substation monitoring (web app)<br>" +
          "• <b>AI Telegram Bot</b>: notes &amp; tasks to Google Sheets<br>" +
          "• <b>Gmail Automation Agent</b>: email to Google Sheets &amp; Telegram<br>" +
          "• <b>Transaction Recording Agent</b>: personal finance logging via chat<br>" +
          "Click <b>Inspect Architecture</b> on a project card for technical details.",
      },
      btn: [{ id: "Lihat proyek", en: "See projects", go: "#work" }],
    },
    {
      name: "simonaga",
      keys: [
        "simonaga",
        "gardu",
        "monitoring",
        "pln web",
        "role",
        "hak akses",
        "petugas",
        "supervisor",
      ],
      a: {
        id: "<b>SIMONAGA</b> adalah aplikasi web monitoring gardu distribusi untuk PLN ULP Leuwiliang. Fitur utamanya: input lapangan real-time, hak akses berbasis peran (petugas, admin, supervisor), dan validasi input otomatis anti-typo. Dampaknya: kesalahan input turun sekitar 80%.",
        en: "<b>SIMONAGA</b> is a distribution substation monitoring web app for PLN ULP Leuwiliang. Key features: real-time field input, role-based access (officer, admin, supervisor), and automatic anti-typo validation. Impact: input errors reduced by about 80%.",
      },
      btn: [{ id: "Lihat proyek", en: "See project", go: "#work" }],
    },
    {
      name: "telegrambot",
      keys: ["telegram", "catatan", "tugas", "notes", "tasks", "bot telegram"],
      a: {
        id: "<b>Bot Telegram Bertenaga AI</b> memahami pesan santai, menentukan apakah itu catatan atau tugas, lalu mengirimkannya otomatis ke Google Sheet yang tepat. Dibangun dengan n8n, Telegram, dan Google Sheets.",
        en: "The <b>AI-Powered Telegram Bot</b> understands casual messages, decides whether it's a note or a task, then sends it to the right Google Sheet automatically. Built with n8n, Telegram, and Google Sheets.",
      },
      btn: [{ id: "Lihat proyek", en: "See project", go: "#work" }],
    },
    {
      name: "gmailagent",
      keys: [
        "gmail agent",
        "agen gmail",
        "email masuk",
        "inbox",
        "agen otomasi gmail",
      ],
      a: {
        id: "<b>Agen Otomasi Gmail</b> membaca setiap email masuk secara real-time, mengekstrak informasi kuncinya, mencatatnya ke Google Sheets, lalu mengirim notifikasi ke Telegram. Hemat 5+ jam per minggu.",
        en: "The <b>Gmail Automation Agent</b> reads each incoming email in real time, extracts key information, logs it to Google Sheets, and sends a Telegram notification. Saves 5+ hours per week.",
      },
      btn: [{ id: "Lihat proyek", en: "See project", go: "#work" }],
    },
    {
      name: "finance",
      keys: [
        "keuangan",
        "transaksi",
        "finance",
        "pemasukan",
        "pengeluaran",
        "pencatat",
        "perekam",
      ],
      a: {
        id: "<b>Agen Perekam Transaksi</b> adalah pencatat keuangan berbasis chat. Ketik kalimat biasa seperti “Jajan camilan 15rb”, lalu AI mengklasifikasikan dan menyimpannya ke Google Sheets.",
        en: "The <b>Transaction Recording Agent</b> is a chat-based finance logger. Type a casual sentence like “Snacks 15k”, and the AI classifies and saves it to Google Sheets.",
      },
      btn: [{ id: "Lihat proyek", en: "See project", go: "#work" }],
    },
    {
      name: "casestudy",
      keys: [
        "case study",
        "studi kasus",
        "ocr",
        "arsip",
        "pengarsipan",
        "dokumen pelanggan",
        "97",
        "akurasi",
        "document workflow",
      ],
      a: {
        id: "Studi kasus unggulan: <b>workflow otomatisasi pengolahan dokumen berbasis AI Agent (n8n + OCR)</b> untuk pengarsipan di PT PLN ULP Leuwiliang. Waktu input per dokumen turun dari <b>3 menit menjadi 15 detik</b> dengan akurasi ekstraksi <b>97.5%</b>.",
        en: "Featured case study: an <b>AI-agent document-processing workflow (n8n + OCR)</b> for archiving at PT PLN ULP Leuwiliang. Input time per document dropped from <b>3 minutes to 15 seconds</b> with <b>97.5%</b> extraction accuracy.",
      },
      btn: [
        { id: "Lihat studi kasus", en: "See case study", go: "#case-studies" },
      ],
    },
    {
      name: "skills",
      keys: [
        "skill",
        "keahlian",
        "kemampuan",
        "tech stack",
        "teknologi",
        "bisa apa saja",
        "n8n",
        "python",
        "langchain",
        "rag",
        "docker",
        "postgres",
        "bahasa pemrograman",
        "tools",
      ],
      a: {
        id: "Keahlian Aura: <b>AI Workflow &amp; AI Agent, n8n &amp; Make, Python &amp; Langflow, LangChain / RAG, API Architecture, SQL &amp; PostgreSQL, Postman &amp; Docker, LLMs</b>, dasar web (HTML, CSS, JavaScript), dan DevOps / Cloud.",
        en: "Aura's skills: <b>AI Workflow &amp; AI Agent, n8n &amp; Make, Python &amp; Langflow, LangChain / RAG, API Architecture, SQL &amp; PostgreSQL, Postman &amp; Docker, LLMs</b>, web basics (HTML, CSS, JavaScript), and DevOps / Cloud.",
      },
      btn: [{ id: "Lihat keahlian", en: "See skills", go: "#about" }],
    },
    {
      name: "experience",
      keys: [
        "pengalaman",
        "experience",
        "pkl",
        "magang",
        "internship",
        "freelance",
        "kerja dimana",
        "riwayat kerja",
        "career",
      ],
      a: {
        id:
          "Pengalaman Aura:<br>" +
          "• <b>PKL di PT PLN ULP Leuwiliang</b> (Juli – Okt 2026)<br>" +
          "• <b>Customer Support, Divisi Ekspor</b> di Vieny Export Community &amp; Komunitas Eksportir Muda (Mei – Okt 2025)<br>" +
          "• <b>AI Automation Developer (Freelance)</b> (Mei 2025 – sekarang)",
        en:
          "Aura's experience:<br>" +
          "• <b>Internship at PT PLN ULP Leuwiliang</b> (Jul – Oct 2026)<br>" +
          "• <b>Customer Support, Export Division</b> at Vieny Export Community &amp; Young Exporters Community (May – Oct 2025)<br>" +
          "• <b>AI Automation Developer (Freelance)</b> (May 2025 – present)",
      },
      btn: [{ id: "Lihat pengalaman", en: "See experience", go: "#about" }],
    },
    {
      name: "education",
      keys: [
        "pendidikan",
        "sekolah",
        "smk",
        "education",
        "school",
        "sertifikasi",
        "sertifikat",
        "certificate",
        "certification",
        "ibm",
        "hacktiv8",
        "kuliah",
      ],
      a: {
        id:
          "Pendidikan: <b>TKJ (Teknik Komputer dan Jaringan) di SMK Komputer Indonesia</b>, 2024 – sekarang.<br>" +
          "Sertifikasi: LLM-Based Tools &amp; Gemini API (Hacktiv8), IBM Certified Intelligent by Design: Build an AI Agent, Business Development (MySkill), dan Blockchain Development with Python (BISA AI Academy).",
        en:
          "Education: <b>TKJ (Computer &amp; Network Engineering) at SMK Komputer Indonesia</b>, 2024 – present.<br>" +
          "Certifications: LLM-Based Tools &amp; Gemini API (Hacktiv8), IBM Certified Intelligent by Design: Build an AI Agent, Business Development (MySkill), and Blockchain Development with Python (BISA AI Academy).",
      },
      btn: [{ id: "Lihat detail", en: "See details", go: "#education" }],
    },
    {
      name: "who",
      keys: [
        "siapa aura",
        "siapa kamu",
        "siapa kamu ini",
        "who is aura",
        "who are you",
        "tentang aura",
        "about aura",
        "profil",
        "profile",
        "kenalan",
        "perkenalan",
      ],
      a: {
        id: "Aura Nursyafa adalah <b>Full-Stack Programmer dan AI Automation Engineer</b> yang membangun AI workflow, AI agent, dan aplikasi web untuk mengubah pekerjaan manual yang berulang menjadi proses otomatis.",
        en: "Aura Nursyafa is a <b>Full-Stack Programmer and AI Automation Engineer</b> who builds AI workflows, AI agents, and web apps that turn repetitive manual work into automated processes.",
      },
      btn: [{ id: "Tentang Aura", en: "About Aura", go: "#about" }],
    },
    {
      name: "usesite",
      keys: [
        "cara pakai",
        "cara menggunakan",
        "navigasi",
        "filter",
        "inspect",
        "arsitektur",
        "architecture",
        "ganti bahasa",
        "bahasa",
        "language",
        "english",
        "indonesia",
        "translate",
        "how to use",
        "use this website",
        "use this site",
        "website ini",
      ],
      a: {
        id:
          "Tips memakai website ini:<br>" +
          "• Menu di atas untuk pindah bagian (Karya, Layanan, Studi Kasus, Testimoni, Tentang).<br>" +
          "• Tombol <b>ID | EN</b> di header untuk ganti bahasa.<br>" +
          "• Di <b>Karya Pilihan</b>, pakai tab filter, dan klik <b>Lihat Arsitektur</b> untuk detail teknis proyek.<br>" +
          "• Tombol <b>Diskusikan Proyek Anda</b> di Layanan otomatis memilih layanan di form.",
        en:
          "Tips for using this site:<br>" +
          "• Use the top menu to jump between sections (Work, Services, Case Studies, Testimonials, About).<br>" +
          "• The <b>ID | EN</b> button in the header switches language.<br>" +
          "• In <b>Selected Work</b>, use the filter tabs and click <b>Inspect Architecture</b> for technical details.<br>" +
          "• <b>Discuss Your Project</b> buttons in Services pre-select that service in the form.",
      },
    },
    {
      name: "availability",
      keys: [
        "available",
        "tersedia",
        "ketersediaan",
        "slot",
        "lowongan",
        "freelance",
        "bisa kerja",
        "open for",
      ],
      a: {
        id: "Aura saat ini terbuka untuk proyek otomasi dan pengembangan (lihat badge <b>Tersedia</b> di bagian atas). Kirim inquiry lewat form untuk memastikan jadwalnya.",
        en: "Aura is currently open for automation and development projects (see the <b>Available</b> badge at the top). Send an inquiry through the form to confirm scheduling.",
      },
      btn: [{ id: "Kirim inquiry", en: "Send inquiry", go: "#contact" }],
    },
    {
      name: "thanks",
      keys: [
        "makasih",
        "terima kasih",
        "thanks",
        "thank you",
        "thx",
        "tengkyu",
        "mantap",
        "oke",
        "ok",
      ],
      weak: true,
      a: {
        id: "Sama-sama! Kalau ada pertanyaan lain, tanya aja ya 😊",
        en: "You're welcome! Feel free to ask if you have more questions 😊",
      },
    },
    {
      name: "bye",
      keys: ["bye", "dadah", "sampai jumpa", "sampai ketemu", "goodbye"],
      weak: true,
      a: {
        id: "Sampai jumpa! Semoga kita bisa membangun sesuatu bersama 👋",
        en: "See you! Hope we can build something together 👋",
      },
    },
  ];

  // ---------------------------------------------------------------
  // CSS (neubrutalism, mengikuti tema website)
  // ---------------------------------------------------------------
  var CSS = [
    ".ab-root{--ab-black:#0A0A0A;--ab-white:#fff;--ab-pink:#FF85B3;--ab-yellow:#FFE600;--ab-lime:#B8FF2C;--ab-cyan:#22D3EE;--ab-bg:#FFF8E7;position:fixed;right:20px;bottom:20px;z-index:60;font-family:'Plus Jakarta Sans',system-ui,sans-serif;color:var(--ab-black)}",
    ".ab-root *{box-sizing:border-box}",
    ".ab-fab{width:62px;height:62px;border:4px solid var(--ab-black);border-radius:18px;background:var(--ab-lime);box-shadow:5px 5px 0 var(--ab-black);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:26px;transition:transform .12s,box-shadow .12s;position:relative}",
    ".ab-fab:hover{transform:translate(-2px,-2px);box-shadow:7px 7px 0 var(--ab-black)}",
    ".ab-fab:active{transform:translate(3px,3px);box-shadow:2px 2px 0 var(--ab-black)}",
    ".ab-dot{position:absolute;top:-8px;right:-8px;background:var(--ab-pink);border:3px solid var(--ab-black);border-radius:999px;font:800 10px 'Space Mono',monospace;padding:2px 6px}",
    ".ab-panel{position:absolute;right:0;bottom:78px;width:370px;max-width:calc(100vw - 32px);height:540px;max-height:calc(100vh - 120px);background:var(--ab-white);border:4px solid var(--ab-black);border-radius:24px;box-shadow:8px 8px 0 var(--ab-black);display:none;flex-direction:column;overflow:hidden}",
    ".ab-panel.ab-open{display:flex;animation:ab-pop .18s ease-out}",
    "@keyframes ab-pop{from{opacity:0;transform:translateY(10px) scale(.97)}to{opacity:1;transform:none}}",
    ".ab-head{background:var(--ab-pink);border-bottom:4px solid var(--ab-black);padding:12px 14px;display:flex;align-items:center;gap:10px}",
    ".ab-avatar{width:40px;height:40px;border:3px solid var(--ab-black);border-radius:12px;background:var(--ab-yellow);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0}",
    ".ab-ttl{flex:1;min-width:0}",
    ".ab-ttl b{display:block;font:700 16px 'Space Grotesk',sans-serif;text-transform:uppercase;letter-spacing:-.01em}",
    ".ab-ttl span{display:block;font:700 10px 'Space Mono',monospace;text-transform:uppercase}",
    ".ab-x{width:34px;height:34px;border:3px solid var(--ab-black);border-radius:10px;background:var(--ab-white);cursor:pointer;font-weight:800;font-size:16px;line-height:1;box-shadow:2px 2px 0 var(--ab-black)}",
    ".ab-x:active{transform:translate(2px,2px);box-shadow:none}",
    ".ab-msgs{flex:1;overflow-y:auto;padding:14px;background:var(--ab-bg);background-image:linear-gradient(rgba(0,0,0,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.05) 1px,transparent 1px);background-size:22px 22px;display:flex;flex-direction:column;gap:10px}",
    ".ab-m{max-width:88%;padding:10px 12px;border:3px solid var(--ab-black);border-radius:14px;font-size:13px;line-height:1.5;font-weight:600;word-wrap:break-word;overflow-wrap:anywhere}",
    ".ab-bot{align-self:flex-start;background:var(--ab-white);box-shadow:3px 3px 0 var(--ab-black);border-top-left-radius:4px}",
    ".ab-usr{align-self:flex-end;background:var(--ab-yellow);box-shadow:3px 3px 0 var(--ab-black);border-top-right-radius:4px}",
    ".ab-acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}",
    ".ab-act{border:2px solid var(--ab-black);background:var(--ab-lime);border-radius:10px;padding:5px 10px;font:800 11px 'Plus Jakarta Sans',sans-serif;text-transform:uppercase;letter-spacing:.03em;cursor:pointer;box-shadow:2px 2px 0 var(--ab-black)}",
    ".ab-act:active{transform:translate(2px,2px);box-shadow:none}",
    ".ab-typing{display:inline-flex;gap:4px;padding:4px 2px}",
    ".ab-typing i{width:8px;height:8px;border-radius:50%;background:var(--ab-black);animation:ab-b 1s infinite}",
    ".ab-typing i:nth-child(2){animation-delay:.15s}.ab-typing i:nth-child(3){animation-delay:.3s}",
    "@keyframes ab-b{0%,60%,100%{transform:translateY(0);opacity:.4}30%{transform:translateY(-5px);opacity:1}}",
    ".ab-chips{display:flex;gap:6px;overflow-x:auto;padding:8px 12px;background:var(--ab-white);border-top:3px solid var(--ab-black);scrollbar-width:thin}",
    ".ab-chip{flex-shrink:0;border:2px solid var(--ab-black);background:var(--ab-cyan);border-radius:999px;padding:5px 11px;font:800 11px 'Plus Jakarta Sans',sans-serif;cursor:pointer;white-space:nowrap}",
    ".ab-chip:hover{background:var(--ab-yellow)}",
    ".ab-form{display:flex;gap:8px;padding:10px 12px;background:var(--ab-white);border-top:4px solid var(--ab-black)}",
    ".ab-in{flex:1;min-width:0;border:3px solid var(--ab-black);border-radius:12px;padding:9px 11px;font:600 13px 'Plus Jakarta Sans',sans-serif;background:var(--ab-bg);outline:none}",
    ".ab-in:focus{background:#FFFBD6}",
    ".ab-send{border:3px solid var(--ab-black);border-radius:12px;background:var(--ab-pink);padding:0 14px;font:800 12px 'Plus Jakarta Sans',sans-serif;text-transform:uppercase;cursor:pointer;box-shadow:3px 3px 0 var(--ab-black)}",
    ".ab-send:active{transform:translate(3px,3px);box-shadow:none}",
    ".ab-send:disabled{opacity:.5;cursor:not-allowed}",
    "@media (max-width:480px){.ab-root{right:12px;bottom:12px}.ab-panel{position:fixed;right:12px;left:12px;bottom:86px;width:auto;max-width:none;height:calc(100vh - 110px)}}",
  ].join("\n");

  // ---------------------------------------------------------------
  // HELPER
  // ---------------------------------------------------------------
  var sessionId =
    "s-" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

  // Sumber kebenaran bahasa = i18n.js (window.getLanguage)
  function getLang() {
    if (typeof window.getLanguage === "function") {
      return window.getLanguage() === "en" ? "en" : "id";
    }
    var l = (
      document.documentElement.getAttribute("lang") || "id"
    ).toLowerCase();
    return l.indexOf("en") === 0 ? "en" : "id";
  }

  // Deteksi bahasa pertanyaan: hitung kata khas Indonesia vs English
  var ID_WORDS = (
    "yang dan apa apakah bagaimana gimana gmn cara bisa saya aku gue kamu anda kalian untuk buat bikin dengan " +
    "sama berapa ada itu ini tidak gak nggak ga mau ingin pengen dong ya nih deh kok di ke dari jasa harga biaya " +
    "layanan pesan memesan kapan siapa dimana mana lama tolong kenapa minta isi hubungi halo hai terima kasih " +
    "makasih selamat pagi siang sore malam sudah belum atau juga lagi bantu tanya pertanyaan proyek pengerjaan " +
    "kerja sama kerjasama bagaimanakah apakah boleh bolehkah punya milik dalam pada oleh karena jika kalau"
  ).split(" ");
  var EN_WORDS = (
    "the is are was were how what can could do does did i you your my me we to for with from of in on at hire " +
    "much long where who when why which please want need about services service price pricing cost project " +
    "projects have has will would should it this that these those and or but not no yes hello hi hey thanks " +
    "thank looking build make get contact request fill form tell show work works working available time take " +
    "takes long many any there their they"
  ).split(" ");
  var ID_SET = {};
  var EN_SET = {};
  ID_WORDS.forEach(function (w) {
    ID_SET[w] = 1;
  });
  EN_WORDS.forEach(function (w) {
    EN_SET[w] = 1;
  });
  var lastLang = null;

  function detectLang(text) {
    var words = String(text)
      .toLowerCase()
      .replace(/[^a-z\s]/g, " ")
      .split(/\s+/);
    var idScore = 0;
    var enScore = 0;
    words.forEach(function (w) {
      if (!w) return;
      if (ID_SET[w] && !EN_SET[w]) idScore++;
      else if (EN_SET[w] && !ID_SET[w]) enScore++;
    });
    if (idScore > enScore) return "id";
    if (enScore > idScore) return "en";
    return lastLang || getLang();
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalize(s) {
    return (
      " " +
      String(s)
        .toLowerCase()
        .replace(/[^a-z0-9\u00c0-\u024f\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim() +
      " "
    );
  }

  // Jarak edit (Levenshtein) untuk toleransi typo
  function lev(a, b) {
    var m = a.length,
      n = b.length,
      i,
      j;
    var d = [];
    for (i = 0; i <= m; i++) {
      d[i] = [i];
    }
    for (j = 1; j <= n; j++) {
      d[0][j] = j;
    }
    for (i = 1; i <= m; i++) {
      for (j = 1; j <= n; j++) {
        d[i][j] = Math.min(
          d[i - 1][j] + 1,
          d[i][j - 1] + 1,
          d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
        );
      }
    }
    return d[m][n];
  }

  // Satu kata kunci cocok dengan salah satu kata di pertanyaan (typo kecil diizinkan)
  function wordMatch(kw, qTokens) {
    for (var i = 0; i < qTokens.length; i++) {
      var t = qTokens[i];
      if (t === kw) return true;
      if (kw.length >= 5 && Math.abs(t.length - kw.length) <= 2) {
        var max = kw.length >= 9 ? 2 : 1;
        if (lev(t, kw) <= max) return true;
      }
    }
    return false;
  }

  function findAnswer(text) {
    var qTokens = normalize(text).trim().split(" ").filter(Boolean);
    var best = null;
    var bestScore = 0;
    var strongHit = false;

    KB.forEach(function (item) {
      var score = 0;
      var strong = false;
      item.keys.forEach(function (k) {
        var kws = normalize(k).trim().split(" ").filter(Boolean);
        var ok =
          kws.length > 0 &&
          kws.every(function (w) {
            return wordMatch(w, qTokens);
          });
        if (ok) {
          score += kws.length * 2 + 1; // frasa lebih panjang = lebih spesifik
          if (!item.weak) strong = true;
        }
      });
      if (score > bestScore) {
        bestScore = score;
        best = item;
        strongHit = strong;
      }
    });

    if (best && best.weak && qTokens.length > 4 && !strongHit) return null;
    return bestScore > 0 ? best : null;
  }

  function scrollToTarget(sel) {
    var el = document.querySelector(sel);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ---------------------------------------------------------------
  // BUILD WIDGET
  // ---------------------------------------------------------------
  function init() {
    if (document.getElementById("ab-root")) return;

    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    var root = document.createElement("div");
    root.id = "ab-root";
    root.className = "ab-root";
    root.setAttribute("data-no-i18n", ""); // i18n.js jangan menyentuh chatbot
    root.innerHTML =
      '<div class="ab-panel" id="ab-panel" role="dialog" aria-live="polite">' +
      '  <div class="ab-head">' +
      '    <div class="ab-avatar">🤖</div>' +
      '    <div class="ab-ttl"><b id="ab-title"></b><span id="ab-sub"></span></div>' +
      '    <button type="button" class="ab-x" id="ab-close">✕</button>' +
      "  </div>" +
      '  <div class="ab-msgs" id="ab-msgs"></div>' +
      '  <div class="ab-chips" id="ab-chips"></div>' +
      '  <form class="ab-form" id="ab-form" autocomplete="off">' +
      '    <input class="ab-in" id="ab-input" type="text" maxlength="300" />' +
      '    <button class="ab-send" id="ab-send" type="submit"></button>' +
      "  </form>" +
      "</div>" +
      '<button type="button" class="ab-fab" id="ab-fab" aria-expanded="false">💬<span class="ab-dot" id="ab-dot">?</span></button>';
    document.body.appendChild(root);

    var panel = document.getElementById("ab-panel");
    var fab = document.getElementById("ab-fab");
    var dot = document.getElementById("ab-dot");
    var closeBtn = document.getElementById("ab-close");
    var msgs = document.getElementById("ab-msgs");
    var chipsBox = document.getElementById("ab-chips");
    var form = document.getElementById("ab-form");
    var input = document.getElementById("ab-input");
    var sendBtn = document.getElementById("ab-send");
    var titleEl = document.getElementById("ab-title");
    var subEl = document.getElementById("ab-sub");

    var busy = false;
    var welcomed = false;
    var history = []; // { who, text } atau { who, html:{id,en}, btns }

    function t() {
      return UI[getLang()];
    }

    function renderChips() {
      chipsBox.innerHTML = "";
      t().chips.forEach(function (c) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "ab-chip";
        b.textContent = c;
        b.addEventListener("click", function () {
          ask(c);
        });
        chipsBox.appendChild(b);
      });
    }

    function scrollBottom() {
      msgs.scrollTop = msgs.scrollHeight;
    }

    function renderEntry(entry) {
      var lang = entry.lang || getLang();
      var d = document.createElement("div");
      if (entry.who === "user") {
        d.className = "ab-m ab-usr";
        d.innerHTML = esc(entry.text);
      } else {
        d.className = "ab-m ab-bot";
        d.innerHTML = entry.html[lang] || entry.html.id;
        if (entry.btns && entry.btns.length) {
          var wrap = document.createElement("div");
          wrap.className = "ab-acts";
          entry.btns.forEach(function (bt) {
            var b = document.createElement("button");
            b.type = "button";
            b.className = "ab-act";
            b.textContent = bt[lang] || bt.id;
            b.addEventListener("click", function () {
              if (
                bt.svc &&
                typeof window.selectServiceAndScroll === "function"
              ) {
                window.selectServiceAndScroll(bt.svc);
              } else if (bt.go) {
                scrollToTarget(bt.go);
              }
              if (window.innerWidth <= 480) setOpen(false);
            });
            wrap.appendChild(b);
          });
          d.appendChild(wrap);
        }
      }
      msgs.appendChild(d);
      scrollBottom();
    }

    function renderAll() {
      msgs.innerHTML = "";
      history.forEach(renderEntry);
    }

    function push(entry) {
      history.push(entry);
      renderEntry(entry);
    }

    function pushBot(html, btns, lang) {
      push({ who: "bot", html: html, btns: btns, lang: lang });
    }

    function addTyping() {
      var d = document.createElement("div");
      d.className = "ab-m ab-bot";
      d.innerHTML = '<span class="ab-typing"><i></i><i></i><i></i></span>';
      msgs.appendChild(d);
      scrollBottom();
      return d;
    }

    function renderStatic() {
      var u = t();
      titleEl.textContent = u.title;
      subEl.textContent = u.sub;
      input.placeholder = u.placeholder;
      sendBtn.textContent = u.send;
      fab.setAttribute("aria-label", u.open);
      closeBtn.setAttribute("aria-label", u.close);
      panel.setAttribute("aria-label", u.title);
      renderChips();
    }

    // Dipanggil saat bahasa website berganti
    // Pesan chat yang sudah ada TIDAK diterjemahkan ulang: bahasanya mengikuti pertanyaan.
    function onLangChange() {
      renderStatic();
    }

    function setOpen(open) {
      panel.classList.toggle("ab-open", open);
      fab.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        dot.style.display = "none";
        if (!welcomed) {
          welcomed = true;
          pushBot({ id: UI.id.welcome, en: UI.en.welcome }, null, getLang());
        }
        setTimeout(function () {
          input.focus();
        }, 50);
      }
    }

    function askWebhook(text, lang) {
      var ctrl =
        typeof AbortController !== "undefined" ? new AbortController() : null;
      var timer = ctrl
        ? setTimeout(function () {
            ctrl.abort();
          }, CONFIG.webhookTimeoutMs)
        : null;
      return fetch(CONFIG.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          lang: lang,
          sessionId: sessionId,
        }),
        signal: ctrl ? ctrl.signal : undefined,
      })
        .then(function (r) {
          if (timer) clearTimeout(timer);
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.json();
        })
        .then(function (data) {
          var reply = data && (data.reply || data.output || data.text);
          if (!reply) throw new Error("Empty reply");
          var html = esc(reply).replace(/\n/g, "<br>");
          return { id: html, en: html }; // jawaban AI sudah dalam bahasa yang diminta
        });
    }

    var FORM_BTN = [{ id: UI.id.toForm, en: UI.en.toForm, go: "#contact" }];

    function ask(text) {
      text = String(text || "").trim();
      if (!text || busy) return;
      busy = true;
      sendBtn.disabled = true;
      input.value = "";
      push({ who: "user", text: text });

      var qLang = detectLang(text);
      lastLang = qLang;
      var typing = addTyping();
      var match = findAnswer(text);

      function finish(html, btns) {
        typing.remove();
        pushBot(html, btns, qLang);
        busy = false;
        sendBtn.disabled = false;
        input.focus();
      }

      if (match) {
        setTimeout(function () {
          finish(match.a, match.btn);
        }, 450);
        return;
      }

      if (CONFIG.webhookUrl) {
        askWebhook(text, qLang)
          .then(function (html) {
            finish(html);
          })
          .catch(function () {
            finish({ id: UI.id.error, en: UI.en.error }, FORM_BTN);
          });
        return;
      }

      setTimeout(function () {
        finish({ id: UI.id.fallback, en: UI.en.fallback }, FORM_BTN);
      }, 450);
    }

    // Events
    fab.addEventListener("click", function () {
      setOpen(!panel.classList.contains("ab-open"));
    });
    closeBtn.addEventListener("click", function () {
      setOpen(false);
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      ask(input.value);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.classList.contains("ab-open"))
        setOpen(false);
    });

    // Sinkron bahasa dengan i18n.js
    window.addEventListener("portfolio:langchange", onLangChange);

    renderStatic();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
