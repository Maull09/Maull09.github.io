import type { AIMLStudy, Evidence, StudySection } from "./aiml-case-study";

const t = (en: string, id: string) => ({ en, id });
const product = t("Personal project", "Proyek pribadi");
const team = t("Team project · 3 members", "Proyek tim · 3 anggota");
const fullStack = t("Full-Stack AI Engineer", "Full-Stack AI Engineer");
const ml = t("Machine Learning Engineer & Researcher", "Machine Learning Engineer & Researcher");
const demo = t("Original demo capture. The records and values are fictional.", "Tangkapan demo asli. Catatan dan nilai yang ditampilkan bersifat fiktif.");
const paper = t("Original figure from the project paper.", "Gambar asli dari makalah proyek.");
const slides = t("Original prototype screenshot from the team’s presentation.", "Tangkapan prototipe asli dari salindia tim.");
const conceptual = t("Conceptual diagram of the documented workflow.", "Diagram konseptual berdasarkan alur yang terdokumentasi.");

function image(name: string, width: number, height: number, alt: Evidence["alt"], source: Evidence["caption"]): Evidence {
  return { file: `/images/projects/aiml/${name}.webp`, width, height, alt, caption: t(`${alt.en}. ${source.en}`, `${alt.id}. ${source.id}`) };
}

function section(id: string, title: StudySection["title"], paragraphs: StudySection["paragraphs"], visual?: Pick<StudySection, "evidence" | "diagram" | "walkthrough">): StudySection {
  return { id, title, paragraphs, ...visual };
}

const productTitles = [
  t("Product context", "Konteks produk"), t("Product walkthrough", "Alur penggunaan"),
  t("Product experience", "Pengalaman penggunaan"), t("System & AI architecture", "Arsitektur sistem dan AI"),
  t("Engineering decisions & evaluation", "Keputusan engineering dan evaluasi"),
  t("My contributions", "Kontribusi saya"), t("Limitations, lessons & future work", "Batasan, pelajaran, dan rencana lanjutan"),
] as const;
const researchTitles = [
  t("Research context", "Konteks riset"), t("Research methodology", "Metodologi riset"),
  t("Dataset & experiments", "Dataset dan eksperimen"), t("Model & system architecture", "Arsitektur model dan sistem"),
  t("Results & error analysis", "Hasil dan analisis kesalahan"),
  t("My contributions & collaboration", "Kontribusi saya dan kolaborasi"), productTitles[6],
] as const;

const ids = ["context", "walkthrough", "evidence", "architecture", "evaluation", "contributions", "limitations"];
function sections(titles: typeof productTitles, content: { paragraphs: StudySection["paragraphs"]; visual?: Parameters<typeof section>[3] }[]) {
  return titles.map((title, index) => section(ids[index], title, content[index].paragraphs, content[index].visual));
}

const commerceCover = image("commerce-storefront", 1280, 800, t("Fieldwork Supply storefront with outdoor equipment categories", "Etalase Fieldwork Supply dengan kategori perlengkapan outdoor"), demo);
const financeCover = image("finance-dashboard", 1920, 1200, t("Finance Tracker dashboard showing cash balances and monthly cash flow", "Dashboard Finance Tracker dengan saldo kas dan arus kas bulanan"), demo);
const fraudCover = image("fraud-scoring", 1440, 778, t("FraudSense chat interface with risk indicators", "Antarmuka chat FraudSense dengan indikator risiko"), slides);
const trashCover = image("trash-report", 276, 598, t("Garbage Report prototype showing detection and a location map", "Prototipe Garbage Report yang menampilkan deteksi dan peta lokasi"), paper);
const roadCover = image("road-report", 776, 389, t("Road accident reporting prototype illustration from the paper", "Ilustrasi prototipe pelaporan kecelakaan dari makalah"), paper);

const mapDefinition = t(
  "mAP@50 averages precision across recall levels and classes at a minimum intersection over union of 0.50 between predicted and annotated boxes.",
  "mAP@50 merata-ratakan presisi pada berbagai tingkat recall dan kelas, dengan ambang intersection over union 0,50 antara kotak prediksi dan anotasi.",
);

