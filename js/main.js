// 1. Mobile Navigation Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// 2. Pre-fill Service Dropdown & Scroll to Contact Form
function selectServiceAndScroll(serviceName) {
    const selectEl = document.getElementById('service-needed');
    const contactSection = document.getElementById('contact');
    
    for (let i = 0; i < selectEl.options.length; i++) {
        if (selectEl.options[i].value === serviceName) {
            selectEl.selectedIndex = i;
            break;
        }
    }
    contactSection.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
        document.getElementById('client-name').focus();
    }, 600);
}

// 3. Project Category Filter
function filterProjects(category) {
    const cards = document.querySelectorAll('.project-card');
    const buttons = document.querySelectorAll('.filter-btn');

    buttons.forEach(btn => {
        if (btn.dataset.filter === category) {
            btn.classList.remove('bg-neo-white', 'text-neo-black');
            btn.classList.add('bg-neo-black', 'text-neo-yellow');
        } else {
            btn.classList.remove('bg-neo-black', 'text-neo-yellow');
            btn.classList.add('bg-neo-white', 'text-neo-black');
        }
    });

    cards.forEach(card => {
        const cardCategories = card.dataset.category.split(' ');
        if (category === 'all' || cardCategories.includes(category)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

// 4. Project Architecture Modal Data & Logic
const projectDetails = {
    omnilead: {
        tag: 'AI Workflow & WhatsApp Agent',
        title: 'OmniLead AI — WhatsApp Sales & Booking Agent',
        arch: 'Webhook WhatsApp Business API menerima pesan masuk → n8n mengelola state percakapan di Redis → Python FastAPI melakukan retrieval dokumen layanan & harga dari Supabase Vector Store → LLM menyusun respons kontekstual dan memanggil Function Calling untuk mengecek jadwal Google Calendar → Data lead otomatis tercatat ke HubSpot CRM.',
        stack: ['n8n', 'Python FastAPI', 'OpenAI GPT-4o', 'Supabase pgvector', 'WhatsApp Cloud API', 'Google Calendar API'],
        impact: 'Meningkatkan tingkat konversi booking sebesar +62%, memangkas waktu respon rata-rata dari 45 menit menjadi di bawah 5 detik, dan menghemat 25 jam kerja admin per minggu.'
    },
    docuparse: {
        tag: 'Document Processing Automation',
        title: 'DocuParse Pro — Automated Invoice & PO Reconciliation',
        arch: 'Email & folder Google Drive dipantau secara otomatis → Dokumen PDF/gambar dikonversi dan diekstrak ke struktur JSON ketat menggunakan Gemini Multimodal Vision → Skrip validasi Python membandingkan item, kuantitas, dan pajak PPN terhadap tabel Purchase Order di PostgreSQL → Jika cocok 100%, data langsung dikirim ke ERP.',
        stack: ['Python', 'Gemini Vision API', 'Pydantic', 'PostgreSQL', 'n8n', 'Google Drive API'],
        impact: 'Mempercepat siklus rekonsiliasi invoice hingga 85% (dari 3 hari menjadi 3 jam per minggu) dengan akurasi ekstraksi data 99.4%.'
    },
    opspulse: {
        tag: 'Full-Stack Web Application',
        title: 'OpsPulse — Multi-Branch Operations & Inventory Portal',
        arch: 'Aplikasi web full-stack berbasis Next.js App Router dan TypeScript. Menggunakan Prisma ORM dengan PostgreSQL untuk manajemen transaksi multi-cabang, dilengkapi background cron job untuk mendeteksi stok kritis dan mengirim alert ke grup Telegram masing-masing kepala cabang.',
        stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma ORM', 'PostgreSQL', 'Telegram Bot API'],
        impact: 'Menyatukan pelaporan 14 cabang secara real-time, menghilangkan rekap Excel manual, dan menurunkan dead-stock sebesar 30% dalam kuartal pertama.'
    },
    brainvault: {
        tag: 'Custom AI Internal Knowledge Base',
        title: 'BrainVault — Internal Company SOP Assistant',
        arch: 'Pipeline ingestion otomatis menyinkronkan dokumen SOP dari Google Drive dan Notion setiap ada pembaruan → Dokumen dipecah dengan semantic chunking dan disimpan ke Vector Database → Antarmuka chat React menampilkan jawaban lengkap dengan tautan langsung ke nomor halaman dokumen sumber.',
        stack: ['React', 'FastAPI', 'LangChain', 'Qdrant Vector DB', 'Notion API', 'Google Drive API'],
        impact: 'Memangkas waktu onboarding karyawan baru hingga 50% dan mengurangi pertanyaan berulang ke tim senior secara drastis.'
    }
};

function openProjectModal(key) {
    const data = projectDetails[key];
    if (!data) return;

    document.getElementById('modal-tag').textContent = data.tag;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-arch').textContent = data.arch;
    document.getElementById('modal-impact').textContent = data.impact;

    const stackContainer = document.getElementById('modal-stack');
    stackContainer.innerHTML = '';
    data.stack.forEach(tech => {
        const badge = document.createElement('span');
        badge.className = 'px-3 py-1 rounded-lg bg-neo-yellow border-2 border-neo-black text-neo-black text-xs font-mono font-bold shadow-neo-sm';
        badge.textContent = tech;
        stackContainer.appendChild(badge);
    });

    const modal = document.getElementById('project-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

document.getElementById('project-modal').addEventListener('click', (e) => {
    if (e.target.id === 'project-modal') {
        closeProjectModal();
    }
});

// 5. Contact Form Handling
const inquiryForm = document.getElementById('inquiry-form');
const formFeedback = document.getElementById('form-feedback');
const feedbackText = document.getElementById('feedback-text');

inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('client-name').value.trim();
    const business = document.getElementById('business-name').value.trim();
    const service = document.getElementById('service-needed').value;

    feedbackText.textContent = `Terima kasih, ${name} dari ${business}. Permintaan konsultasi untuk layanan "${service}" telah tercatat. Saya akan meninjau deskripsi kebutuhan Anda dan menghubungi Anda melalui email dalam 1x24 jam.`;
    
    inquiryForm.classList.add('hidden');
    formFeedback.classList.remove('hidden');
});

function resetInquiryForm() {
    inquiryForm.reset();
    formFeedback.classList.add('hidden');
    inquiryForm.classList.remove('hidden');
}

// 6. Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));
