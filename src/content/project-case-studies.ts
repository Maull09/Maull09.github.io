import type { LocalizedText } from "./localized-text";
import { aimlCaseStudies } from "./aiml-case-studies";

type ProjectCaseStudy = {
  topic: LocalizedText;
  problem: LocalizedText;
  decisions: LocalizedText;
  limitations: LocalizedText;
  steps: LocalizedText[];
};

export const projectCaseStudies: Record<string, ProjectCaseStudy> = {
  "travel-os": {
    topic: { en: "Flight and hotel reservations", id: "Reservasi penerbangan dan hotel" },
    problem: {
      en: "A trip can combine travel offers whose prices and availability change between browsing and booking. TravelOS gives travelers an editable itinerary and a quote to review, while the reservation service tracks inventory and payment state.",
      id: "Satu perjalanan dapat memuat beberapa penawaran yang harga dan ketersediaannya berubah antara pencarian dan pemesanan. TravelOS memberi pengguna draf perjalanan yang bisa diedit dan rincian harga untuk ditinjau, sementara layanan reservasi melacak stok dan status pembayaran.",
    },
    decisions: {
      en: "The Go service owns the booking state. PostgreSQL persists quotes, inventory holds, and simulated payment results. The default runner uses a PostgreSQL worker, with Temporal available as an alternative for exercising workflow recovery.",
      id: "Layanan Go mengelola status pemesanan. PostgreSQL menyimpan rincian harga, reservasi stok, dan hasil pembayaran simulasi. Runner bawaan memakai worker PostgreSQL, dengan Temporal sebagai opsi untuk menguji pemulihan workflow.",
    },
    limitations: {
      en: "This is a local reservation sandbox. The booking integration checks use simulated suppliers and payment data. The planner works without a model server, with optional Ollama-backed preference extraction. The project documentation leaves live model quality and latency unmeasured.",
      id: "Ini adalah sandbox reservasi lokal. Uji integrasinya memakai pemasok dan data pembayaran simulasi. Perencana dapat berjalan tanpa server model, dengan opsi Ollama untuk membaca preferensi pengguna. Kualitas dan latensi model dalam penggunaan langsung belum diukur dalam dokumentasi.",
    },
    steps: [
      { en: "Search flight and hotel offers", id: "Cari penerbangan dan hotel" },
      { en: "Build a trip draft and review the quote", id: "Susun draf dan tinjau rincian harga" },
      { en: "Approve booking and reserve inventory", id: "Setujui pemesanan dan reservasi stok" },
      { en: "Track simulated payment and booking status", id: "Pantau pembayaran simulasi dan status pemesanan" },
    ],
  },
  "ai-ecommerce": {
    topic: { en: "Fieldwork Supply", id: "Fieldwork Supply" },
    problem: {
      en: "A local-first storefront that connects catalog-grounded shopping assistance with reviewed, transactional checkout.",
      id: "Etalase local-first yang menghubungkan asisten belanja berbasis katalog dengan checkout transaksional yang ditinjau pembeli.",
    },
    decisions: aimlCaseStudies["ai-ecommerce"]!.sections[4].paragraphs[0],
    limitations: aimlCaseStudies["ai-ecommerce"]!.sections[6].paragraphs[0],
    steps: [],
  },
  "road-accident-detection": {
    topic: { en: "GEMASTIK XVI · CCTV incident detection", id: "GEMASTIK XVI · Deteksi insiden CCTV" },
    problem: {
      en: "A GEMASTIK XVI research study applying YOLOv8 to candidate road accidents in CCTV footage.",
      id: "Studi GEMASTIK XVI yang menerapkan YOLOv8 untuk mendeteksi dugaan kecelakaan dalam rekaman CCTV.",
    },
    decisions: aimlCaseStudies["road-accident-detection"]!.sections[1].paragraphs[0],
    limitations: aimlCaseStudies["road-accident-detection"]!.sections[6].paragraphs[0],
    steps: [],
  },
  "wayangwave": {
    "topic": {
      "id": "Simulasi layanan musik dengan struktur data C",
      "en": "A music-service simulation using C data structures"
    },
    "problem": {
      "id": "WayangWave memodelkan perubahan sesi musik melalui perintah terminal. Pengguna perlu dapat memilih lagu, mengatur urutan pemutaran, kembali ke lagu sebelumnya, dan menyimpan playlist untuk sesi berikutnya.",
      "en": "WayangWave models music-session changes through terminal commands. Users need to select songs, reorder playback, return to previous tracks, and save playlists for another session."
    },
    "decisions": {
      "id": "Struktur data mengikuti operasi yang dilayani. Queue menyimpan urutan pemutaran dan stack mendukung riwayat, sedangkan linked list serta array mengelola koleksi playlist. Graph menyediakan representasi relasi follow antarpengguna. Driver ADT memberi titik pengujian untuk operasi dasar sebelum dipakai oleh perintah aplikasi.",
      "en": "Data structures follow the operations they support. A queue stores playback order and a stack supports history, while linked lists and arrays manage playlist collections. A graph represents follow relationships between users. ADT drivers provide test entry points for basic operations before application commands use them."
    },
    "limitations": {
      "id": "Aplikasi menyimulasikan state pemutaran melalui terminal. Fitur ENHANCE memilih rekomendasi lagu secara acak dari penyanyi dan album. Penjelasan hasilnya perlu mengikuti mekanisme acak tersebut. README mencatat anggota tim, sementara pembagian implementasi individu belum dirinci.",
      "en": "The application simulates playback state through a terminal. ENHANCE selects song suggestions randomly from singers and albums. Its results should be interpreted according to that random mechanism. The README lists team members, while individual implementation responsibilities are not detailed."
    },
    "steps": [
      {
        "id": "Perintah pengguna",
        "en": "User command"
      },
      {
        "id": "Operasi ADT dan state sesi",
        "en": "ADT operations and session state"
      },
      {
        "id": "Status, playlist, dan file simpan",
        "en": "Status, playlists, and save files"
      }
    ]
  },
  "michael-vs-lalapan": {
    "topic": {
      "id": "Game Java Swing dengan pemodelan entitas OOP",
      "en": "A Java Swing game with object-oriented entities"
    },
    "problem": {
      "id": "Permainan memerlukan koordinasi pilihan pemain, posisi entitas, sumber daya, serangan, dan kondisi akhir. Pemisahan tanggung jawab membantu menjelaskan bagaimana satu aksi pemain memengaruhi state serta tampilan pada giliran pembaruan berikutnya.",
      "en": "The game coordinates player choices, entity positions, resources, attacks, and end conditions. Separating responsibilities helps explain how a player action affects state and the display on the next update."
    },
    "decisions": {
      "id": "GameEngine menjadwalkan update dan repaint, GameState mengelola kondisi permainan, dan GamePanel merender antarmuka Swing. Hierarki Plant dan Zombie memuat jenis entitas yang berbeda, sementara factory menyediakan jalur pembuatan entitas. Antarmuka Attackable dan Moveable menyatakan kemampuan yang dimiliki objek.",
      "en": "GameEngine schedules updates and repainting, GameState manages game conditions, and GamePanel renders the Swing interface. Plant and Zombie hierarchies represent different entity types, while factories provide creation paths. Attackable and Moveable interfaces express object capabilities."
    },
    "limitations": {
      "id": "Proyek merupakan tugas OOP dengan inspirasi Plants vs. Zombies yang disebutkan pada README. Pembahasan berfokus pada struktur kode dan koordinasi state. Daftar kontributor membuktikan kerja tim lima orang, sementara pembagian tugas per komponen perlu dikonfirmasi untuk atribusi individu.",
      "en": "The project is an OOP assignment whose README cites Plants vs. Zombies as its inspiration. This case study focuses on code structure and state coordination. The contributor list documents a five-member team, while component-level responsibilities need confirmation for individual attribution."
    },
    "steps": [
      {
        "id": "Pilihan pemain dan posisi peta",
        "en": "Player choices and map positions"
      },
      {
        "id": "GameEngine, GameState, dan entitas",
        "en": "GameEngine, GameState, and entities"
      },
      {
        "id": "Repaint Swing dan kondisi akhir",
        "en": "Swing repainting and end conditions"
      }
    ]
  },
  "magic-cube-solver": {
    "topic": {
      "id": "Eksperimen hill climbing pada diagonal magic cube",
      "en": "Hill-climbing experiments on a diagonal magic cube"
    },
    "problem": {
      "id": "Diagonal magic cube menuntut susunan angka yang memenuhi jumlah target pada baris, kolom, tiang, dan diagonal. Ruang susunan yang besar membuat pencarian heuristik relevan untuk mempelajari kemajuan solusi dan kebuntuan pada local optimum.",
      "en": "A diagonal magic cube requires number arrangements that meet target sums across rows, columns, pillars, and diagonals. The large arrangement space makes heuristic search useful for studying solution progress and local-optimum stagnation."
    },
    "decisions": {
      "id": "Steepest ascent menelusuri tetangga untuk memilih perbaikan nilai objektif. Random restart menjalankan kembali pencarian dari susunan acak dan menyimpan kandidat terbaik. Implementasi mencatat durasi, iterasi, state awal/akhir, serta lintasan nilai objektif, sehingga percobaan dapat dianalisis pada beberapa dimensi.",
      "en": "Steepest ascent examines neighbors to select an objective-value improvement. Random restart repeats the search from random arrangements and retains the best candidate. The implementation records duration, iterations, initial and final states, and objective trajectories so experiments can be analyzed along several dimensions."
    },
    "limitations": {
      "id": "Percobaan acak dapat menghasilkan lintasan dan durasi berbeda. Perbandingan algoritma perlu menyertakan fungsi objektif, kondisi awal, jumlah pengulangan, dan anggaran pencarian. Nilai objektif akhir serta waktu eksekusi harus berasal dari hasil percobaan yang tersimpan sebelum dinyatakan sebagai benchmark.",
      "en": "Random trials can produce different trajectories and durations. Algorithm comparisons should include the objective, initial conditions, repetition count, and search budget. Final objective values and execution times should come from recorded runs before being presented as benchmarks."
    },
    "steps": [
      {
        "id": "Susunan kubus awal",
        "en": "Initial cube arrangement"
      },
      {
        "id": "Pencarian tetangga dan restart",
        "en": "Neighborhood search and restarts"
      },
      {
        "id": "Kandidat terbaik dan grafik evaluasi",
        "en": "Best candidate and evaluation plots"
      }
    ]
  },
  "url-shorten": {
    "topic": {
      "id": "Pemendek URL dengan alias, akun, dan counter kunjungan",
      "en": "URL shortening with aliases, accounts, and visit counters"
    },
    "problem": {
      "id": "Pendek menghubungkan alamat panjang dengan kode yang dapat dibagikan. Setelah link dibuat, pengguna akun perlu dapat menemukan, menyalin, dan menghapus link miliknya, sementara penerima membuka tujuan melalui redirect publik.",
      "en": "Pendek maps long addresses to shareable codes. After creating a link, account holders need to find, copy, and delete their own links, while recipients reach destinations through public redirects."
    },
    "decisions": {
      "id": "Alias custom memakai satu INSERT dan primary key database untuk mendeteksi benturan, termasuk permintaan bersamaan. Konflik menghasilkan HTTP 409. Kode otomatis memiliki retry collision. Dashboard menggunakan JWT pengguna dan kebijakan RLS, sedangkan counter kunjungan diperbarui secara atomik sebelum redirect.",
      "en": "Custom aliases use one INSERT and the database primary key to detect collisions, including concurrent requests. Conflicts return HTTP 409. Generated codes have collision retries. The dashboard uses user JWTs and RLS policies, while visit counters are updated atomically before redirecting."
    },
    "limitations": {
      "id": "Counter mencakup pembukaan berulang, bot, dan preview link. Rate limit bekerja per proses dan kembali kosong ketika server restart. README menjelaskan bahwa deployment publik, pemulihan password, dan analitik pengunjung terperinci masih memerlukan pekerjaan lanjutan.",
      "en": "Counters include repeated openings, bots, and link previews. Rate limits operate per process and reset on server restart. The README explains that public deployment, password recovery, and detailed visitor analytics require further work."
    },
    "steps": [
      {
        "id": "URL tujuan dan alias opsional",
        "en": "Destination URL and optional alias"
      },
      {
        "id": "Validasi dan penyimpanan Supabase",
        "en": "Validation and Supabase persistence"
      },
      {
        "id": "Counter atomik dan redirect 302",
        "en": "Atomic counter and 302 redirect"
      }
    ]
  },
  "accivision": {
    "topic": {
      "id": "Pipeline laporan kecelakaan dari foto hingga notifikasi",
      "en": "An accident-reporting pipeline from photo to notification"
    },
    "problem": {
      "id": "Laporan kecelakaan membutuhkan konteks lokasi, deskripsi, dan bukti visual yang dapat dibaca bersama. Accivision menyatukan masukan tersebut dalam form sebelum backend memproses gambar dan menentukan status notifikasi.",
      "en": "Accident reports need location, description, and visual evidence that can be read together. Accivision collects those inputs in a form before the backend processes the image and determines notification status."
    },
    "decisions": {
      "id": "Form mengirim multipart berisi nama wilayah, deskripsi, foto, dan identitas pengguna. Endpoint /process_detection mengunggah gambar ke Cloudinary lalu menjalankan YOLO. Status deteksi ditentukan dari kelas hasil pertama, dan email dikirim ketika kelasnya car-crash. Respons memisahkan status deteksi, hasil email, serta URL foto.",
      "en": "The form sends multipart data containing region names, description, photo, and user identity. The /process_detection endpoint uploads the image to Cloudinary and runs YOLO. Detection status is based on the first result’s class, and email is sent when that class is car-crash. The response separates detection status, email results, and the photo URL."
    },
    "limitations": {
      "id": "Keputusan berdasarkan hasil deteksi pertama perlu diperiksa pada foto dengan beberapa objek. Keberhasilan deteksi, penyimpanan gambar, dan pengiriman email memiliki kemungkinan kegagalan masing-masing. Repository yang ditinjau menyediakan bukti integrasi prototipe, sedangkan klaim akurasi memerlukan dataset dan evaluasi model yang terdokumentasi.",
      "en": "Decisions based on the first detection need inspection on images containing multiple objects. Detection, image storage, and email delivery each have separate failure possibilities. The reviewed repositories provide evidence of prototype integration, while accuracy claims require a documented dataset and model evaluation."
    },
    "steps": [
      {
        "id": "Lokasi, deskripsi, dan foto",
        "en": "Location, description, and photo"
      },
      {
        "id": "Cloudinary dan deteksi YOLO",
        "en": "Cloudinary and YOLO detection"
      },
      {
        "id": "Status laporan dan email",
        "en": "Report status and email"
      }
    ]
  },
  "eyenimal": {
    "topic": {
      "id": "Klasifikasi hewan dari foto",
      "en": "Animal image classification"
    },
    "problem": {
      "id": "EyeNimal membantu pengguna menelusuri kemungkinan kelas hewan dari sebuah foto. Tantangan antarmukanya adalah menyajikan prediksi beserta alternatifnya agar pengguna dapat memeriksa hasil ketika bentuk atau latar gambar ambigu.",
      "en": "EyeNimal helps users explore possible animal classes from a photo. The interface needs to present the prediction alongside alternatives so users can inspect ambiguous shapes or backgrounds."
    },
    "decisions": {
      "id": "Top lima kandidat membuat keluaran klasifikasi lebih mudah ditinjau. Pemisahan Next.js dan FastAPI memberi batas yang jelas antara interaksi unggah foto dan inferensi model Python.",
      "en": "The top five candidates make classification outputs easier to inspect. Separating Next.js and FastAPI creates a clear boundary between photo upload interactions and Python model inference."
    },
    "limitations": {
      "id": "Akurasi validasi EfficientNet-B3 98,38% berasal dari eksperimen Animals10. Model aplikasi memakai YOLO. Dalam laporan, label split train/test dan label hasil validasi berbeda, sehingga angka tersebut perlu dibaca bersama metodologi makalah.",
      "en": "The 98.38% EfficientNet-B3 validation accuracy comes from the Animals10 experiment. The app uses YOLO. The report uses different labels for the train/test split and validation results, so the metric needs to be read alongside the paper’s methodology."
    },
    "steps": [
      {
        "id": "Foto unggahan",
        "en": "Uploaded photo"
      },
      {
        "id": "FastAPI dan YOLO",
        "en": "FastAPI and YOLO"
      },
      {
        "id": "Kelas dan lima kandidat",
        "en": "Class and top five candidates"
      }
    ]
  },
  "battletalk": {
    "topic": {
      "id": "Latihan speaking dengan transkripsi dan LLM",
      "en": "Speaking practice with transcription and an LLM"
    },
    "problem": {
      "id": "BattleTalk menghubungkan praktik berbicara dengan umpan balik setelah sesi. Mode 1v1 dan gamifikasi memberi konteks latihan, sementara jalur suara menyediakan bahan untuk evaluasi percakapan.",
      "en": "BattleTalk connects speaking practice with post-session feedback. Its 1v1 mode and gamification frame the practice activity, while the speech pipeline supplies material for conversation evaluation."
    },
    "decisions": {
      "id": "Whisper menghasilkan representasi teks yang dapat diteruskan ke Qwen2.5 melalui Ollama. Pemisahan ini membuat transkrip menjadi titik pemeriksaan sebelum menilai umpan balik model bahasa.",
      "en": "Whisper produces text that can be passed to Qwen2.5 through Ollama. This separation makes the transcript a useful inspection point before assessing language-model feedback."
    },
    "limitations": {
      "id": "Kesalahan transkripsi dapat memengaruhi penilaian percakapan. Bukti finalis hackathon mendokumentasikan pencapaian tim, sementara validasi kualitas penilaian speaking memerlukan pengujian tersendiri.",
      "en": "Transcription errors can affect conversation scoring. The hackathon result documents the team’s achievement, while scoring quality requires its own evaluation."
    },
    "steps": [
      {
        "id": "Audio latihan",
        "en": "Practice audio"
      },
      {
        "id": "Transkrip Whisper",
        "en": "Whisper transcript"
      },
      {
        "id": "Feedback Qwen2.5",
        "en": "Qwen2.5 feedback"
      }
    ]
  },
  "agrotech": {
    "topic": {
      "id": "Pemantauan lahan dan klasifikasi penyakit tanaman",
      "en": "Field monitoring and plant disease classification"
    },
    "problem": {
      "id": "Agrotech menyatukan kebutuhan membaca kondisi lahan, memeriksa foto tanaman, dan mengakses konsultasi. Pengunjung dapat memahami hubungan data lingkungan dengan pemeriksaan visual tanaman dalam satu PWA.",
      "en": "Agrotech brings together field readings, plant-photo inspection, and consultation. A single PWA connects environmental information with visual plant inspection."
    },
    "decisions": {
      "id": "Sensor dan foto menggunakan jalur masukan berbeda. FastAPI menyediakan endpoint data lahan, sedangkan model PyTorch menangani klasifikasi gambar. Pemisahan ini membantu menjelaskan asal setiap keluaran.",
      "en": "Sensors and photos use different input paths. FastAPI serves field data, while a PyTorch model handles image classification. This makes the origin of each output easier to understand."
    },
    "limitations": {
      "id": "Proyek didokumentasikan sebagai prototipe. Pengujian lapangan perlu mempertimbangkan kualitas sensor, variasi pencahayaan foto, dan kesesuaian kelas penyakit dengan tanaman yang digunakan.",
      "en": "The project is documented as a prototype. Field testing needs to consider sensor quality, photo lighting, and whether the disease classes match the plants being inspected."
    },
    "steps": [
      {
        "id": "Sensor atau foto tanaman",
        "en": "Sensors or plant photos"
      },
      {
        "id": "Endpoint data atau inferensi PyTorch",
        "en": "Data endpoints or PyTorch inference"
      },
      {
        "id": "Pemantauan dan klasifikasi",
        "en": "Monitoring and classification"
      }
    ]
  },
  "flightops-sentinel": {
    "topic": {
      "id": "Prediksi keterlambatan penerbangan pada T−24 jam",
      "en": "Flight delay prediction at T−24 hours"
    },
    "problem": {
      "id": "Pertanyaan sistem ini adalah apakah risiko keterlambatan lebih dari 15 menit bisa diperkirakan sehari sebelum keberangkatan. Waktu prediksi menentukan informasi mana yang sah digunakan sebagai fitur.",
      "en": "The system asks whether departure delays over 15 minutes can be predicted one day in advance. The prediction time determines which information is valid as a feature."
    },
    "decisions": {
      "id": "Pembatasan fitur T−24 jam dan pembagian kronologis menghindari penggunaan informasi masa depan. MLflow menghubungkan eksperimen dengan model, sementara approval memberi titik kendali sebelum model dipakai untuk prediksi.",
      "en": "T−24-hour feature cutoffs and chronological splits avoid using future information. MLflow connects experiments with models, while approval creates a checkpoint before prediction."
    },
    "limitations": {
      "id": "Pada 2.206 penerbangan holdout, ROC-AUC logistic regression 0,4836 berada di bawah baseline riwayat rute 0,5437. Temuan ini mendukung peninjauan fitur dan data sebelum memilih model yang lebih kompleks.",
      "en": "On the 2,206-flight holdout, logistic regression ROC-AUC of 0.4836 falls below the historical-route baseline of 0.5437. This supports reviewing features and data before choosing a more complex model."
    },
    "steps": [
      {
        "id": "Feature mart T−24 jam",
        "en": "T−24-hour feature mart"
      },
      {
        "id": "Evaluasi kronologis dan MLflow",
        "en": "Chronological evaluation and MLflow"
      },
      {
        "id": "Approval lalu batch atau API",
        "en": "Approval then batch or API"
      }
    ]
  },
  "finance-tracker": {
    "topic": {
      "id": "Asisten AI untuk draf transaksi keuangan",
      "en": "AI-assisted financial transaction drafts"
    },
    "problem": {
      "id": "Memasukkan transaksi dari struk melibatkan pembacaan nilai, pengecekan kategori, dan persetujuan pengguna. Finance Tracker menempatkan proses peninjauan di antara ekstraksi struk dan penyimpanan transaksi.",
      "en": "Entering a receipt involves reading amounts, checking categories, and user approval. Finance Tracker places review between receipt extraction and transaction persistence."
    },
    "decisions": {
      "id": "LangGraph mengatur alur asisten, sedangkan PostgreSQL menyimpan data aplikasi. Konfirmasi atomik dan validasi kepemilikan menjaga hubungan draf dengan akun pengguna ketika transaksi disimpan.",
      "en": "LangGraph coordinates the assistant workflow, while PostgreSQL stores application data. Atomic confirmation and ownership validation preserve the relationship between a draft and its user account when saving."
    },
    "limitations": {
      "id": "Ekstraksi struk dapat menghasilkan nilai atau kategori yang perlu dikoreksi. Pengguna meninjau draf sebelum konfirmasi agar data yang disimpan sesuai dengan transaksi yang dimaksud.",
      "en": "Receipt extraction can produce amounts or categories that need correction. Users review the draft before confirmation so the saved data matches the intended transaction."
    },
    "steps": [
      {
        "id": "Struk atau permintaan pengguna",
        "en": "Receipt or user request"
      },
      {
        "id": "Draf dan peninjauan",
        "en": "Draft and review"
      },
      {
        "id": "Konfirmasi transaksi",
        "en": "Transaction confirmation"
      }
    ]
  },
  "fraudsense": {
    "topic": {
      "id": "Dari riset deteksi penipuan suara ke aplikasi percakapan",
      "en": "From voice-fraud research to a conversation app"
    },
    "problem": {
      "id": "Studi ini menguji dua cara membaca indikasi penipuan dalam percakapan bahasa Indonesia. Audio yang sama dapat dianalisis langsung atau ditranskripsikan terlebih dahulu, sehingga titik kegagalan kedua pendekatan berbeda. FraudSense membawa analisis penipuan ke konteks komunikasi. Tantangannya adalah menghubungkan aktivitas percakapan, permintaan analisis, dan notifikasi hasil sehingga pengguna dapat membaca risiko dalam alur aplikasi.",
      "en": "This study examines two ways to identify fraud signals in Indonesian conversations. The same audio can be analyzed directly or transcribed first, creating different failure points. FraudSense brings fraud analysis into a communication workflow. The challenge is connecting conversations, analysis requests, and result notifications so users can inspect risk within the app."
    },
    "decisions": {
      "id": "Qwen2-Audio menerima audio langsung. Jalur Whisper–Sailor2 mengekspos transkrip yang bisa diperiksa. Streamlit menempatkan hasil keduanya berdampingan untuk membantu penelusuran perbedaan prediksi. Socket.IO menangani komunikasi dan notifikasi, WebRTC menghubungkan panggilan, dan layanan vLLM melayani model. Analisis teks memakai debounce untuk menunda permintaan selama teks masih berubah. Laporan teknis dan salindia juga mendokumentasikan eksplorasi Gemini serta rancangan dashboard pemantauan.",
      "en": "Qwen2-Audio consumes audio directly. The Whisper–Sailor2 path exposes an inspectable transcript. Streamlit displays both outputs together to help investigate prediction differences. Socket.IO handles communication and notifications, WebRTC connects calls, and vLLM serves the models. Text analysis uses debouncing to delay requests while text is still changing. The technical report and slides also document Gemini experiments and a monitoring dashboard design."
    },
    "limitations": {
      "id": "Dataset memuat 827 data latih, 103 validasi, dan 104 uji sintetis. F1 99,03% dan 95,19% berlaku pada sampel uji sintetis. Satu kasus audio riil menunjukkan kegagalan ASR dan menjadi alasan untuk menguji kondisi suara lebih beragam. Skor model perlu dibaca bersama konteks percakapan. Hasil penelitian deteksi penipuan memiliki dataset dan protokol evaluasi tersendiri, sehingga evaluasi pengalaman aplikasi perlu dilakukan secara khusus.",
      "en": "The dataset contains 827 training, 103 validation, and 104 synthetic test samples. F1 scores of 99.03% and 95.19% apply to the synthetic test set. One real-audio case revealed ASR failure, motivating evaluation under more varied audio conditions. Model scores need conversation context. The fraud-detection research has its own dataset and evaluation protocol, so application behavior needs a dedicated evaluation."
    },
    "steps": [
      {
        "id": "Teks atau unggahan audio",
        "en": "Text or uploaded audio"
      },
      {
        "id": "Analisis model melalui vLLM",
        "en": "Model analysis through vLLM"
      },
      {
        "id": "MongoDB dan notifikasi Socket.IO",
        "en": "MongoDB and Socket.IO notification"
      }
    ]
  },
  "do-nation": {
    "topic": {
      "id": "Alur kampanye donasi dan aksi sosial",
      "en": "Donation campaigns and social initiatives"
    },
    "problem": {
      "id": "DoNation mengeksplorasi hubungan kampanye, partisipasi, dan dokumentasi aksi sosial. Pengunjung dapat mengikuti perjalanan dari menemukan kampanye hingga melihat riwayat aktivitas.",
      "en": "DoNation explores the relationship between campaigns, participation, and social-initiative documentation. Visitors can follow the journey from campaign discovery to activity history."
    },
    "decisions": {
      "id": "Next.js menyajikan halaman kampanye dan aktivitas. Prisma serta PostgreSQL menyediakan hubungan data yang diperlukan untuk kampanye, riwayat, dan leaderboard partisipasi.",
      "en": "Next.js presents campaign and activity pages. Prisma and PostgreSQL provide the data relationships needed for campaigns, history, and participation leaderboards."
    },
    "limitations": {
      "id": "Proyek mata kuliah ini memodelkan proses crowdfunding. Penilaian kesiapan transaksi nyata memerlukan bukti integrasi pembayaran, rekonsiliasi, dan operasi yang lebih rinci dari materi prototipe.",
      "en": "This course project models crowdfunding workflows. Assessing readiness for real transactions requires evidence about payment integration, reconciliation, and operations beyond the prototype material."
    },
    "steps": [
      {
        "id": "Jelajahi kampanye",
        "en": "Browse campaigns"
      },
      {
        "id": "Halaman donasi atau aksi",
        "en": "Donation or initiative page"
      },
      {
        "id": "Riwayat dan leaderboard",
        "en": "History and leaderboard"
      }
    ]
  },
  "englearn": {
    "topic": {
      "id": "Pembelajaran bahasa Inggris lintas web dan mobile",
      "en": "English learning across web and mobile"
    },
    "problem": {
      "id": "EngLearn menghubungkan materi video, kuis, dan progres agar latihan dapat dilanjutkan. Produk terdiri dari aplikasi web, mobile, dan API yang menyajikan struktur materi yang sama.",
      "en": "EngLearn connects video lessons, quizzes, and progress so practice can be resumed. The product consists of web and mobile apps plus an API serving the same learning structure."
    },
    "decisions": {
      "id": "API Express menjadi penghubung materi dengan antarmuka Next.js dan Expo. Skema Drizzle mengaitkan pelajaran, pilihan jawaban, dan penyelesaian latihan agar progres memiliki struktur yang jelas.",
      "en": "The Express API connects lessons to Next.js and Expo interfaces. The Drizzle schema relates lessons, answer options, and exercise completion to give progress a clear structure."
    },
    "limitations": {
      "id": "Penyelesaian kuis menggambarkan progres aktivitas. Untuk menilai peningkatan kemampuan bahasa, dibutuhkan rancangan evaluasi pembelajaran dengan pengukuran sebelum dan sesudah latihan.",
      "en": "Quiz completion captures activity progress. Measuring language improvement requires a learning evaluation with assessment before and after practice."
    },
    "steps": [
      {
        "id": "Unit dan video",
        "en": "Units and videos"
      },
      {
        "id": "Kuis dan feedback",
        "en": "Quizzes and feedback"
      },
      {
        "id": "Progres melalui API",
        "en": "Progress through the API"
      }
    ]
  },
  "chatdoctor": {
    "topic": {
      "id": "Antarmuka percakapan informasi kesehatan Indonesia",
      "en": "Indonesian health-information chat interface"
    },
    "problem": {
      "id": "ChatDoctor mengeksplorasi akses informasi kesehatan melalui percakapan bahasa Indonesia. Fokus teknisnya adalah menghubungkan konteks chat pada antarmuka dengan layanan generasi respons.",
      "en": "ChatDoctor explores access to health information through Indonesian conversation. Its technical focus is connecting chat context in the interface with a response-generation service."
    },
    "decisions": {
      "id": "Next.js mengirim percakapan ke FastAPI, lalu Transformers menjalankan Sailor2-1B-Chat. Batas layanan tersebut memisahkan penyajian percakapan dari kebutuhan runtime model Python.",
      "en": "Next.js sends conversations to FastAPI, and Transformers runs Sailor2-1B-Chat. The service boundary separates chat presentation from the Python model runtime."
    },
    "limitations": {
      "id": "Status proyek adalah prototipe informasi kesehatan. Kualitas respons memerlukan evaluasi faktual dan tinjauan ahli sebelum dipakai dalam pengambilan keputusan klinis.",
      "en": "The project is a health-information prototype. Response quality requires factual evaluation and expert review before use in clinical decision-making."
    },
    "steps": [
      {
        "id": "Percakapan pengguna",
        "en": "User conversation"
      },
      {
        "id": "FastAPI dan Sailor2",
        "en": "FastAPI and Sailor2"
      },
      {
        "id": "Respons dalam chat",
        "en": "Reply in chat"
      }
    ]
  },
  "roadeye": {
    "topic": {
      "id": "Prototipe pemantauan CCTV dan kondisi lalu lintas",
      "en": "CCTV and traffic-monitoring prototype"
    },
    "problem": {
      "id": "RoadEye menempatkan CCTV, peta, dan laporan kecelakaan dalam satu konteks pemantauan. Pengunjung dapat memahami bagaimana lokasi dan sumber visual membantu peninjauan kejadian.",
      "en": "RoadEye places CCTV, maps, and accident reports in one monitoring context. Visitors can see how location and visual sources support incident review."
    },
    "decisions": {
      "id": "Antarmuka Next.js terhubung dengan backend FastAPI. Rancangan menghubungkan pemantauan visual dengan analisis kepadatan dan anomali, sehingga antarmuka dapat menjadi titik peninjauan operator.",
      "en": "The Next.js interface connects to a FastAPI backend. The design links visual monitoring with density and anomaly analysis, making the interface a potential operator review point."
    },
    "limitations": {
      "id": "Deteksi anomali dan kepadatan termasuk ruang lingkup rancangan. Untuk mengukur kemampuan deteksi, diperlukan data kejadian berlabel dan evaluasi kesalahan pada kondisi kamera yang beragam.",
      "en": "Anomaly and density detection belong to the design scope. Measuring detection capability requires labeled incidents and error analysis across varied camera conditions."
    },
    "steps": [
      {
        "id": "CCTV dan lokasi",
        "en": "CCTV and location"
      },
      {
        "id": "Tampilan peta dan pemantauan",
        "en": "Map and monitoring views"
      },
      {
        "id": "Peninjauan laporan kejadian",
        "en": "Incident report review"
      }
    ]
  },
  "marketplace-recommender": {
    "topic": {
      "id": "Rekomendasi produk dengan TF-IDF dan clustering",
      "en": "Product recommendations with TF-IDF and clustering"
    },
    "problem": {
      "id": "TokoGenZ menggunakan nama produk untuk membantu pembeli menemukan barang serupa dan penjual membaca struktur katalog. Dashboard menambahkan konteks harga, penjualan, dan rating.",
      "en": "TokoGenZ uses product names to help buyers find similar items and sellers understand the catalog. A dashboard adds price, sales, and rating context."
    },
    "decisions": {
      "id": "TF-IDF merepresentasikan istilah pada nama produk, K-Means membentuk 11 cluster, dan NearestNeighbors mengambil tetangga terdekat. Pendekatan ini dapat ditelusuri melalui kemiripan teks produk.",
      "en": "TF-IDF represents product-name terms, K-Means creates 11 clusters, and NearestNeighbors retrieves nearby items. Recommendations can be inspected through product-text similarity."
    },
    "limitations": {
      "id": "Kemiripan nama dipengaruhi ejaan, sinonim, dan istilah katalog. Evaluasi lanjutan dapat menguji relevansi rekomendasi dengan penilaian manusia serta memeriksa produk yang masuk cluster kurang sesuai.",
      "en": "Name similarity depends on spelling, synonyms, and catalog terminology. Further evaluation could use human relevance judgments and inspect products assigned to unsuitable clusters."
    },
    "steps": [
      {
        "id": "Nama produk dan leksikon",
        "en": "Product names and lexicon"
      },
      {
        "id": "TF-IDF lalu cluster dan tetangga",
        "en": "TF-IDF then clusters and neighbors"
      },
      {
        "id": "Rekomendasi dan dashboard",
        "en": "Recommendations and dashboard"
      }
    ]
  },
  "trash-reporting": {
    "topic": {
      "id": "Deteksi sampah untuk pelaporan berbasis lokasi",
      "en": "Trash detection for location-based reporting"
    },
    "problem": {
      "id": "Garbage Report menghubungkan foto sampah dengan laporan yang dapat ditinjau petugas. Lokasi memberi konteks tindakan setelah objek ditemukan pada gambar.",
      "en": "Garbage Report connects trash photos with reports that sanitation staff can review. Location gives actionable context after objects are detected in an image."
    },
    "decisions": {
      "id": "YOLOv8 menghasilkan deteksi objek sebelum laporan disusun. Pemisahan pelatihan, validasi, dan uji membantu membaca kemampuan model pada pembagian data yang telah ditetapkan.",
      "en": "YOLOv8 produces object detections before a report is assembled. Separate training, validation, and test splits help interpret model performance on the defined dataset."
    },
    "limitations": {
      "id": "Makalah mencatat pohon atau batu yang keliru dikenali sebagai sampah serta objek kecil yang terlewat. Nilai mAP50 0,92 perlu dibaca bersama contoh kesalahan tersebut dan ukuran split data.",
      "en": "The paper records trees or rocks mistaken for trash and missed small objects. The mAP50 score of 0.92 should be read alongside those errors and dataset split sizes."
    },
    "steps": [
      {
        "id": "Foto dan lokasi",
        "en": "Photo and location"
      },
      {
        "id": "Deteksi objek YOLOv8",
        "en": "YOLOv8 object detection"
      },
      {
        "id": "Laporan untuk petugas",
        "en": "Report for sanitation staff"
      }
    ]
  },
  "grpo-legal-reasoning": {
    "topic": {
      "id": "Post-training LLM untuk penalaran hukum Indonesia",
      "en": "LLM post-training for Indonesian legal reasoning"
    },
    "problem": {
      "id": "Eksperimen ini mempelajari bagaimana reward dapat mengarahkan jawaban model pada dokumen IndoLaw. Fokusnya mencakup kelengkapan penalaran dan ketepatan rujukan dalam keluaran bahasa Indonesia.",
      "en": "This experiment studies how rewards can guide model answers on IndoLaw documents. It examines reasoning completeness and references in Indonesian outputs."
    },
    "decisions": {
      "id": "LoRA menyesuaikan sebagian parameter Qwen2.5-14B-Instruct. GRPO membandingkan reward beberapa keluaran untuk masukan yang sama, sehingga rancangan reward menjadi bagian penting dari sasaran pelatihan.",
      "en": "LoRA adapts part of Qwen2.5-14B-Instruct’s parameters. GRPO compares rewards across outputs for the same input, making reward design central to the training objective."
    },
    "limitations": {
      "id": "BLEU, ROUGE-L, METEOR, dan BERTScore mengukur aspek kemiripan keluaran. Analisis makalah juga mencatat halusinasi, kesalahan pasal, dan penalaran tidak lengkap yang memerlukan pemeriksaan isi secara langsung.",
      "en": "BLEU, ROUGE-L, METEOR, and BERTScore measure aspects of output similarity. The paper also documents hallucinations, incorrect article references, and incomplete reasoning that require direct content inspection."
    },
    "steps": [
      {
        "id": "Dokumen dan data penalaran",
        "en": "Documents and reasoning data"
      },
      {
        "id": "LoRA dan reward GRPO",
        "en": "LoRA and GRPO rewards"
      },
      {
        "id": "Metrik serta analisis kesalahan",
        "en": "Metrics and error analysis"
      }
    ]
  }
};
