/* =====================================================================
   i18n.js — Language switcher (Indonesia <-> English)
   Dua arah:
   - EN : teks Indonesia di HTML  -> English  (dipakai saat bahasa = EN)
   - ID : teks English di HTML    -> Indonesia (dipakai saat bahasa = ID)
   Jadi setiap bahasa tampil konsisten, tidak campur-campur.
   Kunci = teks persis seperti di HTML (spasi/baris baru diabaikan).
   Elemen dengan atribut data-no-i18n (mis. chatbot) tidak diterjemahkan
   di sini karena mengurus bahasanya sendiri.
   ===================================================================== */
(function () {
  "use strict";

  var STORAGE_KEY = "portfolio-lang";
  var lang = "id";

  // ---------------------------------------------------------------
  // KAMUS 1: teks Indonesia (di HTML) -> English
  // ---------------------------------------------------------------
  var EN = {
    // ---- Hero ----
    "Saya membantu pekerjaan manual yang menguras waktu tim Anda menjadi sistem yang jalan sendiri. Mulai dari web app custom, AI agent yang membalas chat, sampai workflow yang memproses dokumen otomatis, semua dibuat supaya tim Anda fokus pada hal yang benar-benar penting.":
      "I turn the manual work that drains your team's time into systems that run on their own. From custom web apps and AI agents that reply to chats, to workflows that process documents automatically, everything is built so your team can focus on what truly matters.",
    "yang bekerja 24/7 tanpa human error.":
      "that work 24/7 without human error.",

    // ---- About ----
    "Halo, saya": "Hi, I'm",
    "Saya seorang Full-Stack Programmer dan AI Automation Engineer Specialist yang senang membangun AI workflow, AI agent, serta membangun web.":
      "I'm a Full-Stack Programmer and AI Automation Engineer Specialist who loves building AI workflows, AI agents, and websites.",
    "Semua berawal dari rasa penasaran: saya mulai dengan membuat AI workflow kecil untuk menyelesaikan masalah sehari-hari. Lama-lama saya sadar, workflow yang sama bisa membantu pekerjaan bisnis yang jauh lebih besar di perusahaan maupun instansi. Dan ternyata banyak sekali bisnis yang masih kewalahan dengan hal-hal berulang. Tim mereka bisa menghabiskan berjam-jam, bahkan berhari-hari, hanya untuk menyalin data dari satu tempat ke tempat lain, membalas pertanyaan chat yang itu-itu saja, atau memproses dokumen satu per satu secara manual. Di situlah saya ingin hadir. Dengan keahlian di AI automation dan pengembangan web, saya membantu mengubah pekerjaan melelahkan itu menjadi proses yang berjalan otomatis, supaya tim Anda bisa fokus pada hal yang benar-benar penting.":
      "It all started with curiosity: I began by building small AI workflows to solve everyday problems. Over time I realized the same workflows could help with much bigger business work in companies and institutions. It turns out many businesses are still overwhelmed by repetitive tasks. Their teams can spend hours, even days, just copying data from one place to another, answering the same chat questions, or processing documents one by one by hand. That's where I want to step in. With my expertise in AI automation and web development, I help turn that exhausting work into processes that run automatically, so your team can focus on what truly matters.",

    // ---- Experience ----
    PENGALAMAN: "EXPERIENCE",
    "Juli 2026 – Okt 2026": "Jul 2026 – Oct 2026",
    "Praktik Kerja Lapangan (PKL)": "Field Work Internship (PKL)",
    "Membangun SIMONAGA, aplikasi web monitoring gardu distribusi.":
      "Built SIMONAGA, a web application for monitoring distribution substations.",
    "Membuat workflow n8n untuk pengolahan dokumen pengarsipan berbasis OCR dan AI Agent.":
      "Created n8n workflows for archive document processing based on OCR and an AI Agent.",
    "Membantu di bagian pengarsipan serta ikut serta langsung di lapangan.":
      "Assisted in the archiving department and took part directly in field work.",
    "Mei 2025 – Okt 2025": "May 2025 – Oct 2025",
    "Customer Support, Divisi Ekspor": "Customer Support, Export Division",
    "Vieny Export Community & Komunitas Eksportir Muda":
      "Vieny Export Community & Young Exporters Community",
    "Memberikan solusi awal yang sesuai kebutuhan tiap klien serta berkomunikasi dan bernegosiasi dengan baik.":
      "Provided initial solutions tailored to each client's needs and communicated and negotiated effectively.",
    "Membantu 50+ calon eksportir memahami proses ekspor hingga persiapan dokumen.":
      "Helped 50+ prospective exporters understand the export process through to document preparation.",
    "Mei 2025 – Sekarang": "May 2025 – Present",
    "Membangun otomatisasi n8n yang menghubungkan LLM (ChatGPT, Claude, OpenRouter) dengan Google Workspace, Gmail, dan Telegram.":
      "Built n8n automations connecting LLMs (ChatGPT, Claude, OpenRouter) with Google Workspace, Gmail, and Telegram.",
    "Mengembangkan REST API dan aplikasi web (JavaScript, PostgreSQL, HTML/CSS/JS).":
      "Developed REST APIs and web applications (JavaScript, PostgreSQL, HTML/CSS/JS).",
    "Mengerjakan proyek client dari identifikasi masalah hingga solusi berjalan dengan baik.":
      "Delivered client projects from identifying the problem through to a working solution.",

    // ---- Skills ----
    "Dasar Web: HTML, CSS, JavaScript":
      "Web Fundamentals: HTML, CSS, JavaScript",
    "Networking & Diskusi": "Networking & Discussion",

    // ---- Education & Certifications ----
    "PENDIDIKAN & SERTIFIKASI": "EDUCATION & CERTIFICATIONS",
    "2024 – Sekarang": "2024 – Present",
    'TKJ "Teknik Komputer dan Jaringan"':
      'TKJ "Computer and Network Engineering"',
    "(Hacktiv8 Indonesia, Okt 2025)": "(Hacktiv8 Indonesia, Oct 2025)",
    "(MySkill, Des 2025)": "(MySkill, Dec 2025)",

    // ---- Why Work With Me ----
    "Bukan sekadar menyambungkan tools no-code, saya membangun sistem dengan standar software engineering yang aman, terdokumentasi, dan mudah dikembangkan.":
      "Not just connecting no-code tools: I build systems to software engineering standards that are secure, documented, and easy to extend.",
    "Setiap proyek dilengkapi": "Every project comes with",
    "dokumentasi teknis lengkap, video handover, dan garansi maintenance 30 hari":
      "complete technical documentation, a handover video, and a 30-day maintenance warranty",
    "setelah sistem live.": "after the system goes live.",

    // ---- Selected Work ----
    "Merancang dan membangun arsitektur AI workflow yang sesuai dengan masalah yang ada secara cepat dan real-time.":
      "Designing and building AI workflow architectures that fit the problem at hand, quickly and in real time.",
    "Web PLN ULP Leuwiliang": "PLN ULP Leuwiliang Web App",

    // Project 1
    "Sistem Informasi Monitoring Gardu Distribusi":
      "Distribution Substation Monitoring Information System",
    "SIMONAGA — Sistem Monitoring Gardu Terdistribusi":
      "SIMONAGA — Distributed Substation Monitoring System",
    "Tim lapangan masih mencatat data gardu, beban siang, beban malam, dan data trafo di Excel. Data tidak real time dan sering salah ketik. Selain itu, tidak ada pembatasan akses antara petugas, admin, dan supervisor, sehingga informasi terlalu terbuka dan berisiko disalahgunakan.":
      "Field teams were still recording substation data, daytime load, nighttime load, and transformer data in Excel. The data was not real time and often had typos. On top of that, there was no access restriction between officers, admins, and supervisors, so information was too open and at risk of misuse.",
    "Membangun aplikasi web modern dan rapi dengan sistem hak akses berbasis peran (petugas, admin, supervisor) untuk menjaga keamanan data. Aplikasi ini juga mempermudah pencatatan dan pemantauan gardu secara real time.":
      "Built a modern, clean web application with role-based access (officer, admin, supervisor) to keep data secure. The app also makes recording and monitoring substations easier in real time.",
    "Input Lapangan Real-Time": "Real-Time Field Input",
    "Role-Based Access (Petugas, Admin, Supervisor)":
      "Role-Based Access (Officer, Admin, Supervisor)",
    "Validasi Input Otomatis Anti-Typo": "Automatic Anti-Typo Input Validation",
    "-80% Kesalahan Input & Real-Time Update":
      "-80% Input Errors & Real-Time Updates",

    // Project 2
    "Bot Telegram Bertenaga AI — Catatan & Tugas ke Google Sheets":
      "AI-Powered Telegram Bot — Notes & Tasks to Google Sheets",
    "Mencatat catatan belajar dan tugas ke Google Sheets satu per satu itu melelahkan: ganti tab, buka spreadsheet, lalu ketik manual. Akibatnya catatan sering tertunda atau tidak tercatat sama sekali.":
      "Logging study notes and tasks into Google Sheets one by one is exhausting: switch tabs, open the spreadsheet, then type manually. As a result, notes are often delayed or never recorded at all.",
    "Bot Telegram dengan Agen AI yang memahami pesan santai, menentukan apakah itu catatan atau tugas, lalu mengirimkannya otomatis ke Google Sheet yang tepat secara real-time.":
      "A Telegram bot with an AI Agent that understands casual messages, decides whether it's a note or a task, then automatically sends it to the right Google Sheet in real time.",
    "AI Intent Detection (Catatan vs Tugas)":
      "AI Intent Detection (Note vs Task)",
    "Smart Routing ke Sheet Tujuan": "Smart Routing to the Target Sheet",
    "Auto-Format Data Terstruktur": "Automatic Structured Data Formatting",
    "Memory & Tools Bawaan Agen": "Built-in Agent Memory & Tools",

    // Project 3
    "Agen Otomasi Gmail — Email Processing ke Google Sheets & Telegram":
      "Gmail Automation Agent — Email Processing to Google Sheets & Telegram",
    "Email masuk menumpuk dan harus dibaca satu per satu, lalu dicatat manual ke spreadsheet. Informasi penting mudah terlewat, dan tim baru tahu belakangan.":
      "Incoming emails pile up and have to be read one by one, then logged manually into a spreadsheet. Important information is easily missed, and the team only finds out later.",
    "Agen AI yang membaca setiap email masuk secara real-time, mengekstrak informasi kuncinya, mencatatnya ke Google Sheets, dan langsung mengirim notifikasi ke Telegram, tanpa kerja manual.":
      "An AI agent that reads every incoming email in real time, extracts the key information, logs it to Google Sheets, and instantly sends a notification to Telegram, with no manual work.",
    "Auto-Log ke Google Sheets": "Auto-Log to Google Sheets",
    "Real-time Email Alert & Hemat 5+ Jam/Minggu":
      "Real-Time Email Alerts & Save 5+ Hours/Week",

    // Project 4
    "Agen Perekam Transaksi — Personal Finance Logger via Chat":
      "Transaction Recording Agent — Personal Finance Logger via Chat",
    "Mencatat pemasukan dan pengeluaran harian di Google Sheets itu merepotkan: buka spreadsheet, isi kolom satu per satu, lalu coba mengingat kategori yang tepat. Akibatnya pencatatan sering tertunda atau terlewat.":
      "Recording daily income and expenses in Google Sheets is a hassle: open the spreadsheet, fill in columns one by one, then try to remember the right category. As a result, recording is often delayed or skipped.",
    "Asisten pencatat keuangan berbasis chat. Cukup ketik kalimat biasa seperti “Terima 100k dari ibu” atau “Jajan camilan 15rb”, dan AI langsung mengklasifikasikan serta menyimpannya ke Google Sheets tanpa perlu membuka spreadsheet.":
      "A chat-based financial recording assistant. Just type an ordinary sentence like “Received 100k from mom” or “Snacks 15k”, and the AI instantly classifies it and saves it to Google Sheets without opening the spreadsheet.",
    "Auto-Detect Pemasukan & Pengeluaran": "Auto-Detect Income & Expenses",
    "Auto-Kategori Transaksi": "Automatic Transaction Categorization",
    "Pencatatan Jumlah & Tanggal Otomatis": "Automatic Amount & Date Recording",
    "Sinkronisasi Langsung ke Google Sheets": "Direct Sync to Google Sheets",
    "Pencatatan 5 Detik & Zero Input Terlewat":
      "5-Second Logging & Zero Missed Entries",

    // ---- Case Studies ----
    "Bagaimana arsitektur otomasi dan kode yang tepat mengubah bottleneck operasional menjadi keunggulan kompetitif yang terukur.":
      "How the right automation architecture and code turn operational bottlenecks into measurable competitive advantage.",
    "Implementasi Workflow Otomatisasi Pengolahan Dokumen Berbasis AI Agent Menggunakan n8n untuk Meningkatkan Efisiensi Pengarsipan pada PT PLN (Persero)":
      "Implementing an AI Agent-Based Document Processing Automation Workflow Using n8n to Improve Archiving Efficiency at PT PLN (Persero)",
    "Timeline Eksekusi": "Execution Timeline",
    "2 Minggu (End-to-End)": "2 Weeks (End-to-End)",
    "Setiap layanan PLN (pasang baru, perubahan daya, migrasi) menghasilkan banyak dokumen pelanggan. Di PT PLN (Persero) ULP Leuwiliang, petugas masih membuka dokumen satu per satu, membaca nama pelanggan, NIK, nomor pelanggan, ID pelanggan, nomor registrasi, dan alamat, lalu mengetik ulang ke data pengarsipan. Prosesnya lama dan rawan salah input karena faktor kelelahan dan ketelitian manusia.":
      "Every PLN service (new connection, power change, migration) generates many customer documents. At PT PLN (Persero) ULP Leuwiliang, officers still opened documents one by one, read the customer name, national ID (NIK), customer number, customer ID, registration number, and address, then retyped them into the archive data. The process was slow and prone to input errors due to fatigue and the limits of human precision.",
    Merancang: "Designed a",
    "sistem otomatisasi pengolahan dokumen berbasis n8n, OCR, dan AI Agent.":
      "document processing automation system based on n8n, OCR, and an AI Agent.",
    "Sistem membaca teks dari dokumen hasil pindaian, mengenali jenis dokumen, mengambil informasi penting secara otomatis, dan menghasilkan data terstruktur yang siap disimpan ke media pengarsipan. Hasilnya mempercepat input pengarsipan dan meningkatkan ketepatan data.":
      "The system reads text from scanned documents, recognizes the document type, extracts key information automatically, and produces structured data ready to be saved to the archive. The result is faster archive input and more accurate data.",
    "Petugas mengunggah dokumen pelanggan hasil scan":
      "Officer uploads the scanned customer document",
    "Trigger n8n memulai workflow otomatis":
      "n8n trigger starts the automated workflow",
    "OCR membaca teks dari dokumen": "OCR reads the text from the document",
    "AI Agent mengenali jenis dokumen & mengekstrak NIK, nama, ID pelanggan, no. registrasi, alamat":
      "AI Agent recognizes the document type & extracts NIK, name, customer ID, registration no., address",
    "Data terstruktur otomatis tersimpan ke media pengarsipan":
      "Structured data is automatically saved to the archive",
    "3M → 15S": "3 MIN → 15 SEC",
    "Waktu input per dokumen": "Input time per document",
    "Akurasi ekstraksi data (NIK, nama, ID pelanggan, no. registrasi)":
      "Data extraction accuracy (NIK, name, customer ID, registration no.)",
    "⚡ Waktu input pengarsipan turun lebih dari 90%, tanpa ketik ulang manual.":
      "⚡ Archive input time dropped by more than 90%, with no manual retyping.",

    // ---- Services ----
    "Solusi modular untuk memangkas biaya operasional & mempercepat eksekusi bisnis.":
      "Modular solutions to cut operating costs & speed up business execution.",
    "Menghubungkan CRM, email, spreadsheet, dan database Anda dengan pipeline otomatis berbasis n8n & custom webhook.":
      "Connect your CRM, email, spreadsheets, and databases with automated pipelines built on n8n & custom webhooks.",
    "✓ Hemat 15–30 jam admin/minggu": "✓ Save 15–30 admin hours/week",
    "Membangun asisten AI otonom yang dilatih dengan SOP dan knowledge base internal perusahaan Anda (RAG).":
      "Build autonomous AI assistants trained on your company's SOPs and internal knowledge base (RAG).",
    "✓ Respon pelanggan & riset 24/7": "✓ 24/7 customer response & research",
    "Otomatisasi alur onboarding klien, pembuatan invoice, approval internal, hingga laporan keuangan berkala.":
      "Automate client onboarding, invoice creation, internal approvals, up to recurring financial reports.",
    "✓ Zero bottleneck & akurasi 99.9%": "✓ Zero bottleneck & 99.9% accuracy",
    "Ekstraksi otomatis data dari PDF, invoice, kontrak, dan struk ke format JSON/ERP menggunakan AI Vision & OCR.":
      "Automatically extract data from PDFs, invoices, contracts, and receipts into JSON/ERP formats using AI Vision & OCR.",
    "✓ Proses ribuan dokumen instan":
      "✓ Process thousands of documents instantly",
    "Bot cerdas untuk kualifikasi leads, booking jadwal, notifikasi real-time, dan customer support terintegrasi CRM.":
      "Smart bots for lead qualification, schedule booking, real-time notifications, and CRM-integrated customer support.",
    "✓ Konversi leads hingga 2.5x cepat": "✓ Up to 2.5x faster lead conversion",
    "Pengembangan dashboard internal, SaaS MVP, dan integrasi API khusus sesuai kebutuhan unik arsitektur bisnis Anda.":
      "Development of internal dashboards, SaaS MVPs, and custom API integrations tailored to your business architecture.",
    "✓ Full code ownership & scalable": "✓ Full code ownership & scalable",

    // ---- Testimonials ----
    '"Workflow otomatisasi yang dibangun sangat membantu petugas kami, apalagi di bagian arsip dokumen. Input manual pengarsipan jadi berkurang dan pencatatan data pelanggan menjadi jauh lebih cepat."':
      '"The automation workflow that was built has helped our officers a lot, especially in document archiving. Manual archive input has decreased and recording customer data is much faster."',
    '"SIMONAGA sangat membantu petugas dalam melakukan monitoring gardu secara lebih efisien. Pencatatan yang sebelumnya dilakukan secara manual melalui Excel kini beralih ke sistem berbasis web, sehingga memudahkan petugas mengelola data pengukuran dan membantu supervisor memantau kondisi gardu serta mengidentifikasi potensi masalah dengan lebih cepat."':
      '"SIMONAGA greatly helps officers monitor substations more efficiently. Recording that was previously done manually in Excel has moved to a web-based system, making it easier for officers to manage measurement data and helping supervisors monitor substation conditions and identify potential problems faster."',
    "Ingin menjadi studi kasus sukses berikutnya untuk bisnis Anda?":
      "Want to be the next success story for your business?",

    // ---- Contact ----
    "Ceritakan alur kerja yang saat ini menyita waktu tim Anda atau aplikasi custom yang ingin Anda bangun. Saya akan membalas dalam":
      "Tell me about the workflow that currently eats up your team's time or the custom app you want to build. I will reply within",
    "1x24 jam kerja": "1 business day",
    "dengan rekomendasi solusi awal.":
      "with an initial solution recommendation.",
    "Nama Lengkap *": "Full Name *",
    "Email Bisnis *": "Business Email *",
    "Nama Bisnis / Perusahaan *": "Business / Company Name *",
    "Layanan yang Dibutuhkan *": "Service Needed *",
    Lainnya: "Other",
    "Tulis Layanan yang Dibutuhkan *": "Type the Service Needed *",
    "Deskripsi Masalah Bisnis atau Target Proyek *":
      "Business Problem Description or Project Goal *",
    "Inquiry Berhasil Diterima!": "Inquiry Received!",
    "Kirim Inquiry Lainnya": "Send Another Inquiry",

    // ---- Modal ----
    Tutup: "Close",
    "Bangun Sistem Serupa →": "Build a Similar System →",
  };

  // ---------------------------------------------------------------
  // KAMUS 2: teks English (di HTML) -> Indonesia
  // ---------------------------------------------------------------
  var ID = {
    // ---- Navigasi ----
    Work: "Karya",
    Services: "Layanan",
    "Case Studies": "Studi Kasus",
    Testimonials: "Testimoni",
    About: "Tentang",
    "Hire Me ↗": "Rekrut Saya ↗",
    "Selected Work": "Karya Pilihan",
    "About Me": "Tentang Saya",
    "Let's Discuss Your Project": "Mari Diskusikan Proyek Anda",

    // ---- Hero ----
    "Available for Q4 Automation & Dev Projects":
      "Tersedia untuk Proyek Otomasi & Dev Kuartal 4",
    "AI & Full-Stack Engineer": "Engineer AI & Full-Stack",
    "AUTOMATION PORTFOLIO": "PORTOFOLIO OTOMASI",
    Building: "Membangun Otomasi",
    Intelligent: "Cerdas",
    "Automation for Modern Businesses.": "untuk Bisnis Modern.",
    "Custom Software, AI Agents, & Automated Workflows":
      "Software Custom, AI Agent, & Workflow Otomatis",
    "View My Work": "Lihat Karya Saya",
    "Hire Me Now": "Rekrut Saya Sekarang",
    "⚡ Zero Manual Bottleneck": "⚡ Nol Hambatan Manual",
    "Connect With Me": "Terhubung dengan Saya",

    // ---- About ----
    "Profile & Background": "Profil & Latar Belakang",
    "WHO AM I": "SIAPA SAYA",
    "Request CV →": "Minta CV →",
    "MY SKILL": "KEAHLIAN SAYA",
    "Education & Credentials": "Pendidikan & Kredensial",
    "Value Proposition": "Nilai Tambah",
    "WHY WORK WITH ME": "KENAPA BEKERJA DENGAN SAYA",
    "01. Custom-Engineered Solutions": "01. Solusi Rekayasa Khusus",
    Tailored: "Sesuai Kebutuhan",
    "02. High-Efficiency Workflows": "02. Workflow Berefisiensi Tinggi",
    Lean: "Ramping",
    "03. Production-Grade AI Agents": "03. AI Agent Siap Produksi",
    Reliable: "Andal",
    "04. Business-First Problem Solving":
      "04. Pemecahan Masalah Berorientasi Bisnis",
    "ROI Focus": "Fokus ROI",
    "05. Continuous Monitoring & Support":
      "05. Monitoring & Dukungan Berkelanjutan",
    "24/7 Safe": "Aman 24/7",

    // ---- Selected Work ----
    "Selected Engineering & AI Portfolio":
      "Portofolio Engineering & AI Pilihan",
    "SELECTED WORK": "KARYA PILIHAN",
    "All Projects (04)": "Semua Proyek (04)",
    "AI Workflow & Agents": "AI Workflow & Agen",
    "Software & Web Apps": "Software & Aplikasi Web",
    "Problem:": "Masalah:",
    "Solution:": "Solusi:",
    "Key Features //": "Fitur Utama //",
    "Business Impact": "Dampak Bisnis",
    "Inspect Architecture": "Lihat Arsitektur",
    "Telegram Instant Capture": "Pencatatan Instan via Telegram",
    "Real-Time Gmail Trigger": "Trigger Gmail Real-Time",
    "AI Email Extraction": "Ekstraksi Email dengan AI",
    "Structured Data Formatting": "Format Data Terstruktur",
    "Instant Telegram Alert": "Notifikasi Telegram Instan",
    "85% Faster Processing & Zero Input Typo":
      "Proses 85% Lebih Cepat & Nol Typo",
    "Real-time Email Alert & Hemat 5+ Jam/Minggu":
      "Notifikasi Email Real-Time & Hemat 5+ Jam/Minggu",
    "Pencatatan 5 Detik & Zero Input Terlewat":
      "Pencatatan 5 Detik & Nol Input Terlewat",

    // ---- Case Studies ----
    "Deep-Dive Execution": "Eksekusi Mendalam",
    "CASE STUDIES": "STUDI KASUS",
    "Featured Case Study • B2B Logistics & Distribution":
      "Studi Kasus Unggulan • Logistik & Distribusi B2B",
    "01. PROBLEM": "01. MASALAH",
    "02. SOLUTION": "02. SOLUSI",
    "03. WORKFLOW": "03. ALUR KERJA",
    "04. RESULT": "04. HASIL",

    // ---- Services ----
    "Capabilities & Solutions": "Kemampuan & Solusi",
    "MY SERVICES": "LAYANAN SAYA",
    "Discuss Your Project": "Diskusikan Proyek Anda",

    // ---- Testimonials ----
    "Client & Partner Feedback": "Masukan Klien & Mitra",
    TESTIMONIALS: "TESTIMONI",
    "Book Free Audit →": "Pesan Audit Gratis →",

    // ---- Contact ----
    "Start Your Automation": "Mulai Otomasi Anda",
    "LET'S BUILD": "MARI BANGUN",
    "TOGETHER.": "BERSAMA.",
    "Direct Email": "Email Langsung",
    "LinkedIn Network": "Jaringan LinkedIn",
    "Open Source & Code": "Open Source & Kode",
    "Project & Automation Inquiry": "Permintaan Proyek & Otomasi",
    "Free Consultation": "Konsultasi Gratis",
    "Let's Build Something Together": "Mari Bangun Sesuatu Bersama",

    // ---- Footer ----
    "Software Engineer & AI Automation Specialist":
      "Software Engineer & Spesialis Otomasi AI",

    // ---- Modal ----
    "Architecture Overview": "Ringkasan Arsitektur",
    "Technical Architecture & Data Flow //": "Arsitektur Teknis & Alur Data //",
    "Technology Stack //": "Stack Teknologi //",
    "Verified Business Result //": "Hasil Bisnis Terverifikasi //",
  };

  // Placeholder input/textarea (kunci = teks Indonesia di HTML)
  var EN_PLACEHOLDER = {
    "Contoh: Budi Santoso": "Example: John Smith",
    "budi@perusahaan.com": "john@company.com",
    "Contoh: PT Budi": "Example: Acme Inc.",
    "Contoh: Integrasi API Payment Gateway":
      "Example: Payment Gateway API Integration",
    "Jelaskan proses manual yang ingin diotomatisasi, tools yang saat ini digunakan (misal: WhatsApp, Google Sheets, CRM), atau fitur aplikasi yang ingin dibuat...":
      "Describe the manual process you want to automate, the tools you currently use (e.g. WhatsApp, Google Sheets, CRM), or the app features you want built...",
  };

  // ---------------------------------------------------------------
  // ENGINE
  // ---------------------------------------------------------------
  var records = new WeakMap(); // textNode -> { orig, written }
  var observer = null;

  function norm(s) {
    return s.replace(/\s+/g, " ").trim();
  }

  function isExcluded(node) {
    var el = node.nodeType === 1 ? node : node.parentNode;
    return !!(el && el.closest && el.closest("[data-no-i18n]"));
  }

  function translateTextNode(node) {
    var value = node.nodeValue;
    if (!value || !value.trim()) return;

    var parent = node.parentNode;
    if (!parent) return;
    var tag = parent.nodeName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") return;
    if (isExcluded(node)) return;

    var rec = records.get(node);
    // Kalau teks diubah dari luar (misal oleh main.js), anggap sebagai teks asli baru
    if (!rec || value !== rec.written) {
      rec = { orig: value, written: value };
      records.set(node, rec);
    }

    var dict = lang === "en" ? EN : ID;
    var next = rec.orig;
    var translated = dict[norm(rec.orig)];
    if (translated !== undefined) {
      var lead = rec.orig.match(/^\s*/)[0];
      var trail = rec.orig.match(/\s*$/)[0];
      next = lead + translated + trail;
    }

    if (next !== node.nodeValue) {
      node.nodeValue = next;
    }
    rec.written = next;
  }

  function walk(root) {
    if (root.nodeType === 3) {
      translateTextNode(root);
      return;
    }
    if (root.nodeType !== 1) return;
    if (isExcluded(root)) return;

    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(translateTextNode);

    translatePlaceholders(root);
  }

  function translatePlaceholders(root) {
    var els = root.querySelectorAll
      ? root.querySelectorAll("[placeholder]")
      : [];
    Array.prototype.forEach.call(els, function (el) {
      if (isExcluded(el)) return;
      if (el.dataset.phId === undefined) {
        el.dataset.phId = el.getAttribute("placeholder");
      }
      var orig = el.dataset.phId;
      var next =
        lang === "en" && EN_PLACEHOLDER[norm(orig)] !== undefined
          ? EN_PLACEHOLDER[norm(orig)]
          : orig;
      el.setAttribute("placeholder", next);
    });
  }

  function updateToggleUI() {
    document.documentElement.setAttribute("lang", lang);

    var buttons = document.querySelectorAll("[data-lang-toggle]");
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.setAttribute(
        "aria-label",
        lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia",
      );
      var opts = btn.querySelectorAll("[data-lang-opt]");
      Array.prototype.forEach.call(opts, function (opt) {
        var active = opt.getAttribute("data-lang-opt") === lang;
        opt.classList.toggle("bg-neo-black", active);
        opt.classList.toggle("text-neo-yellow", active);
      });
    });
  }

  function startObserver() {
    if (!observer) {
      observer = new MutationObserver(function (mutations) {
        observer.disconnect();
        mutations.forEach(function (m) {
          if (m.type === "characterData") {
            translateTextNode(m.target);
          } else {
            Array.prototype.forEach.call(m.addedNodes, walk);
          }
        });
        observe();
      });
    }
    observe();
  }

  function observe() {
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }

  function applyLanguage(newLang) {
    lang = newLang === "en" ? "en" : "id";
    if (observer) observer.disconnect();
    walk(document.body);
    updateToggleUI();
    if (observer) observe();
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* abaikan jika storage tidak tersedia */
    }
    // Beritahu komponen lain (mis. chatbot) bahwa bahasa berubah
    try {
      window.dispatchEvent(
        new CustomEvent("portfolio:langchange", { detail: { lang: lang } }),
      );
    } catch (e) {}
  }

  function init() {
    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) {}
    if (saved !== "en" && saved !== "id") {
      saved = "id";
    }

    // Pasang klik pada semua tombol toggle
    var buttons = document.querySelectorAll("[data-lang-toggle]");
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(lang === "id" ? "en" : "id");
      });
    });

    startObserver();
    applyLanguage(saved);
  }

  // Fungsi global: setLanguage('en') / setLanguage('id') / getLanguage()
  window.setLanguage = applyLanguage;
  window.getLanguage = function () {
    return lang;
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