export const aimlCaseStudies: Partial<Record<string, AIMLStudy>> = {
  "ai-ecommerce": {
    role: fullStack, team: product,
    focus: t("Agentic commerce, transactional checkout, catalog performance", "Agentic commerce, checkout transaksional, performa katalog"),
    cover: commerceCover,
    video: { file: "/media/projects/ai-ecommerce.mp4", poster: image("commerce-checkout", 1440, 900, t("Fieldwork Supply checkout demo", "Demo checkout Fieldwork Supply"), demo), caption: t("Recorded Field Guide checkout through the local payment simulator.", "Rekaman checkout Field Guide melalui simulator pembayaran lokal.") },
    sections: sections(productTitles, [
      { paragraphs: [
        t("I built Fieldwork Supply to explore how a shopper can move from an open-ended question about outdoor equipment to an order in the same storefront. A recommendation needs to stay tied to the catalog, the available variant, and the terms the shopper actually approved.", "Saya membangun Fieldwork Supply untuk mengeksplorasi bagaimana pertanyaan tentang perlengkapan outdoor bisa berlanjut menjadi pesanan di etalase yang sama. Rekomendasi harus terhubung dengan katalog, varian yang tersedia, dan rincian yang disetujui pembeli."),
        t("The project runs locally and uses a payment simulator so I could exercise approval, decline, delayed settlement, and retry paths using test orders.", "Proyek berjalan secara lokal dan menggunakan simulator pembayaran agar saya bisa mencoba alur persetujuan, penolakan, penyelesaian tertunda, dan percobaan ulang dengan pesanan uji."),
      ] },
      { paragraphs: [
        t("A shopper browses the storefront or asks the AI Field Guide to find and compare products. They can choose a variant, review the bag and quote, and continue through the trusted checkout UI to approve or decline the simulated payment.", "Pembeli dapat menjelajahi etalase atau meminta AI Field Guide mencari dan membandingkan produk. Setelah memilih varian, pembeli meninjau keranjang dan penawaran, lalu menyetujui atau menolak pembayaran simulasi melalui antarmuka checkout."),
      ], visual: { walkthrough: true } },
      { paragraphs: [
        t("I designed the product comparison and Field Guide around catalog-backed choices. The bag and quote surface the selected variant, quantity, price, and shipping terms before approval. A change in price or stock returns the shopper to review.", "Saya merancang perbandingan produk dan Field Guide agar pilihan berasal dari katalog. Keranjang dan penawaran menampilkan varian, jumlah, harga, dan ketentuan pengiriman sebelum persetujuan. Perubahan harga atau stok meminta pembeli meninjau ulang."),
      ], visual: { evidence: [
        image("commerce-compare", 1134, 574, t("Storefront product comparison", "Perbandingan produk di etalase"), demo),
        image("commerce-guide", 1166, 906, t("AI Field Guide showing a guided shopping conversation", "AI Field Guide yang menampilkan percakapan belanja"), demo),
      ] } },
      { paragraphs: [
        t("Next.js and TypeScript power the storefront. Fastify serves commerce routes and exposes scoped MCP tools over the same catalog, cart, and checkout modules. The chat host calls Ollama for inference and attaches a shopper-scoped server credential to authorized tool calls. PostgreSQL stores orders, variants, inventory, and payment events.", "Next.js dan TypeScript digunakan untuk etalase. Fastify melayani rute perdagangan dan menyediakan tool MCP dengan cakupan terbatas di atas modul katalog, keranjang, dan checkout yang sama. Chat host memakai Ollama untuk inferensi serta menyertakan kredensial server sesuai sesi pembeli pada tool yang diizinkan. PostgreSQL menyimpan pesanan, varian, inventaris, dan peristiwa pembayaran."),
        t("After the shopper confirms the quote in the UI, checkout checks ownership, freshness, server-side prices, and stock. It creates the pending order and reserves inventory in one transaction. A verified payment event consumes the reservation and records a receipt job for the worker.", "Setelah pembeli mengonfirmasi penawaran di antarmuka, checkout memeriksa kepemilikan, masa berlaku, harga di server, dan stok. Pesanan tertunda dan reservasi stok dibuat dalam satu transaksi. Peristiwa pembayaran terverifikasi menyelesaikan reservasi dan mencatat tugas pengiriman bukti pembayaran untuk worker."),
      ], visual: { diagram: { nodes: [
        t("Next.js storefront / Field Guide", "Etalase Next.js / Field Guide"), t("Ollama + scoped MCP tools", "Ollama + tool MCP terbatas"),
        t("Quote review in trusted UI", "Tinjau penawaran di antarmuka"), t("Fastify checkout + PostgreSQL", "Checkout Fastify + PostgreSQL"),
        t("Payment simulator → event → worker", "Simulator pembayaran → event → worker"),
      ], caption: t("Conceptual checkout sequence. Shopper approval precedes order creation and stock reservation.", "Urutan konseptual checkout. Persetujuan pembeli mendahului pembuatan pesanan dan reservasi stok.") } } },
      { paragraphs: [
        t("I kept pricing, inventory, ownership checks, and the payment state machine in deterministic server code. Stable attempt identifiers handle repeat submissions, event identifiers prevent duplicate processing, and the outbox records receipts alongside committed order changes. Integration and browser tests cover commerce operations, scoped tools, checkout, and payment recovery.", "Saya menempatkan harga, inventaris, pemeriksaan kepemilikan, dan status pembayaran dalam kode server yang deterministik. Identitas upaya yang stabil menangani pengiriman ulang, identitas peristiwa mencegah pemrosesan ganda, dan outbox mencatat bukti pembayaran bersama perubahan pesanan. Tes integrasi dan browser mencakup operasi perdagangan, tool terbatas, checkout, dan pemulihan pembayaran."),
        t("In a documented local k6 run, catalog reads completed 27,780 requests in 60 seconds at 463 requests/s, with p95 latency of 6.93 ms and zero HTTP failures or missed iterations. The isolated database included 100,000 synthetic variants. The request mix covered category browsing, keyword searches, price limits, and availability filters. The measurement covers catalog reads only. The longer 250 requests/s run missed 230 scheduled iterations.", "Dalam uji k6 lokal yang terdokumentasi, pembacaan katalog menyelesaikan 27.780 request selama 60 detik pada 463 request/detik, dengan latensi p95 6,93 ms serta tanpa kegagalan HTTP atau iterasi terlewat. Database terisolasi memuat 100.000 varian sintetis. Beban uji mencakup kategori, pencarian kata kunci, batas harga, dan filter ketersediaan. Pengukuran ini hanya mencakup pembacaan katalog. Uji yang lebih panjang dengan target 250 request/detik melewatkan 230 iterasi terjadwal."),
      ] },
      { paragraphs: [
        t("I owned the project end to end, from the storefront and Field Guide UX to Fastify service boundaries, MCP integration, transactional checkout, replay handling, automated tests, and documentation. I also recorded the product walkthrough and documented the catalog test workload.", "Saya mengerjakan proyek ini dari awal hingga akhir, dari pengalaman etalase dan Field Guide sampai batas layanan Fastify, integrasi MCP, checkout transaksional, penanganan pengiriman ulang, tes otomatis, dan dokumentasi. Saya juga merekam demo produk dan mendokumentasikan beban uji katalog."),
      ] },
      { paragraphs: [
        t("The local run characterizes one workload and machine. The payment flow uses a simulator, and model quality or end-to-end agent throughput needs separate measurement. I would evaluate tool selection, task completion, inference latency, and recovery from stale quotes across a repeatable set of shopping scenarios.", "Uji lokal menggambarkan satu beban kerja pada satu mesin. Alur pembayaran memakai simulator, sementara kualitas model dan throughput agen menyeluruh memerlukan pengukuran terpisah. Saya ingin mengevaluasi pemilihan tool, penyelesaian tugas, latensi inferensi, dan pemulihan dari penawaran kedaluwarsa pada sekumpulan skenario belanja yang bisa diulang."),
      ] },
    ]),
    links: [{ href: "https://github.com/Maull09/ai-ecommerce-platform/blob/main/docs/ARCHITECTURE.md", label: t("Architecture and benchmark notes", "Arsitektur dan catatan benchmark") }],
  },
  "finance-tracker": {
    role: fullStack, team: product,
    focus: t("IDR financial modeling, local AI, user-reviewed writes", "Pemodelan keuangan IDR, AI lokal, pencatatan dengan tinjauan pengguna"),
    cover: financeCover,
    video: { file: "/media/projects/finance-tracker.mp4", poster: financeCover, caption: t("60-second walkthrough. Values are fictional and AI responses were prepared for the demo.", "Demo 60 detik. Angka bersifat fiktif dan respons AI disiapkan untuk demonstrasi.") },
    sections: sections(productTitles, [
      { paragraphs: [
        t("An account balance alone cannot explain what is reserved for a goal, how much is left in this month’s budget, or how investments and debts affect net worth. I built Finance Tracker for people who manage multiple accounts and want to trace those answers back to the same IDR transaction history.", "Saldo rekening saja tidak menjelaskan dana yang sudah dialokasikan untuk tujuan, sisa anggaran bulan ini, atau pengaruh investasi dan utang terhadap kekayaan bersih. Saya membuat Finance Tracker untuk pengguna yang mengelola beberapa akun dan ingin menelusuri jawabannya dari riwayat transaksi IDR yang sama."),
        t("I wanted AI to reduce the effort of entering receipts and interpreting records while keeping review and confirmation with the person who owns the data.", "Saya ingin AI membantu mengurangi pekerjaan input struk dan interpretasi catatan, dengan pemeriksaan serta konfirmasi tetap dilakukan oleh pemilik data."),
      ] },
      { paragraphs: [
        t("In the demo I record a Rp75,000 meal, bringing total cash to Rp13,375,000 and monthly spending to Rp3,275,000. A Food limit of Rp1,800,000 against Rp1,275,000 in recorded food spending leaves Rp525,000. Allocating Rp500,000 to the Emergency Fund brings it to 65% without changing cash.", "Dalam demo saya mencatat pengeluaran makan Rp75.000, sehingga total kas menjadi Rp13.375.000 dan pengeluaran bulanan Rp3.275.000. Batas Food Rp1.800.000 dengan pengeluaran tercatat Rp1.275.000 menyisakan Rp525.000. Alokasi Rp500.000 ke Emergency Fund membuat progres mencapai 65% tanpa mengubah saldo kas."),
        t("The assistant explains the budget from the allowed context, then Net Worth combines cash, stocks, receivables, and debt into Rp19,275,000. These seeded values illustrate the product rules.", "Asisten menjelaskan anggaran dari konteks yang diizinkan, lalu Net Worth menggabungkan kas, saham, piutang, dan utang menjadi Rp19.275.000. Angka dari data demo ini menunjukkan cara aturan produk bekerja."),
      ], visual: { walkthrough: true } },
      { paragraphs: [
        t("The dashboard connects monthly cash flow and balance history to bank, cash, or brokerage cash accounts. Transactions can be searched and filtered by type, account, category, group, and period. Monthly budgets follow recorded expenses and can roll over. Goals track reserved contributions without creating cash expenses.", "Dashboard menghubungkan arus kas bulanan dan histori saldo dengan rekening bank, kas, atau kas broker. Transaksi bisa dicari dan difilter menurut jenis, akun, kategori, grup, dan periode. Anggaran bulanan mengikuti pengeluaran tercatat dan mendukung rollover. Tujuan mencatat alokasi dana tanpa membuat pengeluaran kas."),
        t("Investment records track IDX trades, fees, cost basis, and realized or unrealized gains. Net worth combines liabilities with cash and priced holdings. Gold and foreign currency retain their original units and use dated IDR valuation references. Debt repayments link to cash records, while recurring schedules and forecasts can show future obligations before posting.", "Catatan investasi mencakup perdagangan saham IDX, biaya, harga perolehan, serta untung atau rugi terealisasi dan belum terealisasi. Kekayaan bersih menggabungkan kewajiban, kas, dan aset yang memiliki referensi harga. Emas dan mata uang asing mempertahankan satuan aslinya dan memakai referensi valuasi IDR bertanggal. Pelunasan utang terhubung dengan catatan kas, sementara jadwal berulang dan proyeksi menampilkan kewajiban mendatang sebelum pencatatan."),
        t("The assistant can explain balances, budgets, spending, and financial health or prepare an editable transaction draft. A receipt upload can leave amount, date, or account blank when the input is unclear. The user corrects the draft in Transactions and explicitly confirms it. Page insights use filters and aggregate figures and can be reopened as a conversation.", "Asisten dapat menjelaskan saldo, anggaran, pengeluaran, dan kesehatan finansial atau menyiapkan draf yang bisa diedit. Unggahan struk dapat meninggalkan nominal, tanggal, atau akun kosong ketika data kurang jelas. Pengguna mengoreksi draf di Transactions dan mengonfirmasinya. Insight halaman mengikuti filter serta angka agregat dan dapat dibuka kembali sebagai percakapan."),
      ], visual: { evidence: [
        image("finance-transactions", 1920, 1200, t("Transaction history with filters and accounts", "Riwayat transaksi dengan filter dan akun"), demo),
        image("finance-budget", 1920, 1200, t("Monthly budget usage by category", "Penggunaan anggaran bulanan per kategori"), demo),
        image("finance-goals", 1920, 1200, t("Savings goals and funded amounts", "Tujuan tabungan dan jumlah yang dialokasikan"), demo),
        image("finance-investments", 1920, 1440, t("Investment holdings and valuation", "Kepemilikan investasi dan valuasi"), demo),
        image("finance-net-worth", 1920, 1200, t("Net worth from assets and liabilities", "Kekayaan bersih dari aset dan kewajiban"), demo),
        image("finance-ai-assistant", 1920, 1200, t("Assistant conversation about the demo budget", "Percakapan asisten tentang anggaran demo"), t("The example response was prepared for the demo.", "Respons contoh disiapkan untuk demo.")),
        image("finance-ai-insights", 1920, 1200, t("Contextual financial insight in the dashboard", "Insight keuangan kontekstual di dashboard"), t("The example response was prepared for the demo.", "Respons contoh disiapkan untuk demo.")),
      ] } },
      { paragraphs: [
        t("Next.js, React, and TypeScript serve the UI and user-scoped API. Drizzle connects to PostgreSQL, the source of truth for financial records and drafts. Supabase handles identity and private receipt storage. BullMQ runs page insights on a Redis queue; a separate Redis service caches financial reads.", "Next.js, React, dan TypeScript melayani antarmuka serta API yang dibatasi per pengguna. Drizzle menghubungkan PostgreSQL sebagai sumber utama catatan dan draf. Supabase menangani identitas dan penyimpanan struk privat. BullMQ menjalankan insight melalui antrean Redis, dengan layanan Redis terpisah untuk cache pembacaan."),
        t("Ollama is configurable through its OpenAI-compatible endpoint and model name. The documented setup uses qwen3.5:9b. LangGraph stores messages and the round count, routes replies with tool requests through a tools node, and returns tool results to the model. The server combines recent history and draft status with user-scoped financial tools. It validates tool arguments, bounds the loop, and handles invalid responses and timeouts.", "Ollama dikonfigurasi melalui endpoint yang kompatibel dengan OpenAI dan nama model. Konfigurasi terdokumentasi memakai qwen3.5:9b. LangGraph menyimpan pesan serta jumlah putaran, mengarahkan permintaan tool ke node tools, lalu mengembalikan hasilnya ke model. Server menggabungkan riwayat terkini dan status draf dengan tool finansial sesuai pengguna. Argumen divalidasi, putaran dibatasi, dan respons tidak valid serta timeout ditangani."),
        t("The receipt graph parses structured JSON against a Zod schema and maps the result to a draft, leaving unsupported or unknown fields empty. After the user reviews it, confirmation validates the edited values and account ownership, locks the pending draft, and commits the transaction and draft status together.", "Graph struk memvalidasi JSON terstruktur dengan skema Zod dan mengubahnya menjadi draf, dengan kolom kosong untuk nilai yang tidak didukung atau belum diketahui. Setelah pengguna meninjau draf, konfirmasi memeriksa nilai dan kepemilikan akun, mengunci draf tertunda, lalu menyimpan transaksi dan status draf secara atomik."),
      ], visual: { diagram: { nodes: [
        t("Next.js / Supabase Auth", "Next.js / Supabase Auth"), t("User-scoped API + private receipt", "API per pengguna + struk privat"),
        t("LangGraph → Ollama → draft", "LangGraph → Ollama → draf"), t("Review + confirm in Transactions", "Tinjau + konfirmasi di Transactions"),
        t("Drizzle → PostgreSQL transaction", "Drizzle → transaksi PostgreSQL"),
      ], caption: t("Conceptual receipt flow. Page insights use a separate BullMQ worker, and financial reads have a separate Redis cache.", "Alur konseptual struk. Insight berjalan di worker BullMQ terpisah dan pembacaan finansial memakai cache Redis tersendiri.") } } },
      { paragraphs: [
        t("I kept monetary calculations decimal-aware and gave transfers, reservations, trades, and debt repayments separate semantics. For example, a goal allocation reserves money already included in cash, while a trade affects brokerage cash and holdings. Valuation changes leave the quantity unchanged, and missing prices lead to a known subtotal.", "Saya memakai perhitungan desimal dan membedakan aturan transfer, pencadangan, perdagangan, serta pelunasan. Contohnya, alokasi tujuan mencadangkan uang yang sudah termasuk dalam kas, sedangkan perdagangan memengaruhi kas broker dan kepemilikan. Perubahan valuasi tidak mengubah kuantitas, dan harga yang tidak tersedia menghasilkan subtotal nilai yang diketahui."),
        t("Approval adds a step but keeps financial writes explicit. The assistant can read authorized data and prepare drafts; confirmation and mutation stay in application code. The background worker separates inference from financial writes at the cost of an additional queue and operational configuration.", "Persetujuan menambah satu langkah sekaligus menjaga pencatatan finansial tetap eksplisit. Asisten bisa membaca data yang diizinkan dan menyiapkan draf. Konfirmasi dan penyimpanan tetap berada pada kode aplikasi. Worker memisahkan inferensi dari pencatatan, dengan konsekuensi tambahan antrean dan konfigurasi operasional."),
        t("A local Vitest run of the project passed 663 tests and skipped 50. The suite includes domain calculations, transaction forms, API validation, draft confirmation, graph routing, and insight contracts. Live and integration checks are conditional; this run does not measure receipt extraction accuracy, financial answer quality, or end-to-end performance.", "Pada satu uji Vitest lokal, 663 tes lulus dan 50 dilewati. Suite mencakup kalkulasi domain, formulir transaksi, validasi API, konfirmasi draf, routing graph, dan kontrak insight. Uji live dan integrasi bersifat kondisional. Hasil ini tidak mengukur akurasi ekstraksi struk, kualitas jawaban finansial, atau performa end-to-end."),
      ] },
      { paragraphs: [
        t("I owned the project from product design through implementation, documentation, and testing. I built the dashboard and financial workflows, modeled cash and asset changes, integrated Supabase and PostgreSQL, and set the boundary between LangGraph drafts and confirmed transactions.", "Saya mengerjakan proyek dari desain produk hingga implementasi, dokumentasi, dan pengujian. Saya membuat dashboard dan alur finansial, memodelkan perubahan kas dan aset, mengintegrasikan Supabase dan PostgreSQL, serta menetapkan batas antara draf LangGraph dan transaksi terkonfirmasi."),
      ] },
      { paragraphs: [
        t("There is no direct bank sync. Prices may be stale or unavailable, and the financial-health indicator is heuristic. AI can misread receipts or give an incomplete explanation. The demo illustrates a working workflow with seeded records and prepared responses; representative evaluation and usability testing are still future work.", "Aplikasi belum menyediakan sinkronisasi bank langsung. Harga mungkin usang atau tidak tersedia, dan indikator kesehatan finansial bersifat heuristik. AI bisa salah membaca struk atau memberikan penjelasan yang kurang lengkap. Demo memperlihatkan alur dengan data fiktif dan respons yang disiapkan. Evaluasi representatif dan uji kegunaan masih menjadi rencana."),
        t("My next evaluation would score receipt fields and financial QA against expected answers, compare models, and check tool selection, structured output, ownership, unconfirmed writes, and inference latency. I would also observe how users correct a draft and interpret an incomplete valuation.", "Evaluasi berikutnya akan menilai kolom struk dan jawaban finansial terhadap hasil yang diharapkan, membandingkan model, serta memeriksa pemilihan tool, output terstruktur, kepemilikan, penulisan tanpa konfirmasi, dan latensi inferensi. Saya juga ingin mengamati cara pengguna mengoreksi draf dan membaca valuasi yang belum lengkap."),
      ] },
    ]),
    links: [
      { href: "https://github.com/Maull09/finance-tracker/blob/main/docs/media/finance-tracker-demo.mp4", label: t("Original product demo", "Demo produk asli") },
      { href: "https://github.com/Maull09/finance-tracker/blob/main/docs/development.md", label: t("Development guide", "Panduan pengembangan") },
      { href: "https://github.com/Maull09/finance-tracker/blob/main/docs/investments-and-planning.md", label: t("Investments and planning", "Investasi dan perencanaan") },
      { href: "https://github.com/Maull09/finance-tracker/blob/main/docs/database-migrations.md", label: t("Database migrations", "Migrasi database") },
    ],
  },
  fraudsense: {
    role: t("Machine Learning Researcher", "Peneliti Machine Learning"), team,
    achievement: t("Top 10 Finalist, RISTEK Datathon UI 2025", "Finalis Top 10 RISTEK Datathon UI 2025"),
    focus: t("Indonesian speech, multimodal evaluation, scam alerts", "Percakapan bahasa Indonesia, evaluasi multimodal, peringatan penipuan"),
    cover: fraudCover,
    links: [
      { href: "https://github.com/Maull09/Fraud-Detection", label: t("My fork of the ML research repository", "Fork pribadi repo riset ML") },
      { href: "https://github.com/Maull09/FraudSense", label: t("My fork of the application repository", "Fork pribadi repo aplikasi") },
    ],
    sections: sections(researchTitles, [
      { paragraphs: [
        t("We wanted to know whether a voice model could recognize scam cues directly in Indonesian audio or whether transcribing the conversation first would give more reliable results. FraudSense also explored how a communication app could show a warning while the conversation was still relevant.", "Kami ingin mengetahui apakah model suara dapat mengenali indikasi penipuan langsung dari audio bahasa Indonesia atau apakah transkripsi terlebih dahulu memberi hasil yang lebih andal. FraudSense juga mengeksplorasi cara aplikasi komunikasi menampilkan peringatan ketika percakapan masih relevan."),
      ] },
      { paragraphs: [
        t("We compared direct Qwen2-Audio classification with Whisper transcription followed by Sailor2-8B classification. We fine-tuned both approaches with QLoRA. The paper documents 4-bit NF4, LoRA rank 32 and alpha 32 for Qwen2-Audio, and a shared learning rate of 2 × 10⁻⁵, one epoch, and a constant scheduler. The classification collators focus training on the answer token.", "Kami membandingkan klasifikasi langsung dengan Qwen2-Audio dan transkripsi Whisper yang dilanjutkan klasifikasi Sailor2-8B. Kedua pendekatan di-fine-tune dengan QLoRA. Makalah mencatat NF4 4-bit, rank LoRA 32 dan alpha 32 untuk Qwen2-Audio, serta learning rate 2 × 10⁻⁵, satu epoch, dan scheduler konstan pada kedua eksperimen. Collator klasifikasi memusatkan pelatihan pada token jawaban."),
      ] },
      { paragraphs: [
        t("We built 1,034 balanced synthetic conversations and generated audio with Azure TTS. We used 827 conversations for training, 103 for validation, and 104 for testing. The test split had 52 scam and 52 normal samples. The Streamlit comparison demo shows the transcript and both predictions from one uploaded recording.", "Kami menyiapkan 1.034 percakapan sintetis dengan kelas seimbang dan membuat audionya menggunakan Azure TTS. Sebanyak 827 dipakai untuk pelatihan, 103 untuk validasi, dan 104 untuk pengujian. Data uji memuat 52 percakapan penipuan dan 52 normal. Demo perbandingan Streamlit menampilkan transkrip dan kedua prediksi dari satu rekaman."),
      ], visual: { evidence: [image("fraud-streamlit", 1440, 724, t("Streamlit research interface after uploading a recording", "Antarmuka riset Streamlit setelah mengunggah rekaman"), paper)] } },
      { paragraphs: [
        t("The research repository holds the model comparison. The separate application repository implements the React interface, Express service, Socket.IO notifications, and WebRTC calls. Its risk analysis consumes messages or uploaded audio and persists results in MongoDB. The report and presentation also document Gemini experiments and dashboard concepts alongside the repository prototype.", "Repo riset memuat perbandingan model. Repo aplikasi terpisah memuat antarmuka React, layanan Express, notifikasi Socket.IO, dan panggilan WebRTC. Analisis risiko menerima pesan atau audio unggahan dan menyimpan hasil di MongoDB. Laporan serta presentasi juga mencatat eksplorasi Gemini dan konsep dashboard bersama prototipe di repositori."),
      ], visual: { diagram: { comparison: true, caption: t("Both pipelines receive the same audio. Only the Whisper–Sailor2 path uses a transcript.", "Kedua jalur menerima audio yang sama. Hanya jalur Whisper–Sailor2 yang memakai transkrip.") }, evidence: [
        image("fraud-alert", 1440, 778, t("Immediate warning shown in the FraudSense chat prototype", "Peringatan instan pada prototipe chat FraudSense"), slides),
        image("fraud-call", 1440, 778, t("Fraud warning over the call interface", "Peringatan penipuan di antarmuka panggilan"), slides),
      ] } },
      { paragraphs: [
        t("On 104 synthetic test samples, our best-performing pipeline, Whisper + Sailor2, reached 99.03% weighted F1. Qwen2-Audio reached 95.19%. Weighted F1 combines per-class harmonic means of precision and recall, weighted by class sample count. The baseline made one error on the synthetic split. The inference timing reported for the baseline excludes Whisper transcription, so it cannot establish full-pipeline latency.", "Pada 104 sampel uji sintetis, pipeline terbaik tim kami, Whisper + Sailor2, mencapai weighted F1 99,03%. Qwen2-Audio mencapai 95,19%. Weighted F1 menggabungkan rata-rata harmonik presisi dan recall per kelas dengan bobot jumlah sampel. Baseline membuat satu kesalahan pada data uji sintetis. Waktu inferensi baseline pada makalah belum mencakup transkripsi Whisper sehingga tidak mewakili latensi pipeline lengkap."),
        t("A real recording exposed a different failure mode when Whisper failed to capture key speech. That case illustrates how transcription quality can cap the downstream classifier’s performance. The team reached Top 10 at RISTEK Datathon UI 2025.", "Satu rekaman asli menunjukkan jenis kegagalan berbeda ketika Whisper gagal menangkap bagian penting percakapan. Kasus itu menunjukkan bagaimana kualitas transkripsi dapat membatasi classifier berikutnya. Tim masuk Top 10 RISTEK Datathon UI 2025."),
      ], visual: { evidence: [
        image("fraud-baseline", 640, 547, t("Whisper and Sailor2 confusion matrix on the synthetic test set", "Matriks kebingungan Whisper dan Sailor2 pada data uji sintetis"), paper),
        image("fraud-audio", 644, 553, t("Qwen2-Audio confusion matrix on the synthetic test set", "Matriks kebingungan Qwen2-Audio pada data uji sintetis"), paper),
      ] } },
      { paragraphs: [
        t("I handled modeling for both pathways: fine-tuning Sailor2-8B to classify transcripts and fine-tuning Qwen2-Audio to classify audio directly. I worked on the QLoRA configuration for each input format and compared classification results on the same test split using weighted F1, confusion matrices, and error analysis.", "Saya menangani pemodelan kedua jalur: fine-tuning Sailor2-8B untuk klasifikasi transkrip dan fine-tuning Qwen2-Audio untuk klasifikasi audio langsung. Saya mengerjakan konfigurasi QLoRA sesuai format masukan masing-masing dan membandingkan hasil klasifikasi pada data uji yang sama menggunakan weighted F1, matriks kebingungan, dan analisis kesalahan."),
        t("Our three-person team shared dataset preparation, prototype integration, and manuscript writing and revision. The comparison and reported results are joint research outcomes.", "Tim kami yang beranggotakan tiga orang berbagi pekerjaan menyiapkan dataset, mengintegrasikan prototipe, serta menulis dan merevisi makalah. Perbandingan dan hasil yang dilaporkan merupakan hasil riset tim."),
      ] },
      { paragraphs: [
        t("Synthetic speech enables controlled comparisons but does not establish reliability across spontaneous speech, accents, noise, and telephone codecs. Next I would hold out consented real-world audio, measure false alerts and missed scams per condition, and time both complete paths including ASR. Prototype alerts should be assessed separately in a conversation workflow.", "Audio sintetis memungkinkan perbandingan terkontrol, tetapi reliabilitas pada percakapan spontan, aksen, kebisingan, dan codec telepon perlu diuji. Selanjutnya saya ingin memakai audio asli dengan persetujuan, mengukur alarm palsu dan penipuan yang terlewat per kondisi, serta mengukur waktu kedua alur lengkap termasuk ASR. Peringatan prototipe perlu dievaluasi tersendiri dalam alur percakapan."),
      ] },
    ]),
  },
  "trash-reporting": {
    role: ml, team, focus: t("YOLOv8, public-space waste, reporting workflows", "YOLOv8, sampah ruang publik, alur pelaporan"),
    achievement: t("Top 20 National Finalist, GEMASTIK XVII 2024", "Finalis Nasional Top 20 GEMASTIK XVII 2024"),
    cover: trashCover,
    sections: sections(researchTitles, [
      { paragraphs: [
        t("We explored how a resident’s photo could become a report that sanitation staff could locate and review. The task joined two problems: localizing visible trash in an image and carrying the detection into a report with location context.", "Kami mengeksplorasi cara foto warga menjadi laporan yang dapat ditemukan dan ditinjau petugas kebersihan. Tugasnya mencakup dua masalah: menentukan lokasi sampah pada gambar dan membawa hasil deteksi ke laporan dengan konteks lokasi."),
      ] },
      { paragraphs: [
        t("We trained YOLOv8 on annotated waste imagery and compared 10, 50, and 100 training epochs. Bounding-box predictions let the prototype show the area that triggered a report. The paper describes horizontal and vertical flips and clockwise and counterclockwise rotation as augmentations.", "Kami melatih YOLOv8 pada citra sampah beranotasi dan membandingkan 10, 50, serta 100 epoch. Prediksi bounding box membantu prototipe menunjukkan area yang memicu laporan. Makalah mendokumentasikan pembalikan horizontal dan vertikal serta rotasi searah dan berlawanan arah jarum jam sebagai augmentasi."),
      ] },
      { paragraphs: [
        t("The paper records 4,187 images: 3,669 training, 260 validation, and 258 test. The team used annotated images sourced through Roboflow and exported annotations in YOLO format. The split separates optimization, validation, and final image testing.", "Makalah mencatat 4.187 gambar: 3.669 untuk pelatihan, 260 untuk validasi, dan 258 untuk pengujian. Tim menggunakan gambar beranotasi dari Roboflow dan mengekspor anotasi dalam format YOLO. Pembagian ini memisahkan optimasi, validasi, dan pengujian akhir."),
      ], visual: { evidence: [image("trash-annotation", 376, 252, t("Litter dataset example with bounding box annotation", "Contoh dataset sampah dengan anotasi bounding box"), paper)] } },
      { paragraphs: [
        t("A resident submits a photo. The detector returns boxes around likely trash, and the prototype combines detection evidence with location information for sanitation staff. The report and map complete the handoff concept described in the paper.", "Warga mengirim foto. Detektor mengembalikan kotak di sekitar objek yang diduga sampah, lalu prototipe menggabungkan bukti deteksi dengan informasi lokasi untuk petugas kebersihan. Laporan dan peta menunjukkan alur serah terima yang dijelaskan dalam makalah."),
      ], visual: { diagram: { nodes: [t("Photo submission", "Pengiriman foto"), t("YOLOv8 bounding boxes", "Bounding box YOLOv8"), t("Location + evidence → report", "Lokasi + bukti → laporan")], caption: conceptual } } },
      { paragraphs: [
        t("Our best-performing model used 100 epochs and reached approximately 92% mAP@50 on the paper’s image evaluation. The project was a Top 20 national finalist at GEMASTIK XVII 2024.", "Model terbaik tim kami menggunakan 100 epoch dan mencapai sekitar 92% mAP@50 pada evaluasi citra dalam makalah. Proyek ini merupakan finalis nasional Top 20 GEMASTIK XVII 2024."),
        mapDefinition,
        t("The error examples show trees and rocks triggering detections and small pieces of litter being missed. These are cases where background textures or object scale matter more than the summary score can express.", "Contoh kesalahan menunjukkan pohon dan batu yang memicu deteksi serta potongan sampah kecil yang terlewat. Pada kasus tersebut, tekstur latar dan ukuran objek memberi informasi yang tidak terlihat dari skor ringkasan."),
      ], visual: { evidence: [
        image("trash-curves", 700, 317, t("Training curves for the waste detector", "Kurva pelatihan detektor sampah"), paper),
        image("trash-predictions", 611, 611, t("Waste detection prediction examples", "Contoh prediksi deteksi sampah"), paper),
        image("trash-tree", 282, 259, t("Tree falsely detected as trash", "Pohon keliru terdeteksi sebagai sampah"), paper),
        image("trash-rock", 288, 240, t("Rocks falsely detected as trash", "Batu keliru terdeteksi sebagai sampah"), paper),
        image("trash-miss", 286, 247, t("Small litter missed on a road", "Sampah kecil terlewat di jalan"), paper),
      ] } },
      { paragraphs: [
        t("My focus was training the custom YOLOv8 detector and evaluating its waste detections. I contributed to the team’s comparison of 10, 50, and 100 epochs and examined examples where the detector flagged trees or rocks and missed small pieces of litter.", "Fokus saya adalah melatih detektor YOLOv8 khusus dan mengevaluasi hasil deteksi sampah. Saya berkontribusi pada perbandingan 10, 50, dan 100 epoch serta meninjau contoh ketika detektor keliru menandai pohon atau batu dan melewatkan potongan sampah kecil."),
        t("Dataset preprocessing and augmentation, reporting integration, and writing the paper were shared work. The best-performing model is a team result.", "Prapemrosesan dan augmentasi dataset, integrasi pelaporan, dan penulisan makalah merupakan pekerjaan bersama. Model dengan hasil terbaik merupakan hasil tim."),
      ] },
      { paragraphs: [
        t("The experiment evaluates labeled still images. To understand field performance I would collect new sites, use hard negatives such as rocks and vegetation, report results by object size and distance, and test whether users and sanitation staff can act on the report.", "Eksperimen mengevaluasi gambar berlabel. Untuk memahami performa lapangan, saya ingin mengumpulkan data dari lokasi baru, menambah contoh negatif seperti batu dan vegetasi, melaporkan hasil menurut ukuran serta jarak objek, dan menguji apakah laporan dapat ditindaklanjuti warga dan petugas."),
      ] },
    ]),
  },
  "road-accident-detection": {
    role: ml, team, focus: t("CCTV, YOLOv8, incident reporting and error analysis", "CCTV, YOLOv8, pelaporan insiden dan analisis kesalahan"),
    achievement: t("Top 20 National Finalist, GEMASTIK XVI 2023", "Finalis Nasional Top 20 GEMASTIK XVI 2023"),
    cover: roadCover,
    sections: sections(researchTitles, [
      { paragraphs: [
        t("Watching many CCTV feeds makes it easy to miss a collision. Our GEMASTIK XVI study explored whether a detector could flag candidate incidents and supply frames to an operator for review and reporting.", "Pemantauan banyak rekaman CCTV bisa membuat tabrakan terlewat. Dalam studi GEMASTIK XVI, kami mengeksplorasi apakah detektor dapat menandai dugaan insiden dan menyediakan frame untuk ditinjau serta dilaporkan operator."),
      ] },
      { paragraphs: [
        t("We annotated accident locations with bounding boxes, trained YOLOv8 for 10, 50, and 100 epochs, and compared mAP. The prototype applies the detector to extracted video frames and assembles evidence for a report. Close-up or stationary vehicles can look like collisions in single frames.", "Kami menggunakan anotasi bounding box pada lokasi kecelakaan, melatih YOLOv8 selama 10, 50, dan 100 epoch, lalu membandingkan mAP. Prototipe menerapkan detektor pada frame video dan menyusun bukti untuk laporan. Kendaraan yang berdekatan atau sedang diam bisa menyerupai tabrakan dalam satu frame."),
      ] },
      { paragraphs: [
        t("The paper records 13,209 images, with 10,989 training and 2,220 validation images. The evaluation therefore describes the paper’s validation split; the paper does not report a separate image test split for this result.", "Makalah mencatat 13.209 gambar, yaitu 10.989 gambar latih dan 2.220 gambar validasi. Hasil berasal dari pembagian validasi pada makalah, tanpa pembagian data uji gambar tersendiri untuk angka ini."),
      ], visual: { evidence: [image("road-annotation", 320, 323, t("CCTV image annotated with an accident bounding box", "Citra CCTV dengan anotasi kotak kecelakaan"), paper)] } },
      { paragraphs: [
        t("The system processes a video as frames, runs YOLOv8, and surfaces frames containing candidate crashes for an operator. The mock-up in the paper illustrates how detections and reporting fit together. The project studies incident triage rather than autonomous dispatch.", "Sistem memecah video menjadi frame, menjalankan YOLOv8, lalu menampilkan frame dengan dugaan kecelakaan untuk operator. Mock-up pada makalah memperlihatkan hubungan antara deteksi dan pelaporan. Proyek ini mempelajari penyaringan insiden untuk ditinjau operator."),
      ], visual: { diagram: { nodes: [t("CCTV video → extracted frames", "Video CCTV → ekstraksi frame"), t("YOLOv8 candidate accident boxes", "YOLOv8 → kotak dugaan kecelakaan"), t("Frame evidence → operator report", "Bukti frame → laporan operator")], caption: conceptual } } },
      { paragraphs: [
        t("Our best-performing model used 100 epochs and reached 92.44% mAP@50 on the documented evaluation. The project was a Top 20 national finalist at GEMASTIK XVI 2023.", "Model terbaik tim kami menggunakan 100 epoch dan mencapai 92,44% mAP@50 pada evaluasi yang terdokumentasi. Proyek ini merupakan finalis nasional Top 20 GEMASTIK XVI 2023."),
        mapDefinition,
        t("In the paper, parked or closely positioned cars trigger false alarms. A missed accident in a wide intersection view illustrates how distance and scene ambiguity can hide important evidence. The training curves and examples below come from the study.", "Dalam makalah, mobil parkir atau berdekatan memicu alarm palsu. Insiden yang terlewat pada tampilan persimpangan lebar menunjukkan bagaimana jarak dan ambiguitas adegan dapat menyamarkan bukti. Kurva pelatihan dan contoh di bawah berasal dari studi tersebut."),
      ], visual: { evidence: [
        image("road-curves", 776, 388, t("YOLOv8 training and validation curves", "Kurva pelatihan dan validasi YOLOv8"), paper),
        image("road-predictions", 706, 706, t("Grid of road accident predictions from the study", "Kumpulan prediksi kecelakaan dari studi"), paper),
        image("road-false-positive", 520, 294, t("Nearby parked vehicles flagged as a crash", "Kendaraan parkir yang berdekatan ditandai sebagai kecelakaan"), paper),
        image("road-miss", 535, 301, t("Wide intersection scene with a missed accident", "Tampilan persimpangan lebar dengan insiden yang terlewat"), paper),
      ] } },
      { paragraphs: [
        t("I handled YOLOv8 modeling and training for the accident detector. My evaluation work compared training runs and reviewed false positives, including frames where nearby or stationary vehicles were flagged as a crash, and examples of missed accidents in wide CCTV views.", "Saya menangani pemodelan dan pelatihan YOLOv8 untuk detektor kecelakaan. Dalam evaluasi, saya membandingkan hasil pelatihan dan meninjau deteksi keliru, termasuk frame ketika kendaraan berdekatan atau diam ditandai sebagai tabrakan, serta contoh kecelakaan yang terlewat pada tampilan CCTV lebar."),
        t("Our team shared dataset preparation, the CCTV frame-processing and reporting workflow, and manuscript writing. The reported mAP@50 belongs to the team’s best-performing model.", "Tim kami berbagi pekerjaan menyiapkan dataset, memproses frame CCTV dan mengintegrasikan alur pelaporan, serta menulis makalah. mAP@50 yang dilaporkan berasal dari model terbaik tim."),
      ] },
      { paragraphs: [
        t("Validation on images cannot establish how often a continuous camera feed will alert correctly. I would test on held-out cameras and continuous clips, measure per-incident recall, false alerts per camera-hour, and delay to alert, then evaluate whether evidence across consecutive frames can disambiguate a collision.", "Validasi gambar belum menunjukkan seberapa sering rekaman kamera kontinu akan memberi peringatan yang tepat. Saya ingin menguji pada kamera terpisah dan klip kontinu, mengukur recall per insiden, alarm palsu per jam kamera, serta waktu sampai peringatan, lalu mengevaluasi apakah beberapa frame berurutan membantu membedakan tabrakan."),
      ] },
    ]),
  },
};
