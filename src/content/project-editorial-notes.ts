import type { LocalizedText } from "./localized-text";

type EditorialNotes = {
  workflow: LocalizedText;
  decisions: LocalizedText;
  nextEvaluation: LocalizedText;
};

const text = (en: string, id: string): LocalizedText => ({ en, id });

export const projectEditorialNotes: Partial<Record<string, EditorialNotes>> = {
  "travel-os": {
    workflow: text(
      "The round-trip planner searches flight and hotel offers through MCP. A traveler reviews a proposal, applies it to an editable draft, and can add activities before checkout. Partner workspaces handle catalog, rates, and inventory.",
      "Perencana perjalanan pulang-pergi mencari penawaran penerbangan dan hotel lewat MCP. Pengguna meninjau usulan, memasukkannya ke draf yang bisa diedit, lalu dapat menambahkan aktivitas sebelum checkout. Workspace mitra mengelola katalog, tarif, dan stok.",
    ),
    decisions: text(
      "Quote approval gives the traveler a specific price to review before booking begins. The booking workflow can recover payment results from the simulator ledger. This makes interrupted payment handling and repeated booking submissions testable without calling an external provider.",
      "Persetujuan memberi pengguna rincian harga yang jelas sebelum pemesanan dimulai. Workflow pemesanan dapat mengambil kembali hasil pembayaran dari ledger simulator. Dengan begitu, gangguan pembayaran dan pengiriman ulang permintaan bisa diuji tanpa memanggil penyedia eksternal.",
    ),
    nextEvaluation: text(
      "The next comparison could run the same interrupted-payment and last-unit scenarios against both workflow runners, then check final booking state, inventory consistency, and time to recovery.",
      "Evaluasi berikutnya dapat menjalankan skenario gangguan pembayaran dan perebutan stok terakhir pada kedua runner, lalu memeriksa status akhir pemesanan, konsistensi stok, dan waktu pemulihan.",
    ),
  },
  wayangwave: {
    workflow: text(
      "One way to follow the simulation is to load a saved playlist, queue several songs, change their order, and then step through playback. The queue tracks upcoming songs and the history stack tracks songs already visited. Saving and loading exercise the playlist state across separate sessions.",
      "Alur simulasinya bisa diikuti dengan memuat playlist, mengantrekan beberapa lagu, mengubah urutannya, lalu melangkah maju atau mundur saat pemutaran. Queue menyimpan lagu selanjutnya, sementara stack menyimpan riwayat. Simpan dan muat kembali untuk melihat bagaimana keadaan playlist dibawa ke sesi berikutnya.",
    ),
    decisions: text(
      "The same track can appear in several parts of the program. Each data structure represents a different relationship to that track: its position in a playlist, its place in the playback queue, or its position in history. The ADT drivers make it possible to inspect operations before tracing a whole command sequence.",
      "Satu lagu dapat muncul di beberapa bagian program. Setiap struktur data mewakili hubungan berbeda dengan lagu tersebut, seperti posisi dalam playlist, urutan pemutaran, atau posisi di riwayat. Driver ADT memungkinkan operasi dasar diperiksa sebelum menelusuri rangkaian perintah lengkap.",
    ),
    nextEvaluation: text(
      "A useful follow-up is a set of repeatable terminal scenarios covering an empty queue, moving a track, returning to history, and saving and reloading the resulting playlist. Compare the expected order and state after each command.",
      "Pengujian berikutnya bisa memakai skenario terminal yang dapat diulang, seperti antrean kosong, memindahkan lagu, kembali melalui riwayat, serta menyimpan dan memuat playlist. Urutan dan keadaan yang diharapkan dapat diperiksa setelah setiap perintah.",
    ),
  },
  "michael-vs-lalapan": {
    workflow: text(
      "Follow a placement from the player’s selection and board position to the entity created for that cell. The engine updates movement and attacks, the game state holds the outcome, and the Swing panel paints the result. This gives each visible change a path back to game state.",
      "Ikuti satu aksi penempatan dari pilihan pemain dan posisi papan sampai entitas yang dibuat di petak itu. Engine memperbarui pergerakan dan serangan, game state menyimpan hasilnya, lalu panel Swing menggambar keadaan terbaru. Perubahan di layar bisa ditelusuri kembali ke keadaan permainan.",
    ),
    decisions: text(
      "Factories centralize entity creation. Capability interfaces express which objects can move or attack, while the engine coordinates when those actions run. That makes a rendering issue easier to investigate separately from a mistake in movement or combat rules.",
      "Factory memusatkan pembuatan entitas. Interface kemampuan menyatakan objek mana yang bisa bergerak atau menyerang, sedangkan engine mengatur kapan aksi itu dijalankan. Masalah tampilan bisa ditelusuri terpisah dari kesalahan aturan gerak atau serangan.",
    ),
    nextEvaluation: text(
      "The gameplay checks I would prioritize are invalid or unaffordable placements, overlapping movement and attacks, and the exact update that triggers a win or loss. A fixed board setup would make failures easier to reproduce.",
      "Pengujian yang layak diprioritaskan mencakup penempatan tidak valid atau dengan sumber daya yang kurang, gerakan dan serangan yang terjadi bersamaan, serta update yang memicu menang atau kalah. Keadaan papan yang tetap membantu mereproduksi kegagalan.",
    ),
  },
  "magic-cube-solver": {
    workflow: text(
      "Read an experiment from its initial arrangement through the objective trajectory to its final cube. A flat segment is worth investigating as a possible local optimum. A restart provides another starting point, so its value can be judged from the best objective reached within the overall search budget.",
      "Eksperimen dapat dibaca dari susunan awal, perubahan nilai objektif, hingga susunan akhir. Segmen grafik yang mendatar bisa diperiksa sebagai kemungkinan optimum lokal. Restart memberi titik awal lain, sehingga manfaatnya dapat dinilai dari objektif terbaik dalam seluruh anggaran pencarian.",
    ),
    decisions: text(
      "The original plot on this page shows a stochastic hill-climbing run from the team. My documented implementation contributions were Steepest Ascent and Random Restart Hill-Climbing. Reading the plot alongside the methods helps distinguish a particular trajectory from the behavior of another search strategy.",
      "Grafik asli pada halaman ini menunjukkan satu percobaan stochastic hill climbing dari tim. Kontribusi implementasi saya yang terdokumentasi adalah Steepest Ascent dan Random Restart Hill-Climbing. Membaca grafik bersama metode membantu membedakan satu lintasan pencarian dari perilaku strategi lain.",
    ),
    nextEvaluation: text(
      "For a comparison, use the same objective and evaluation budget for each algorithm, record random seeds, and report distributions of final objective values alongside time and iteration counts.",
      "Untuk membandingkan algoritma, gunakan objektif dan anggaran evaluasi yang sama, catat seed acak, lalu laporkan distribusi nilai objektif akhir bersama waktu dan jumlah iterasi.",
    ),
  },
  "url-shorten": {
    workflow: text(
      "The creation and redirect flows serve different users. An authenticated owner submits a destination and optionally an alias, then manages the resulting link in the dashboard. A recipient only needs the short URL. Resolving it updates the visit counter and sends the visitor to the recorded address.",
      "Pembuatan tautan dan redirect melayani pengguna berbeda. Pemilik yang sudah masuk mengisi tujuan dan alias opsional, lalu mengelola tautan di dashboard. Penerima hanya memerlukan URL pendek. Saat URL dibuka, sistem memperbarui penghitung kunjungan dan mengarahkan pengunjung ke alamat tujuan.",
    ),
    decisions: text(
      "The uniqueness check belongs at persistence because two requests can arrive with the same alias. RLS governs access to the owner’s dashboard records, while the public redirect exposes the destination needed by a visitor. A total counter can illustrate usage, but its value should be read as openings that the server counted.",
      "Pemeriksaan keunikan berada di database karena dua request dapat tiba dengan alias yang sama. RLS mengatur akses ke catatan pemilik di dashboard, sementara redirect publik menyediakan tujuan yang diperlukan pengunjung. Penghitung total dapat menggambarkan penggunaan sebagai jumlah pembukaan yang tercatat di server.",
    ),
    nextEvaluation: text(
      "Useful regression cases include two users requesting one alias, trying to delete another user’s link, and opening a deleted short URL. If analytics are expanded, define how preview requests and repeat visits are counted before comparing usage.",
      "Skenario regresi yang berguna mencakup dua pengguna yang meminta satu alias, percobaan menghapus tautan milik pengguna lain, dan membuka URL yang sudah dihapus. Jika analitik dikembangkan, tetapkan cara menghitung request pratinjau dan kunjungan berulang sebelum membandingkan penggunaan.",
    ),
  },
  accivision: {
    workflow: text(
      "The report starts with three kinds of evidence: where the incident happened, the reporter’s description, and a photo. After the backend processes the submission, the resulting photo URL, detection status, and email outcome answer separate questions about what happened to the report.",
      "Laporan dimulai dari tiga jenis bukti: lokasi kejadian, deskripsi pelapor, dan foto. Setelah backend memproses kiriman, URL foto, status deteksi, dan hasil pengiriman email menjawab pertanyaan berbeda tentang proses laporan.",
    ),
    decisions: text(
      "Using the first detection class to trigger email keeps the prototype rule straightforward. It also makes result order consequential when a photo contains several objects. Retaining detection and notification status separately helps trace whether a missing alert originated in the classifier or the delivery path.",
      "Memakai kelas deteksi pertama sebagai pemicu email membuat aturan prototipe mudah ditelusuri. Urutan hasil kemudian menjadi penting saat foto memuat beberapa objek. Status deteksi dan notifikasi yang terpisah membantu menelusuri apakah peringatan yang hilang berasal dari model atau jalur pengiriman.",
    ),
    nextEvaluation: text(
      "Test reporting with normal traffic, genuine crashes, and multi-object photos. Record detection outcomes separately from upload and email failures so model errors can be diagnosed independently of delivery.",
      "Uji pelaporan dengan lalu lintas normal, kecelakaan, dan foto dengan banyak objek. Catat hasil deteksi terpisah dari kegagalan unggah dan email agar kesalahan model bisa dianalisis secara mandiri.",
    ),
  },
  eyenimal: {
    workflow: text(
      "After a photo is uploaded, the Next.js interface sends it to FastAPI and presents the YOLO result as a leading prediction and alternatives. A close set of candidate scores can guide inspection of the photo, especially when background or framing obscures the animal.",
      "Setelah foto diunggah, antarmuka Next.js mengirimnya ke FastAPI dan menampilkan hasil YOLO sebagai prediksi utama serta alternatifnya. Skor kandidat yang berdekatan membantu pengunjung memeriksa kembali foto, terutama jika latar atau framing menyamarkan hewan.",
    ),
    decisions: text(
      "The comparison in the paper is about the EfficientNet-B3 experiment on Animals10. The running app uses a different inference path. A review of the interface should therefore follow the YOLO predictions, and a review of the research score should follow the paper’s evaluation protocol.",
      "Perbandingan di makalah membahas eksperimen EfficientNet-B3 pada Animals10. Aplikasi menggunakan jalur inferensi berbeda. Peninjauan antarmuka perlu mengikuti prediksi YOLO, sedangkan peninjauan skor riset mengikuti protokol evaluasi makalah.",
    ),
    nextEvaluation: text(
      "Evaluate the deployed model on a labeled set that includes ambiguous and out-of-scope photos. Compare top-one and top-five results and record which classes are commonly confused before deciding how scores should be presented.",
      "Evaluasi model aplikasi memakai foto berlabel yang mencakup gambar ambigu dan di luar cakupan kelas. Bandingkan hasil top-one dan top-five serta catat kelas yang sering tertukar sebelum menentukan cara menyajikan skor.",
    ),
  },
  battletalk: {
    workflow: text(
      "The practice session supplies the audio. Whisper converts speech to text, and Qwen2.5 through Ollama uses that transcript to generate feedback. The game layer frames the activity, while the transcript makes it possible to see what material the language model actually reviewed.",
      "Sesi latihan menghasilkan audio. Whisper mengubah ucapan menjadi teks, lalu Qwen2.5 melalui Ollama menggunakan transkrip itu untuk menyusun umpan balik. Lapisan permainan membingkai aktivitas, sementara transkrip menunjukkan materi yang benar-benar ditinjau model bahasa.",
    ),
    decisions: text(
      "A weak score can originate in two places: the transcript can misrepresent the speaker, or the model can interpret a faithful transcript poorly. Keeping speech recognition and feedback separate provides a way to investigate those failures individually.",
      "Skor yang kurang tepat dapat berawal dari dua tempat: transkrip keliru menangkap ucapan, atau model keliru menilai transkrip yang sudah tepat. Pemisahan pengenalan ucapan dan umpan balik memungkinkan masing-masing kegagalan diperiksa.",
    ),
    nextEvaluation: text(
      "Have reviewers score short recordings against a shared rubric. Compare the feedback produced from a verified transcript with feedback from an automatic transcript to isolate the effect of recognition errors.",
      "Minta penilai memberi skor pada rekaman pendek dengan rubrik yang sama. Bandingkan umpan balik dari transkrip terverifikasi dengan transkrip otomatis untuk melihat pengaruh kesalahan pengenalan ucapan.",
    ),
  },
  agrotech: {
    workflow: text(
      "The PWA offers one place to inspect field readings and submit a photo for disease classification. FastAPI serves the readings and the image model produces its own result. The two views offer different evidence about a plant’s condition.",
      "PWA menyediakan satu tempat untuk memeriksa pembacaan lapangan dan mengunggah foto untuk klasifikasi penyakit. FastAPI menyajikan data pembacaan dan model gambar menghasilkan prediksinya sendiri. Kedua tampilan memberi bukti berbeda tentang kondisi tanaman.",
    ),
    decisions: text(
      "A field sensor describes a measurement at its source, while the classifier inspects visual features in a submitted image. Keeping those paths distinct allows the interface to show which evidence is available and helps trace errors to a reading or a photo.",
      "Sensor lapangan menggambarkan pengukuran pada sumbernya, sedangkan classifier memeriksa ciri visual pada gambar yang diunggah. Jalur yang terpisah membantu antarmuka menunjukkan bukti yang tersedia dan menelusuri kesalahan ke pembacaan atau foto.",
    ),
    nextEvaluation: text(
      "For a field trial, check sensor readings against a reference and evaluate photos across lighting, backgrounds, and plant varieties. Treat the monitoring interface and disease output as separate evaluation tasks.",
      "Untuk uji lapangan, bandingkan pembacaan sensor dengan alat referensi dan evaluasi foto dengan pencahayaan, latar, serta varietas berbeda. Evaluasi antarmuka pemantauan dan keluaran diagnosis sebagai tugas yang terpisah.",
    ),
  },
  "flightops-sentinel": {
    workflow: text(
      "Follow a flight from the feature mart to an experiment run. The feature record represents what is known 24 hours before departure. Chronological evaluation compares candidate models with the route-history baseline, and MLflow records the runs before the model approval checkpoint.",
      "Alur satu penerbangan dapat ditelusuri dari feature mart sampai eksperimen. Catatan fitur mewakili informasi yang tersedia 24 jam sebelum keberangkatan. Evaluasi kronologis membandingkan model kandidat dengan baseline histori rute, dan MLflow mencatat eksperimen sebelum tahap persetujuan model.",
    ),
    decisions: text(
      "The most important output of this experiment was the baseline comparison. Since the logistic model ranked holdout examples worse than route history, the next iteration should investigate feature availability and time shifts before choosing a larger model. The serving pipeline and predictive quality can be assessed independently.",
      "Keluaran terpenting dari eksperimen ini adalah perbandingan baseline. Karena model logistik mengurutkan contoh holdout lebih buruk daripada histori rute, iterasi berikutnya sebaiknya memeriksa ketersediaan fitur dan perubahan data antarperiode sebelum memilih model lebih besar. Pipeline serving dan kualitas prediksi bisa dievaluasi terpisah.",
    ),
    nextEvaluation: text(
      "Recheck the features against the T−24 cutoff, compare several chronological holdouts, and break results down by route and season. Keep route history in the evaluation so improvements can be judged against an interpretable reference.",
      "Periksa ulang fitur terhadap batas T−24, bandingkan beberapa holdout kronologis, dan uraikan hasil per rute serta musim. Pertahankan histori rute dalam evaluasi agar perbaikan dapat dinilai dengan acuan yang mudah dipahami.",
    ),
  },
  "do-nation": {
    workflow: text(
      "The prototype offers two related journeys. A visitor can browse a campaign and reach its donation page, or explore a social initiative and follow participation and activity updates. The leaderboard presents participation as another view of the recorded initiative data.",
      "Prototipe memiliki dua alur yang berkaitan. Pengunjung dapat menelusuri kampanye hingga halaman donasi, atau membuka inisiatif sosial dan mengikuti partisipasi serta pembaruan kegiatan. Leaderboard menyajikan partisipasi dari data inisiatif yang tercatat.",
    ),
    decisions: text(
      "The schema needs to preserve the difference between a campaign and the records that describe activity around it. Prisma connects those relationships to PostgreSQL, while Next.js presents campaign discovery, detail, and history as different views of the same product.",
      "Skema perlu membedakan kampanye dengan catatan aktivitas di sekitarnya. Prisma menghubungkan relasi tersebut ke PostgreSQL, sementara Next.js menampilkan penelusuran, detail, dan riwayat sebagai tampilan berbeda dalam satu produk.",
    ),
    nextEvaluation: text(
      "A follow-up usability check could ask participants to find a campaign, identify who is organizing it, and trace its activity history. A real donation workflow would also need reconciliation, failure recovery, and audit trails.",
      "Uji kegunaan berikutnya dapat meminta peserta mencari kampanye, mengidentifikasi penyelenggaranya, dan menelusuri riwayat kegiatan. Alur donasi nyata juga membutuhkan rekonsiliasi, pemulihan kegagalan, dan jejak audit.",
    ),
  },
  englearn: {
    workflow: text(
      "A learner opens a unit, watches a lesson, completes a multiple-choice exercise, and sees progress. Next.js and Expo provide the web and mobile entry points, and Express supplies the lesson and exercise structure used in both interfaces.",
      "Pelajar membuka unit, menonton materi, mengerjakan latihan pilihan ganda, lalu melihat progres. Next.js dan Expo menyediakan akses web dan mobile, sementara Express menyajikan struktur pelajaran dan latihan yang digunakan kedua antarmuka.",
    ),
    decisions: text(
      "The lesson, answer options, and completion records are separate concepts in the Drizzle schema. This lets an interface show a lesson before it has been completed and derive progress from recorded exercises. The three repositories represent distinct parts of one product.",
      "Pelajaran, pilihan jawaban, dan penyelesaian dicatat sebagai konsep terpisah pada skema Drizzle. Antarmuka dapat menampilkan materi sebelum selesai dikerjakan dan mengambil progres dari catatan latihan. Tiga repositori mewakili bagian berbeda dari satu produk.",
    ),
    nextEvaluation: text(
      "An end-to-end check could follow the same unit across web and mobile, compare validation of quiz answers, and confirm how progress behaves after retrying a completed lesson. Learning outcomes would need a separate assessment.",
      "Uji end-to-end dapat menelusuri unit yang sama di web dan mobile, membandingkan validasi jawaban, dan memeriksa progres setelah pelajaran yang sudah selesai diulang. Hasil belajar membutuhkan penilaian terpisah.",
    ),
  },
  chatdoctor: {
    workflow: text(
      "A user enters an Indonesian question in the chat. The web interface passes the conversation to FastAPI, where Sailor2-1B-Chat generates a reply through Transformers. The case study documents this integration as a competition prototype.",
      "Pengguna memasukkan pertanyaan berbahasa Indonesia di chat. Antarmuka web meneruskan percakapan ke FastAPI, lalu Sailor2-1B-Chat menghasilkan balasan melalui Transformers. Studi kasus ini mendokumentasikan integrasi tersebut sebagai prototipe kompetisi.",
    ),
    decisions: text(
      "Separating the interface from inference means the conversation UI can be examined independently of the Python model runtime. It also provides a clear place to evaluate whether conversation context reaches the model and whether the returned answer is shown correctly.",
      "Pemisahan antarmuka dan inferensi memungkinkan UI percakapan diperiksa terpisah dari runtime model Python. Batas ini juga memberi tempat yang jelas untuk mengecek apakah konteks percakapan sampai ke model dan apakah balasan ditampilkan dengan benar.",
    ),
    nextEvaluation: text(
      "Future evaluation would use an expert-reviewed set of Indonesian questions and assess factual grounding, uncertainty, and whether the app directs urgent or out-of-scope questions to appropriate help.",
      "Evaluasi lanjutan dapat memakai kumpulan pertanyaan bahasa Indonesia yang ditinjau ahli, lalu menilai dasar faktual, penyampaian ketidakpastian, dan apakah pertanyaan mendesak atau di luar cakupan diarahkan ke bantuan yang sesuai.",
    ),
  },
  roadeye: {
    workflow: text(
      "The prototype brings camera views, a map, and incident reports into a shared monitoring view. An operator can start from the location of a report and use the CCTV context to understand what evidence is available.",
      "Prototipe membawa tampilan kamera, peta, dan laporan insiden ke satu tampilan pemantauan. Operator dapat mulai dari lokasi laporan dan menggunakan konteks CCTV untuk memahami bukti yang tersedia.",
    ),
    decisions: text(
      "The original dashboard image demonstrates the monitoring interface. The reviewed detection code has a temporary return path, so the dashboard is evidence of the workflow design. The separate GEMASTIK accident study is where the documented YOLOv8 experiment and its metrics belong.",
      "Gambar dashboard asli memperlihatkan antarmuka pemantauan. Kode deteksi yang ditinjau memiliki jalur keluaran sementara, sehingga dashboard menjadi bukti rancangan alur. Eksperimen YOLOv8 beserta metriknya dibahas di halaman terpisah untuk riset kecelakaan GEMASTIK.",
    ),
    nextEvaluation: text(
      "Test whether reviewers can locate the relevant camera and read the incident context from a report. Evaluate any future detection pipeline separately on labeled footage from several cameras.",
      "Uji apakah peninjau dapat menemukan kamera yang relevan dan memahami konteks insiden dari laporan. Evaluasi pipeline deteksi lanjutan secara terpisah menggunakan rekaman berlabel dari beberapa kamera.",
    ),
  },
  "marketplace-recommender": {
    workflow: text(
      "A product title becomes a TF-IDF vector, which supports grouping the catalog and retrieving nearby titles. The presentation’s seller dashboard then gives a separate view of price, sales, and ratings to help contextualize products in the catalog.",
      "Judul produk diubah menjadi vektor TF-IDF untuk membantu pengelompokan katalog dan pencarian judul terdekat. Dashboard penjual pada presentasi menyediakan tampilan terpisah tentang harga, penjualan, dan penilaian untuk memahami konteks produk.",
    ),
    decisions: text(
      "K-Means and nearest-neighbor retrieval answer different questions. The clusters summarize recurring groups of product names, while nearby vectors suggest comparable individual items. Inspecting the original names helps explain why a recommendation was retrieved.",
      "K-Means dan pencarian nearest neighbor menjawab pertanyaan berbeda. Cluster merangkum kelompok pola nama produk, sedangkan vektor terdekat menyarankan produk individual yang mirip. Memeriksa nama asli membantu menjelaskan mengapa rekomendasi tertentu muncul.",
    ),
    nextEvaluation: text(
      "Build a small relevance set with equivalent products, spelling variations, and misleadingly similar titles. Review the nearest results and examples near cluster boundaries before drawing conclusions about recommendation quality.",
      "Buat kumpulan penilaian relevansi dengan produk setara, variasi ejaan, dan judul yang tampak mirip tetapi berbeda. Tinjau hasil terdekat dan contoh di batas cluster sebelum menyimpulkan kualitas rekomendasi.",
    ),
  },
  "grpo-legal-reasoning": {
    workflow: text(
      "The experiment starts with Indonesian legal documents and prepared reasoning examples. The LoRA-adapted model generates candidate answers, which GRPO compares using reward signals. The outputs can then be inspected for missing reasoning or references that do not match the source.",
      "Eksperimen dimulai dari dokumen hukum Indonesia dan contoh penalaran yang disiapkan. Model yang diadaptasi dengan LoRA menghasilkan kandidat jawaban, lalu GRPO membandingkannya dengan sinyal reward. Keluaran dapat diperiksa untuk menemukan penalaran yang terlewat atau rujukan yang tidak sesuai sumber.",
    ),
    decisions: text(
      "A similarity score can move independently of citation correctness. For example, an answer can match the wording of a reference and still cite the wrong article. I would read overlap metrics together with qualitative inspection of the reasoning and legal references.",
      "Skor kemiripan dapat berubah secara terpisah dari ketepatan rujukan. Misalnya, jawaban bisa mirip secara redaksi tetapi menyebut pasal yang salah. Metrik kemiripan perlu dibaca bersama pemeriksaan kualitatif atas alur penalaran dan rujukan hukum.",
    ),
    nextEvaluation: text(
      "Before claiming a gain from post-training, compare the base and adapted models on a fixed held-out set, keep prompts and generation settings comparable, and score citation accuracy separately from wording similarity.",
      "Sebelum menyimpulkan peningkatan dari post-training, bandingkan model dasar dan hasil adaptasi pada data holdout yang tetap. Gunakan prompt dan pengaturan generasi yang sebanding, lalu nilai ketepatan rujukan secara terpisah dari kemiripan teks.",
    ),
  },
};
