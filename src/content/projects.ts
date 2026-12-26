import type { LocalizedText } from "./localized-text";
import type { DocumentUrl } from "./document-url";
import { aimlCaseStudies } from "./aiml-case-studies";

export type Project = {
  id: string;
  title: string;
  year: string | null;
  lastCommit: { date: string; url: string } | null;
  category: LocalizedText;
  description: LocalizedText;
  workflow: LocalizedText;
  contribution: LocalizedText;
  context: LocalizedText;
  technologies: string[];
  links: { label: LocalizedText; href: DocumentUrl }[];
  image?: {
    src: string;
    width: number;
    height: number;
    alt: LocalizedText;
    caption?: LocalizedText;
    credit?: { label: string; href: DocumentUrl };
    kind?: "logo";
  };
  architecture?: string[];
};

export const projects: Project[] = [
  {
    "id": "wayangwave",
    "image": {
      "src": "/images/projects/wayangwave-cover.webp",
      "width": 1200,
      "height": 800,
      "alt": {
        "id": "Komposisi editorial: foto headphone dengan alur playlist, antrean, dan riwayat WayangWave",
        "en": "Editorial composition: headphones with WayangWave playlist, queue, and history flow"
      },
      "caption": {
        "id": "Foto stok, diedit.",
        "en": "Edited stock photo."
      },
      "credit": {
        "label": "Laurent Jollet / Unsplash",
        "href": "https://unsplash.com/photos/black-and-gray-headphones-on-macbook-pro-btSph6zI4do"
      }
    },
    "title": "WayangWave",
    "category": {
      "id": "Struktur data · Proyek tim",
      "en": "Data structures · Team project"
    },
    "description": {
      "id": "Simulasi layanan musik berbasis terminal dalam C, dengan katalog lagu, playlist, antrean pemutaran, riwayat, dan relasi antarpengguna.",
      "en": "A terminal-based music-service simulation in C, with a song catalog, playlists, playback queue, history, and user relationships."
    },
    "workflow": {
      "id": "Perintah terminal mengubah state lagu, antrean, dan playlist. Queue mengatur lagu berikutnya, stack menyimpan riwayat, sedangkan graph merepresentasikan relasi pengguna. SAVE dan LOAD menyimpan serta memuat sesi dari file.",
      "en": "Terminal commands update song, queue, and playlist state. A queue manages upcoming songs, a stack tracks history, and a graph represents user relationships. SAVE and LOAD persist and restore sessions from files."
    },
    "contribution": {
      "id": "Berkolaborasi sebagai anggota tim enam orang pada tugas besar IF2111 Algoritma dan Struktur Data STI. Implementasi tim mencakup ADT dalam C, pemrosesan perintah, dan penyimpanan state aplikasi.",
      "en": "Collaborated in a six-member team for the IF2111 Algorithms and Data Structures course project. The team implementation covers C abstract data types, command processing, and application-state persistence."
    },
    "context": {
      "id": "Mencakup perintah musik, pengelolaan playlist, akun, follow/unfollow, dan driver pengujian ADT. Laporan tugas menjelaskan implementasi sistem.",
      "en": "Includes music commands, playlist management, accounts, follow/unfollow, and ADT test drivers. A course report explains the system implementation."
    },
    "technologies": [
      "C",
      "Queue",
      "Stack",
      "Linked list",
      "Graph",
      "Make"
    ],
    "links": [
      {
        "label": {
          "id": "Lihat kode",
          "en": "View code"
        },
        "href": "https://github.com/Maull09/wayangwave"
      },
      {
        "label": {
          "id": "Laporan proyek",
          "en": "Project report"
        },
        "href": "https://github.com/Maull09/wayangwave/blob/master/docs/IF2111_TB_03_07.pdf"
      }
    ],
    "year": null,
    "lastCommit": {
      "date": "2023-11-24T02:57:49Z",
      "url": "https://github.com/Maull09/wayangwave/commit/61cf90d2968f5566b05292d1cb8466667254e3b7"
    }
  },
  {
    "id": "michael-vs-lalapan",
    "image": {
      "src": "/images/projects/michael-vs-lalapan-cover.webp",
      "width": 1200,
      "height": 800,
      "alt": {
        "id": "Diagram konseptual papan permainan, entitas, game state, dan GameEngine Michael vs Lalapan",
        "en": "Conceptual diagram of the Michael vs Lalapan game board, entities, game state, and GameEngine"
      },
      "caption": {
        "id": "Diagram konseptual.",
        "en": "Conceptual diagram."
      },
      "credit": {
        "label": "Phosphor Icons (MIT)",
        "href": "https://github.com/phosphor-icons/react/blob/master/LICENSE"
      }
    },
    "title": "Michael vs Lalapan",
    "category": {
      "id": "Game engineering · Proyek tim",
      "en": "Game engineering · Team project"
    },
    "description": {
      "id": "Game strategi pertahanan berbasis Java dan Swing untuk tugas OOP, terinspirasi Plants vs. Zombies. Permainan mencakup pemilihan tanaman, gelombang musuh, pengelolaan sumber daya, dan kondisi menang atau kalah.",
      "en": "A Java and Swing defense-strategy game for an OOP course, inspired by Plants vs. Zombies. It includes plant selection, enemy waves, resource management, and win or lose states."
    },
    "workflow": {
      "id": "Pemilihan pemain masuk ke state permainan. GameEngine menjadwalkan pembaruan state dan repaint antarmuka, sementara kelas tanaman, zombie, dan proyektil menjalankan perilaku masing-masing pada peta.",
      "en": "Player selections update game state. GameEngine schedules state updates and interface repainting, while plant, zombie, and projectile classes provide their respective behavior on the map."
    },
    "contribution": {
      "id": "Berkolaborasi dalam tim lima orang pada tugas besar IF2212 Pemrograman Berorientasi Objek STI. Nama pemilik tercatat pada daftar kontributor proyek Java dengan antarmuka Swing.",
      "en": "Collaborated in a five-member team for the IF2212 Object-Oriented Programming course project. The owner is listed among contributors to the Java application with a Swing interface."
    },
    "context": {
      "id": "Struktur kode memisahkan engine, state, antarmuka, entitas, dan pengelola peta. PlantFactory dan ZombieFactory menangani pembuatan jenis entitas permainan.",
      "en": "The code separates the engine, state, interface, entities, and map management. PlantFactory and ZombieFactory create game entity types."
    },
    "technologies": [
      "Java",
      "Swing",
      "OOP",
      "Factory pattern"
    ],
    "links": [
      {
        "label": {
          "id": "Lihat kode",
          "en": "View code"
        },
        "href": "https://github.com/Maull09/michael-vs-lalapan"
      },
      {
        "label": {
          "id": "Game engine",
          "en": "Game engine"
        },
        "href": "https://github.com/Maull09/michael-vs-lalapan/blob/master/src/main/java/data/GameEngine.java"
      }
    ],
    "year": null,
    "lastCommit": {
      "date": "2024-05-24T14:56:07Z",
      "url": "https://github.com/Maull09/michael-vs-lalapan/commit/ea95a343a1a444a70d3277b4204cb3ae0b2c2a39"
    }
  },
  {
    "id": "magic-cube-solver",
    "image": {
      "src": "/images/projects/magic-cube-experiment.png",
      "width": 1000,
      "height": 500,
      "alt": {
        "id": "Grafik Stochastic Hill Climbing pada Magic Cube Solver: nilai fungsi objektif menurun selama 1.000 iterasi",
        "en": "Stochastic Hill Climbing chart for Magic Cube Solver: objective function values decrease over 1,000 iterations"
      },
      "caption": {
        "id": "Grafik eksperimen Stochastic Hill Climbing dari repository tim.",
        "en": "Stochastic Hill Climbing experiment chart from the team repository."
      }
    },
    "title": "Magic Cube Solver",
    "category": {
      "id": "Search & optimization · Proyek tim",
      "en": "Search & optimization · Team project"
    },
    "description": {
      "id": "Eksperimen penyelesaian diagonal magic cube dengan variasi hill climbing, simulated annealing, dan genetic algorithm. Program mencatat nilai objektif, iterasi, serta durasi pencarian.",
      "en": "A diagonal magic cube solving experiment using hill-climbing variants, simulated annealing, and a genetic algorithm. The program records objective values, iterations, and search duration."
    },
    "workflow": {
      "id": "Susunan kubus awal dievaluasi dan diubah melalui pencarian tetangga. Random restart mengulang steepest ascent dari susunan acak, menyimpan hasil terbaik, dan menghasilkan grafik nilai objektif setiap percobaan.",
      "en": "An initial cube arrangement is evaluated and updated through neighborhood search. Random restart repeats steepest ascent from random arrangements, retains the best result, and plots objective values for each run."
    },
    "contribution": {
      "id": "Mengimplementasikan Steepest Ascent Hill-Climbing dan Random Restart Hill-Climbing dalam tim empat orang untuk proyek IF3070 Dasar Inteligensi Artifisial.",
      "en": "Implemented Steepest Ascent Hill-Climbing and Random Restart Hill-Climbing in a four-member team for the IF3070 Introduction to Artificial Intelligence project."
    },
    "context": {
      "id": "Random restart menyimpan state awal/akhir, durasi, jumlah iterasi, dan nilai objektif tiap restart. Grafik membantu membaca kemajuan pencarian dan perbedaan antarpercobaan.",
      "en": "Random restart records initial and final states, duration, iteration counts, and objective values for each restart. Plots show search progress and differences across runs."
    },
    "technologies": [
      "Python",
      "Matplotlib",
      "Hill climbing",
      "Simulated annealing",
      "Genetic algorithm"
    ],
    "links": [
      {
        "label": {
          "id": "Lihat kode",
          "en": "View code"
        },
        "href": "https://github.com/Maull09/magic-cube-solver"
      },
      {
        "label": {
          "id": "Implementasi random restart",
          "en": "Random restart implementation"
        },
        "href": "https://github.com/Maull09/magic-cube-solver/blob/main/src/algorithms/random_restart_hill_climbing.py"
      }
    ],
    "year": null,
    "lastCommit": {
      "date": "2024-11-11T15:04:47Z",
      "url": "https://github.com/Maull09/magic-cube-solver/commit/7476e918a38595916a2aa0d74ecf530e712f114c"
    }
  },
  {
    "id": "url-shorten",
    "image": {
      "src": "/images/projects/url-shorten-cover.webp",
      "width": 1200,
      "height": 800,
      "alt": {
        "id": "Diagram URL panjang menjadi alias pendek melalui PostgreSQL dan redirect HTTP 302 pada Pendek",
        "en": "Diagram of a long URL becoming a short alias through PostgreSQL and an HTTP 302 redirect in Pendek"
      },
      "caption": {
        "id": "Diagram konseptual.",
        "en": "Conceptual diagram."
      },
      "credit": {
        "label": "Phosphor Icons (MIT)",
        "href": "https://github.com/phosphor-icons/react/blob/master/LICENSE"
      }
    },
    "title": "Pendek",
    "category": {
      "id": "Full-stack engineering · URL shortener",
      "en": "Full-stack engineering · URL shortener"
    },
    "description": {
      "id": "Pemendek URL dengan kode otomatis atau alias custom, akun pengguna, dashboard pribadi, dan penghitung kunjungan. Antarmuka Next.js tersedia dalam bahasa Indonesia dan Inggris.",
      "en": "A URL shortener with generated codes or custom aliases, user accounts, a personal dashboard, and visit counters. The Next.js interface supports Indonesian and English."
    },
    "workflow": {
      "id": "Form memvalidasi URL dan alias sebelum menyimpannya di Supabase. Link publik pada /s/KODE mencatat kunjungan lalu mengarahkan pengunjung dengan HTTP 302. Dashboard menggunakan identitas pengguna untuk mengelola link miliknya.",
      "en": "The form validates URLs and aliases before saving them in Supabase. Public /s/CODE links record a visit and redirect with HTTP 302. The dashboard uses the user’s identity to manage their own links."
    },
    "contribution": {
      "id": "Implementasi mencakup Next.js App Router, autentikasi Supabase, migrasi PostgreSQL, pengelolaan link per akun, dan terjemahan ID/EN. Repository memuat tes untuk alur link, autentikasi, validasi, dan rate limit.",
      "en": "The implementation covers Next.js App Router, Supabase authentication, PostgreSQL migrations, per-account link management, and ID/EN translations. The repository includes tests for links, authentication, validation, and rate limiting."
    },
    "context": {
      "id": "Alias custom yang bentrok menghasilkan HTTP 409. Counter menghitung pembukaan link berulang, termasuk bot dan preview. Versi belajar memakai rate limit per proses.",
      "en": "Conflicting custom aliases return HTTP 409. Counters include repeated visits, bots, and link previews. The learning version uses per-process rate limiting."
    },
    "technologies": [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS"
    ],
    "links": [
      {
        "label": {
          "id": "Lihat kode",
          "en": "View code"
        },
        "href": "https://github.com/Maull09/url-shorten"
      },
      {
        "label": {
          "id": "Arsitektur aplikasi",
          "en": "Application architecture"
        },
        "href": "https://github.com/Maull09/url-shorten/blob/main/docs/ARCHITECTURE.md"
      }
    ],
    "year": null,
    "lastCommit": {
      "date": "2026-10-13T09:39:07Z",
      "url": "https://github.com/Maull09/url-shorten/commit/9f1a805fe2d50a94465692f5b1f39f8b40c2c42a"
    }
  },
  {
    "id": "accivision",
    "image": {
      "src": "/images/projects/accivision-cover.webp",
      "width": 1200,
      "height": 800,
      "alt": {
        "id": "Diagram Accivision dari unggahan foto dan lokasi menuju deteksi YOLO dan notifikasi laporan",
        "en": "Accivision diagram from uploaded photo and location to YOLO detection and reporting notifications"
      },
      "caption": {
        "id": "Diagram konseptual.",
        "en": "Conceptual diagram."
      },
      "credit": {
        "label": "Phosphor Icons (MIT)",
        "href": "https://github.com/phosphor-icons/react/blob/master/LICENSE"
      }
    },
    "title": "Accivision",
    "category": {
      "id": "Computer vision · Prototipe pelaporan",
      "en": "Computer vision · Reporting prototype"
    },
    "description": {
      "id": "Prototipe pelaporan kecelakaan dengan form lokasi, deskripsi, dan unggahan foto. Aplikasi web Next.js terhubung ke layanan FastAPI untuk deteksi YOLO dan notifikasi email.",
      "en": "An accident-reporting prototype with location fields, descriptions, and photo uploads. The Next.js web app connects to FastAPI for YOLO detection and email notifications."
    },
    "workflow": {
      "id": "Form mengirim lokasi, deskripsi, foto, dan ID pengguna. Backend mengunggah foto ke Cloudinary, menjalankan deteksi, lalu mengirim email ketika hasil teratas berkelas car-crash. Respons mencakup status deteksi, status email, dan URL gambar.",
      "en": "The form sends location, description, photo, and user ID. The backend uploads the photo to Cloudinary, runs detection, and sends email when the first result has the car-crash class. The response includes detection status, email status, and the image URL."
    },
    "contribution": {
      "id": "Repository web dan API menghubungkan form pelaporan dengan layanan pemrosesan gambar. Implementasinya mencakup konversi pilihan wilayah menjadi nama lokasi, unggahan multipart, serta respons hasil deteksi dan email.",
      "en": "The web and API repositories connect a reporting form with image processing. The implementation converts region selections into place names, sends multipart uploads, and returns detection and email results."
    },
    "context": {
      "id": "Dua repository membentuk satu alur laporan. Kode backend memperlihatkan integrasi penyimpanan gambar, inferensi, dan pengiriman notifikasi untuk prototipe.",
      "en": "Two repositories form one reporting workflow. The backend code demonstrates image storage, inference, and notification integration for the prototype."
    },
    "technologies": [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "Python",
      "YOLO",
      "Cloudinary"
    ],
    "links": [
      {
        "label": {
          "id": "Kode web",
          "en": "Web code"
        },
        "href": "https://github.com/Maull09/accivision"
      },
      {
        "label": {
          "id": "Kode API",
          "en": "API code"
        },
        "href": "https://github.com/Maull09/accivision-api"
      }
    ],
    "year": null,
    "lastCommit": {
      "date": "2024-12-20T05:40:20Z",
      "url": "https://github.com/Maull09/accivision/commit/d72917a64f8b4a8e1810d63fbe50db7ff7a8493d"
    }
  },
  {
    "id": "eyenimal",
    workflow: {
      id: "Foto dari antarmuka Next.js dikirim ke FastAPI untuk diklasifikasikan dengan YOLO. Hasilnya menampilkan lima kandidat sehingga pengguna bisa melihat alternatif ketika dua kelas mendapat skor yang berdekatan. Eksperimen EfficientNet-B3 menggunakan Animals10 dan dievaluasi terpisah dari alur inferensi aplikasi.",
      en: "The Next.js interface sends the uploaded photo to FastAPI for YOLO classification. Showing five candidates lets users see alternatives when class scores are close. The EfficientNet-B3 experiment used Animals10 and was evaluated separately from the app’s inference workflow.",
    },
    lastCommit: {"date":"2025-06-04T00:34:58Z","url":"https://github.com/Maull09/eyenimal/commit/d8007b969446699cf7cec2187f8f00734f7561b0"},
    year: "2025",
    "title": "EyeNimal",
    "category": {
      "id": "Computer vision · Proyek tim",
      "en": "Computer vision · Team project"
    },
    "description": {
      "id": "Aplikasi klasifikasi hewan dari foto yang diunggah. Antarmuka Next.js terhubung ke FastAPI untuk inferensi model YOLO, lalu menampilkan kelas prediksi, confidence, dan lima kandidat teratas.",
      "en": "An animal-classification app for uploaded photos. A Next.js interface connects to FastAPI for YOLO model inference, displaying the predicted class, confidence, and five leading candidates."
    },
    "context": {
      "id": "EfficientNet-B3 mencapai akurasi validasi 98,38% pada eksperimen Animals10. Aplikasi memakai model YOLO untuk menampilkan kelas, confidence, dan lima prediksi teratas.",
      "en": "EfficientNet-B3 reached 98.38% validation accuracy in the Animals10 experiment. The app uses a YOLO model to show the class, confidence, and top five predictions."
    },
    "technologies": [
      "Next.js",
      "FastAPI",
      "YOLO",
      "Python"
    ],
    "image": {
      "src": "/images/projects/eyenimal-banner.webp",
      "width": 1600,
      "height": 470,
      "alt": {
        "id": "Banner asli EyeNimal dengan tampilan unggah foto dan hasil klasifikasi hewan",
        "en": "Original EyeNimal banner showing photo upload and animal-classification screens"
      }
    },
    "contribution": {
      "id": "Berkolaborasi dalam tim tiga anggota untuk aplikasi klasifikasi hewan. Sistem menghubungkan antarmuka unggah foto, notebook pelatihan, dan layanan inferensi Python.",
      "en": "Collaborated in a three-member team on an animal-classification app. The system connects a photo-upload interface, training notebooks, and a Python inference service."
    },
    "links": [
      {
        "label": {
          "id": "Lihat kode",
          "en": "View code"
        },
        "href": "https://github.com/Maull09/eyenimal"
      },
      {
        "label": {
          "id": "Baca makalah",
          "en": "Read paper"
        },
        "href": "/documents/papers/animal-species-classification.pdf"
      }
    ]
  },
  {
    "id": "battletalk",
    workflow: {
      id: "Dalam sesi latihan, audio ucapan diubah menjadi teks oleh Whisper. Qwen2.5 yang dijalankan melalui Ollama menggunakan transkrip itu untuk memberi penilaian dan umpan balik, sehingga peserta bisa meninjau hasil latihan setelah berbicara.",
      en: "During practice, Whisper turns speech audio into text. Qwen2.5 runs through Ollama and uses the transcript to generate a score and feedback that learners can review after speaking.",
    },
    lastCommit: {"date":"2025-05-14T15:55:48Z","url":"https://github.com/Maull09/battletalk/commit/d11410ef17a6a166fbc5ee22d04e86584e59d281"},
    year: "2025",
    "title": "BattleTalk",
    "category": {
      "id": "Voice & LLM · Proyek tim",
      "en": "Voice & LLM · Team project"
    },
    "description": {
      "id": "Platform latihan berbicara bahasa Inggris dengan mode battle 1v1, gamifikasi, dan feedback AI. Layanan Python memakai Whisper untuk transkripsi serta Qwen2.5 melalui Ollama untuk feedback dan penilaian percakapan.",
      "en": "An English-speaking practice platform with 1v1 battles, gamification, and AI feedback. Its Python service uses Whisper for transcription and Qwen2.5 through Ollama for conversational feedback and scoring."
    },
    "context": {
      "id": "Tim AIce Cream meraih Top 10 Finalist FindIT UGM Hackathon 2025 dengan BattleTalk.",
      "en": "The AIce Cream team reached the Top 10 at the FindIT UGM Hackathon 2025 with BattleTalk."
    },
    "technologies": [
      "React",
      "FastAPI",
      "Whisper",
      "Qwen2.5",
      "Supabase"
    ],
    "image": {
      "src": "/images/projects/battletalk-banner.webp",
      "width": 1500,
      "height": 844,
      "alt": {
        "id": "Banner asli BattleTalk dengan layar latihan speaking berbasis AI",
        "en": "Original BattleTalk banner showing its AI speaking-practice interface"
      }
    },
    "contribution": {
      "id": "Membangun BattleTalk bersama tim AIce Cream untuk FindIT UGM Hackathon. Menggabungkan latihan speaking, transkripsi suara, dan feedback LLM dalam alur aplikasi.",
      "en": "Built BattleTalk with the AIce Cream team for the FindIT UGM Hackathon. The application combines speaking practice, speech transcription, and LLM feedback."
    },
    "links": [
      {
        "label": {
          "id": "Lihat kode",
          "en": "View code"
        },
        "href": "https://github.com/Maull09/battletalk"
      },
      {
        "label": {
          "id": "Lihat dokumentasi",
          "en": "View documentation"
        },
        "href": "https://github.com/Maull09/battletalk/blob/main/docs/user_flow.png"
      }
    ]
  },
  {
    "id": "agrotech",
    workflow: {
      id: "Data sensor dan foto tanaman mengikuti dua alur. Aplikasi mengambil pembacaan sensor dari endpoint FastAPI untuk memantau kondisi lahan, sedangkan foto diteruskan ke model PyTorch untuk klasifikasi penyakit. Konsultasi AI tersedia sebagai fitur tambahan di aplikasi yang sama.",
      en: "Sensor readings and plant photos follow two paths. The app fetches readings from FastAPI endpoints to monitor field conditions, while plant photos go to a PyTorch model for disease classification. AI consultation is available in the same app.",
    },
    lastCommit: {"date":"2025-06-03T02:26:43Z","url":"https://github.com/Maull09/agrotech/commit/7e25d33022cd86f50a581e4df0cf9cb5012323b5"},
    year: null,
    "title": "Agrotech",
    "category": {
      "id": "Applied AI & IoT · Proyek tim",
      "en": "Applied AI & IoT · Team project"
    },
    "description": {
      "id": "PWA untuk pemantauan pertanian yang menggabungkan data sensor lahan, klasifikasi penyakit tanaman dari gambar, dan konsultasi AI. Backend FastAPI memuat inferensi PyTorch serta endpoint sensor dan data komoditas.",
      "en": "A farm-monitoring PWA combining field-sensor data, image-based plant-disease classification, and AI consultation. Its FastAPI backend includes PyTorch inference and endpoints for sensor and commodity data."
    },
    "context": {
      "id": "Prototipe AI dan IoT yang menghubungkan klasifikasi penyakit tanaman, data sensor lahan, dan konsultasi dalam satu aplikasi.",
      "en": "An AI and IoT prototype connecting plant-disease classification, field-sensor data, and consultation in one app."
    },
    "technologies": [
      "Next.js",
      "FastAPI",
      "PyTorch",
      "IoT"
    ],
    "image": {
      "src": "/images/projects/agrotech-banner.webp",
      "width": 1600,
      "height": 470,
      "alt": {
        "id": "Banner asli Agrotech dengan layar pemantauan lahan dan diagnosis penyakit tanaman",
        "en": "Original Agrotech banner showing field-monitoring and plant-disease diagnosis screens"
      }
    },
    "contribution": {
      "id": "Berkolaborasi dalam tim empat anggota untuk menyatukan monitoring lahan, diagnosis tanaman, dan konsultasi dalam aplikasi web.",
      "en": "Collaborated in a four-member team to combine field monitoring, plant diagnosis, and consultation in a web app."
    },
    "links": [
      {
        "label": {
          "id": "Lihat kode",
          "en": "View code"
        },
        "href": "https://github.com/Maull09/agrotech"
      }
    ]
  },
  {
    "id": "flightops-sentinel",
    "image": {
      "src": "/images/projects/flightops-sentinel-cover.webp",
      "width": 1200,
      "height": 800,
      "alt": {
        "id": "Foto bandara yang ditata dengan alur data penerbangan, pemrosesan, dan monitoring FlightOps Sentinel",
        "en": "Airport photo composed with flight data, processing, and monitoring flow for FlightOps Sentinel"
      },
      "caption": {
        "id": "Foto stok, diedit.",
        "en": "Edited stock photo."
      },
      "credit": {
        "label": "Lukas Souza / Unsplash",
        "href": "https://unsplash.com/photos/airplanes-on-the-runway-tARVxRwzMg0"
      }
    },
    workflow: {
      id: "Feature mart PostgreSQL membatasi masukan pada data yang tersedia 24 jam sebelum jadwal keberangkatan. Pembagian data secara kronologis meniru prediksi pada penerbangan mendatang. Pada holdout, tingkat keterlambatan historis per rute mengungguli logistic regression dan menjadi acuan untuk eksperimen berikutnya.",
      en: "The PostgreSQL feature mart limits inputs to data available 24 hours before scheduled departure. Chronological splits mimic prediction on future flights. Historical route delay rates outperformed logistic regression on the holdout, providing a benchmark for further experiments.",
    },
    lastCommit: {"date":"2026-10-02T03:34:12Z","url":"https://github.com/Maull09/flightops-sentinel/commit/64d0da7af355ec2433141740cd90e833fa537f85"},
    year: null,
    "title": "FlightOps Sentinel",
    "category": {
      "id": "ML systems · Platform lokal",
      "en": "ML systems · Local platform"
    },
    "description": {
      "id": "Sistem ML end-to-end untuk memprediksi risiko keberangkatan terlambat lebih dari 15 menit, pada T−24 jam. Pipeline memakai feature mart PostgreSQL, evaluasi kronologis, MLflow, Airflow, dan layanan prediksi FastAPI.",
      "en": "An end-to-end ML system predicting departure delays over 15 minutes at T−24 hours. The pipeline uses a PostgreSQL feature mart, chronological evaluation, MLflow, Airflow, and a FastAPI prediction service."
    },
    "context": {
      "id": "Pada holdout 2.206 penerbangan, logistic regression mencatat ROC-AUC 0,4836 dan historical route delay rate 0,5437. Platform berjalan lokal dengan pelacakan eksperimen, lineage, dan persetujuan model.",
      "en": "On a 2,206-flight holdout, logistic regression scored ROC-AUC 0.4836 and historical route delay rate scored 0.5437. The platform runs locally with experiment tracking, lineage, and model approval."
    },
    "technologies": [
      "Python",
      "PostgreSQL",
      "MLflow",
      "Airflow",
      "FastAPI",
      "Docker"
    ],
    "architecture": [
      "PostgreSQL",
      "T−24h features",
      "Training & evaluation",
      "MLflow registry",
      "Batch / FastAPI"
    ],
    "contribution": {
      "id": "Mengembangkan pipeline data dan layanan prediksi dengan batas waktu fitur untuk mencegah leakage, lineage eksperimen, approval model, dan deployment lokal berbasis Docker.",
      "en": "Developed the data pipeline and prediction service with feature cutoffs to prevent leakage, experiment lineage, model approval, and Docker-based local deployment."
    },
    "links": [
      {
        "label": {
          "id": "Lihat kode",
          "en": "View code"
        },
        "href": "https://github.com/Maull09/flightops-sentinel"
      },
      {
        "label": {
          "id": "Lihat dokumentasi",
          "en": "View documentation"
        },
        "href": "https://github.com/Maull09/flightops-sentinel/blob/main/docs/baseline-results.md"
      }
    ]
  },
  {
    "id": "finance-tracker",
    workflow: {
      id: "Pengguna dapat mengunggah struk untuk menyiapkan draf transaksi, lalu meninjau draf sebelum mengonfirmasi. LangGraph mengatur langkah asisten, sementara penyimpanan di PostgreSQL dilakukan saat konfirmasi dengan pengecekan kepemilikan data dan penulisan atomik.",
      en: "Users can upload a receipt to prepare a transaction draft and review it before confirming. LangGraph coordinates the assistant steps. At confirmation, the app checks data ownership and writes the transaction atomically in PostgreSQL.",
    },
    lastCommit: {"date":"2026-12-07T19:14:37Z","url":"https://github.com/Maull09/finance-tracker/commit/d7a0b05a9de9508aea7aa9a7df599b868615f4c3"},
    year: "2026",
    "title": "Finance Tracker",
    "category": {
      "id": "AI product engineering · Proyek pribadi",
      "en": "AI product engineering · Personal project"
    },
    "description": {
      "id": "Aplikasi keuangan pribadi untuk akun, transaksi, anggaran, dan tujuan finansial, dengan asisten AI serta ekstraksi struk menjadi draf transaksi.",
      "en": "A personal-finance app for accounts, transactions, budgets, and financial goals, with an AI assistant and receipt extraction into transaction drafts."
    },
    "contribution": {
      "id": "Mengembangkan aplikasi Next.js dengan PostgreSQL dan Drizzle, serta orkestrasi LangChain dan LangGraph melalui Ollama. Asisten menyiapkan draf dan aplikasi menyimpan transaksi setelah pengguna mengonfirmasi.",
      "en": "Built a Next.js app with PostgreSQL and Drizzle, plus LangChain and LangGraph orchestration through Ollama. The assistant prepares drafts and the application saves transactions after user confirmation."
    },
    "context": {
      "id": "Menyimpan riwayat percakapan, memvalidasi kepemilikan data, dan mengonfirmasi transaksi secara atomik. Screenshot menampilkan akun serta transaksi demo.",
      "en": "Saves conversation history, validates data ownership, and confirms transactions atomically. The screenshot shows demo accounts and transactions."
    },
    "technologies": [
      "Next.js",
      "TypeScript",
      "LangGraph",
      "Ollama",
      "PostgreSQL",
      "Supabase",
      "React",
      "Drizzle",
      "LangChain",
      "Redis",
      "BullMQ"
    ],
    "links": [
      {
        "label": {
          "id": "Lihat kode",
          "en": "View code"
        },
        "href": "https://github.com/Maull09/finance-tracker"
      },
      {
        "label": {
          "id": "Alur asisten AI",
          "en": "AI assistant workflow"
        },
        "href": "https://github.com/Maull09/finance-tracker/blob/main/docs/ai-assistant.md"
      }
    ],
    "image": {
      "src": "/images/projects/finance-tracker-dashboard.webp",
      "width": 1600,
      "height": 1000,
      "alt": {
        "id": "Dashboard Finance Tracker dengan ringkasan keuangan dari data demo",
        "en": "Finance Tracker dashboard displaying financial summaries from demo data"
      }
    }
  },
  {
    id: "fraudsense",
    "image": {
      "src": "/images/projects/fraudsense-cover.webp",
      "width": 1200,
      "height": 800,
      "alt": {
        "id": "Diagram panggilan video, analisis risiko, dan umpan balik FraudSense dengan WebRTC, Socket.IO, dan MongoDB",
        "en": "FraudSense diagram of video calls, risk analysis, and live feedback with WebRTC, Socket.IO, and MongoDB"
      },
      "caption": {
        "id": "Diagram konseptual.",
        "en": "Conceptual diagram."
      },
      "credit": {
        "label": "Phosphor Icons (MIT)",
        "href": "https://github.com/phosphor-icons/react/blob/master/LICENSE"
      }
    },
    workflow: {
      id: "WebRTC menghubungkan panggilan video antarpengguna. Layanan analisis menerima teks setelah jeda singkat atau menerima unggahan audio, lalu meminta prediksi dari layanan model. Skor risiko disimpan di MongoDB dan hasilnya dikirim ke antarmuka melalui Socket.IO.",
      en: "WebRTC connects video calls between users. The analysis service receives text after a short debounce or accepts an audio upload, then requests a model prediction. Risk scores are stored in MongoDB and results are sent to the interface through Socket.IO.",
    },
    lastCommit: {"date":"2025-08-08T04:07:17Z","url":"https://github.com/Maull09/FraudSense/commit/4f18286579667c83888a38b577c6684c5a60a57e"},
    year: "2025",
    title: "FraudSense",
    category: { id: "Riset ML & aplikasi AI · Proyek tim", en: "ML research & AI application · Team project" },
    description: {
      id: "Proyek deteksi risiko penipuan dalam percakapan berbahasa Indonesia, mulai dari riset klasifikasi audio dan transkrip hingga prototipe aplikasi chat dan panggilan video.",
      en: "An Indonesian conversation fraud-risk project spanning audio and transcript classification research and a chat and video-call prototype."
    },
    contribution: {
      id: "Mengembangkan FraudSense bersama tim eyay enjinir dan ikut menulis studi perbandingan Qwen2-Audio dengan Whisper–Sailor2. Riset mencakup dialog sintetis, Azure TTS, dan fine-tuning QLoRA.",
      en: "Developed FraudSense with the eyay enjinir team and co-authored the study comparing Qwen2-Audio with Whisper–Sailor2. The research uses synthetic dialogues, Azure TTS, and QLoRA fine-tuning."
    },
    context: {
      id: "Tim eyay enjinir masuk Top 10 RISTEK Datathon UI 2025. Pada 104 sampel uji sintetis, Whisper–Sailor2 meraih F1 99,03% dan Qwen2-Audio 95,19%. Pengujian audio riil dibahas terpisah dalam makalah.",
      en: "The eyay enjinir team reached the Top 10 at RISTEK Datathon UI 2025. On 104 synthetic test samples, Whisper–Sailor2 scored 99.03% F1 and Qwen2-Audio scored 95.19%. The paper discusses real-audio testing separately."
    },
    technologies: ["Python", "Streamlit", "Whisper", "QLoRA", "Azure TTS", "React", "Express", "Socket.IO", "WebRTC", "MongoDB", "vLLM", "Sailor2", "Qwen2-Audio"],
    links: [
      { label: { id: "Repo riset ML tim", en: "Team ML research repository" }, href: "https://github.com/notintocompsci/Fraud-Detection" },
      { label: { id: "Repo frontend & backend tim", en: "Team frontend & backend repository" }, href: "https://github.com/notintocompsci/FraudSense" },
      { label: { id: "Baca makalah", en: "Read paper" }, href: "/documents/papers/indonesian-voice-fraud.pdf" },
      { label: { id: "Laporan teknis", en: "Technical report" }, href: "/documents/projects/fraudsense-technical-report.pdf" },
      { label: { id: "Salindia presentasi", en: "Presentation slides" }, href: "/documents/projects/fraudsense-presentation.pdf" },
      { label: { id: "Bukti finalis", en: "Finalist certificate" }, href: "/documents/certificates/ristek-datathon-team-2025.png" }
    ]
  },
  {
    id: "do-nation",
    workflow: {
      id: "Pengunjung dapat menelusuri kampanye dan membuka halaman donasi. Untuk aksi sosial, prototipe juga menyediakan alur partisipasi, dokumentasi kegiatan, dan leaderboard. Next.js menangani antarmuka, sementara Prisma menghubungkan aplikasi dengan data kampanye dan aktivitas di PostgreSQL.",
      en: "Visitors can browse campaigns and open a donation page. For social initiatives, the prototype also supports participation, activity documentation, and a leaderboard. Next.js handles the interface, and Prisma connects the app to campaign and activity data in PostgreSQL.",
    },
    lastCommit: {"date":"2024-12-20T14:39:26Z","url":"https://github.com/Maull09/do-nation/commit/c94bfc92a10290363499736d1984d31ef9802356"},
    year: null,
    title: "DoNation",
    category: { id: "Web engineering · Proyek tim", en: "Web engineering · Team project" },
    description: {
      id: "Prototipe crowdfunding yang menggabungkan kampanye donasi dan aksi sosial. Pengguna dapat melihat kampanye, membuka halaman donasi, mengikuti aksi, serta melihat riwayat dan leaderboard.",
      en: "A crowdfunding prototype combining donation campaigns and social initiatives. Users can explore campaigns, open donation pages, join initiatives, and view their history and leaderboards."
    },
    contribution: {
      id: "Berkolaborasi dalam tim empat anggota untuk membangun prototipe layanan crowdfunding pada mata kuliah II3120 Layanan Sistem Teknologi Informasi. Aplikasi memakai Next.js dan TypeScript, dengan Prisma serta PostgreSQL untuk data kampanye dan aktivitas.",
      en: "Collaborated in a four-member team on a crowdfunding service prototype for the II3120 Information Technology Services course. The app uses Next.js and TypeScript, with Prisma and PostgreSQL for campaign and activity data."
    },
    context: {
      id: "Proyek kuliah yang mengeksplorasi proses bisnis crowdfunding melalui kampanye donasi, dokumentasi aksi sosial, dan leaderboard partisipasi.",
      en: "A course project exploring crowdfunding business processes through donation campaigns, social-initiative documentation, and participation leaderboards."
    },
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
    image: {
      src: "/images/projects/do-nation-banner.webp", width: 1600, height: 470,
      alt: { id: "Banner asli DoNation dengan halaman kampanye, donasi, aksi sosial, dan leaderboard", en: "Original DoNation banner showing campaign, donation, social-initiative, and leaderboard pages" }
    },
    links: [
      { label: { id: "Lihat kode", en: "View code" }, href: "https://github.com/Maull09/do-nation" }
    ]
  },
  {
    id: "englearn",
    "image": {
      "src": "/images/projects/englearn-cover.webp",
      "width": 1200,
      "height": 800,
      "alt": {
        "id": "Foto buku yang ditata dengan alur unit belajar, video, dan kuis EngLearn",
        "en": "Book photo composed with EngLearn study units, video lessons, and quiz flow"
      },
      "caption": {
        "id": "Foto stok, diedit.",
        "en": "Edited stock photo."
      },
      "credit": {
        "label": "Annie Spratt / Unsplash",
        "href": "https://unsplash.com/photos/selective-focus-photography-of-opened-book-IQrPWwuTf5M"
      }
    },
    workflow: {
      id: "Alur belajar bergerak dari unit ke video dan kuis. Aplikasi web dan mobile memakai API Express untuk mengambil materi dan menyimpan progres. Kuis memberi umpan balik atas pilihan jawaban dan memungkinkan pengguna melanjutkan latihan yang belum selesai.",
      en: "Learners move from a study unit to a video and quiz. The web and mobile apps use the Express API to fetch lessons and save progress. Quizzes give feedback on selected answers and let learners resume unfinished exercises.",
    },
    lastCommit: {"date":"2025-01-17T15:06:32Z","url":"https://github.com/Maull09/englearn-mobile/commit/076ae58db21552e0dab6a467828f7a6503c389f3"},
    year: null,
    title: "EngLearn",
    category: { id: "Web & mobile engineering · Pembelajaran bahasa", en: "Web & mobile engineering · Language learning" },
    description: {
      id: "Platform belajar bahasa Inggris dengan unit materi, pelajaran video, kuis pilihan ganda, dan progres belajar. Tersedia antarmuka web Next.js serta aplikasi mobile React Native dan Expo.",
      en: "An English-learning platform with study units, video lessons, multiple-choice quizzes, and learning progress. It includes a Next.js web interface and a React Native and Expo mobile app."
    },
    contribution: {
      id: "Mengembangkan antarmuka web, aplikasi mobile, dan API Express untuk unit, pelajaran, autentikasi, serta progres pengguna. Skema PostgreSQL dengan Drizzle menghubungkan materi, pilihan jawaban, dan status penyelesaian latihan.",
      en: "Developed the web interface, mobile app, and Express API for units, lessons, authentication, and user progress. A PostgreSQL schema built with Drizzle connects lessons, answer options, and exercise-completion status."
    },
    context: {
      id: "Tiga repository membentuk satu produk: web, mobile, dan API. Kuis memberi feedback jawaban, melanjutkan latihan yang belum selesai, dan menyimpan progres pelajaran.",
      en: "Three repositories form one product: web, mobile, and API. Quizzes provide answer feedback, resume unfinished exercises, and save lesson progress."
    },
    technologies: ["Next.js", "React Native", "Expo", "Express", "TypeScript", "Drizzle", "PostgreSQL"],
    links: [
      { label: { id: "Kode web", en: "Web code" }, href: "https://github.com/Maull09/englearn-web" },
      { label: { id: "Kode mobile", en: "Mobile code" }, href: "https://github.com/Maull09/englearn-mobile" },
      { label: { id: "Kode API", en: "API code" }, href: "https://github.com/Maull09/englearn-api" }
    ]
  },
  {
    "id": "chatdoctor",
    workflow: {
      id: "Antarmuka Next.js mengirim percakapan ke FastAPI. Layanan Python menjalankan Sailor2-1B-Chat melalui Hugging Face Transformers, lalu mengirim respons kembali ke antarmuka chat. Alur ini mendemonstrasikan percakapan informasi kesehatan berbahasa Indonesia dalam prototipe lomba.",
      en: "The Next.js interface sends the conversation to FastAPI. The Python service runs Sailor2-1B-Chat through Hugging Face Transformers and returns its reply to the chat interface. This workflow demonstrates Indonesian-language health-information conversations in the competition prototype.",
    },
    lastCommit: {"date":"2024-12-09T09:45:18Z","url":"https://github.com/ValentinoTriadi/STEIKedokteran/commit/8fa0cb439e1f966f900775f068d7e8be9381db82"},
    year: "2024",
    "title": "ChatDoctor",
    "category": {
      "id": "LLM application · Proyek tim",
      "en": "LLM application · Team project"
    },
    "description": {
      "id": "Prototipe chatbot informasi kesehatan berbahasa Indonesia dengan antarmuka chat dan layanan inferensi Python.",
      "en": "An Indonesian-language health-information chatbot prototype with a chat interface and Python inference service."
    },
    "contribution": {
      "id": "Mengembangkan ChatDoctor bersama Tim STEI Kedokteran untuk Data Science National Tournament 2024. Antarmuka Next.js mengirim percakapan ke API FastAPI; Sailor2-1B-Chat menghasilkan respons melalui Hugging Face Transformers untuk percakapan informasi kesehatan berbahasa Indonesia.",
      "en": "Built ChatDoctor with Tim STEI Kedokteran for the Data Science National Tournament 2024. The Next.js interface sends conversations to a FastAPI endpoint; Sailor2-1B-Chat generates Indonesian health-information responses through Hugging Face Transformers."
    },
    "context": {
      "id": "Top 10 Finalist Data Science National Tournament 2024 dengan prototipe percakapan informasi kesehatan berbasis LLM.",
      "en": "A Top 10 Finalist at the Data Science National Tournament 2024 with an LLM health-information conversation prototype."
    },
    "technologies": [
      "Next.js",
      "Python",
      "Hugging Face",
      "Sailor2",
      "FastAPI"
    ],
    "links": [
      {
        "label": {
          "id": "Lihat kode",
          "en": "View code"
        },
        "href": "https://github.com/ValentinoTriadi/STEIKedokteran"
      }
    ],
    "image": {
      "src": "/images/projects/chatdoctor-logo.webp",
      "width": 500,
      "height": 500,
      "alt": {
        "id": "Logo asli ChatDoctor berbentuk hati dan stetoskop",
        "en": "Original ChatDoctor heart and stethoscope logo"
      },
      "kind": "logo"
    }
  },
  {
    "id": "roadeye",
    workflow: {
      id: "Antarmuka mengelompokkan tampilan CCTV, peta, dan laporan kecelakaan untuk membantu peninjauan kondisi lalu lintas. Di sisi teknis, aplikasi memakai Next.js dan FastAPI. Deteksi anomali dan analisis kepadatan merupakan bagian dari rancangan prototipe.",
      en: "The interface brings CCTV views, a map, and accident reports together for traffic review. The app uses Next.js and FastAPI. Anomaly detection and traffic-density analysis are part of the prototype design.",
    },
    lastCommit: {"date":"2024-01-18T16:40:07Z","url":"https://github.com/ValentinoTriadi/RoadEye/commit/dd11eaff31cb5fe4576179b7ce97ecb4d2dd6bca"},
    year: "2024",
    "title": "RoadEye",
    "category": {
      "id": "Computer vision · Prototipe tim",
      "en": "Computer vision · Team prototype"
    },
    "description": {
      "id": "Prototipe pemantauan lalu lintas yang menggabungkan tampilan CCTV, peta, dan laporan kecelakaan. Rancangannya mencakup pendeteksian anomali serta analisis kepadatan lalu lintas.",
      "en": "A traffic-monitoring prototype combining CCTV views, a map, and accident reports. Its design includes anomaly detection and traffic-density analysis."
    },
    "contribution": {
      "id": "Membangun RoadEye bersama tim M2VR untuk GDSC Hackfest Indonesia. Aplikasi menggabungkan antarmuka Next.js dengan backend Python dan FastAPI.",
      "en": "Built RoadEye with the M2VR team for GDSC Hackfest Indonesia. The app combines a Next.js interface with a Python and FastAPI backend."
    },
    "context": {
      "id": "Top 20 Teams GDSC Hackfest Indonesia 2024 dengan prototipe pemantauan lalu lintas.",
      "en": "A Top 20 team at GDSC Hackfest Indonesia 2024 with a traffic-monitoring prototype."
    },
    "technologies": [
      "Next.js",
      "FastAPI",
      "Python",
      "PostgreSQL"
    ],
    "links": [
      {
        "label": {
          "id": "Lihat kode",
          "en": "View code"
        },
        "href": "https://github.com/ValentinoTriadi/RoadEye"
      }
    ],
    "image": {
      "src": "/images/projects/roadeye-dashboard.webp",
      "width": 1600,
      "height": 1000,
      "alt": {
        "id": "Screenshot asli RoadEye menampilkan pemantauan CCTV dan peta lalu lintas",
        "en": "Original RoadEye screenshot showing CCTV monitoring and a traffic map"
      }
    }
  },
  {
    "id": "marketplace-recommender",
    workflow: {
      id: "Nama produk diolah dengan leksikon dan direpresentasikan sebagai vektor TF-IDF. K-Means mengelompokkan katalog, sementara NearestNeighbors mencari produk dengan nama serupa. Dashboard Tableau membantu penjual meninjau distribusi harga, penjualan, dan rating.",
      en: "Product names are processed with a lexicon and represented as TF-IDF vectors. K-Means groups catalog items, and NearestNeighbors retrieves products with similar names. A Tableau dashboard lets sellers explore prices, sales, and ratings.",
    },
    lastCommit: null,
    year: "2024",
    "title": "Marketplace Recommender System",
    "category": {
      "id": "Data mining · Proyek tim",
      "en": "Data mining · Team project"
    },
    "description": {
      "id": "Solusi untuk TokoGenZ yang mengelompokkan produk, merekomendasikan barang serupa, dan membantu penjual membaca kategori, harga, penjualan, serta rating melalui dashboard Tableau.",
      "en": "A TokoGenZ solution that groups products, recommends similar items, and helps sellers explore categories, prices, sales, and ratings through a Tableau dashboard."
    },
    "contribution": {
      "id": "Bersama tim SySendiri, mengolah data produk menggunakan lexicon dan TF-IDF, melakukan K-Means clustering, serta memakai NearestNeighbors untuk rekomendasi berbasis kemiripan nama produk.",
      "en": "Worked with the SySendiri team on product data using a lexicon and TF-IDF, K-Means clustering, and NearestNeighbors recommendations based on product-name similarity."
    },
    "context": {
      "id": "Juara 1 Hology 7.0 Data Mining. Model membagi produk ke dalam 11 cluster dan merekomendasikan barang berdasarkan kemiripan konten.",
      "en": "1st place at Hology 7.0 Data Mining. The model groups products into 11 clusters and recommends items by content similarity."
    },
    "technologies": [
      "Python",
      "K-Means",
      "TF-IDF",
      "NearestNeighbors",
      "Tableau"
    ],
    "links": [
      {
        "label": {
          "id": "Lihat presentasi",
          "en": "View presentation"
        },
        "href": "https://docs.google.com/presentation/d/1ytNsnRySfWdhcN3w8hJwXMW3rFJkNK4U3xe-07YOniA/edit?usp=sharing"
      }
    ],
    "image": {
      "src": "/images/projects/marketplace-dashboard.webp",
      "width": 1440,
      "height": 810,
      "alt": {
        "id": "Slide asli presentasi TokoGenZ dengan dashboard analitik penjual dan penjelasan grafik",
        "en": "Original TokoGenZ presentation slide containing the seller analytics dashboard and chart explanations"
      }
    }
  },
  {
    "id": "trash-reporting",
    "image": {
      "src": "/images/projects/trash-reporting-cover.webp",
      "width": 1200,
      "height": 800,
      "alt": {
        "id": "Diagram foto sampah, deteksi YOLOv8, lokasi, dan laporan kepada petugas kebersihan",
        "en": "Diagram of litter photo input, YOLOv8 detection, location, and a sanitation report"
      },
      "caption": {
        "id": "Diagram konseptual.",
        "en": "Conceptual diagram."
      },
      "credit": {
        "label": "Phosphor Icons (MIT)",
        "href": "https://github.com/phosphor-icons/react/blob/master/LICENSE"
      }
    },
    workflow: {
      id: "Prototipe menerima foto sebagai masukan untuk deteksi objek dengan YOLOv8. Hasil deteksi dan informasi lokasi digunakan untuk menyusun laporan kepada petugas kebersihan. Evaluasi deteksi menggunakan pembagian terpisah untuk pelatihan, validasi, dan pengujian.",
      en: "The prototype accepts a photo as input for YOLOv8 object detection. Detection results and location information are used to prepare a report for sanitation staff. Detection evaluation uses separate training, validation, and test splits.",
    },
    lastCommit: null,
    year: "2024",
    "title": "Trash Reporting System",
    "category": {
      "id": "Computer vision · Proyek tim",
      "en": "Computer vision · Team project"
    },
    "description": {
      "id": "Prototipe Garbage Report untuk mendeteksi sampah dari gambar yang diunggah, mengekstrak lokasi, dan menyiapkan laporan kepada petugas kebersihan.",
      "en": "A Garbage Report prototype for detecting trash in uploaded images, extracting locations, and preparing reports for sanitation staff."
    },
    "contribution": {
      "id": "Mengembangkan solusi bersama tim untuk GEMASTIK XVII, termasuk pelatihan model YOLOv8 khusus untuk deteksi sampah.",
      "en": "Developed the solution with a team for GEMASTIK XVII, including custom YOLOv8 training for trash detection."
    },
    "context": {
      "id": "Finalis nasional Top 20 GEMASTIK XVII 2024. Evaluasi YOLOv8 mencatat mAP50 0,92 pada dataset 3.669 gambar latih, 260 validasi, dan 258 uji.",
      "en": "A national Top 20 Finalist at GEMASTIK XVII 2024. YOLOv8 evaluation scored mAP50 0.92 on a dataset of 3,669 training, 260 validation, and 258 test images."
    },
    "technologies": [
      "Python",
      "YOLOv8",
      "Roboflow",
      "Computer vision"
    ],
    "links": [
      {
        "label": {
          "id": "Baca makalah",
          "en": "Read paper"
        },
        "href": "/documents/papers/trash-reporting-yolov8.pdf"
      },
      {
        "label": {
          "id": "Bukti finalis",
          "en": "Finalist certificate"
        },
        "href": "/documents/certificates/gemastik-xvii-2024.pdf"
      }
    ]
  },
  {
    "id": "grpo-legal-reasoning",
    "image": {
      "src": "/images/projects/grpo-legal-reasoning-cover.webp",
      "width": 1200,
      "height": 800,
      "alt": {
        "id": "Diagram pertanyaan hukum, kandidat jawaban Qwen2.5 dengan LoRA, dan reward GRPO",
        "en": "Diagram of legal questions, Qwen2.5 candidate answers with LoRA, and GRPO rewards"
      },
      "caption": {
        "id": "Diagram konseptual.",
        "en": "Conceptual diagram."
      },
      "credit": {
        "label": "Phosphor Icons (MIT)",
        "href": "https://github.com/phosphor-icons/react/blob/master/LICENSE"
      }
    },
    workflow: {
      id: "Notebook menyesuaikan Qwen2.5-14B-Instruct dengan LoRA. GRPO menggunakan fungsi reward untuk menilai beberapa jawaban yang dihasilkan untuk pertanyaan yang sama. Analisis keluaran melengkapi metrik kemiripan teks dengan pemeriksaan halusinasi dan kelengkapan penalaran.",
      en: "The training notebook adapts Qwen2.5-14B-Instruct with LoRA. GRPO uses a reward function to score multiple answers generated for the same question. Output analysis complements text-similarity metrics with checks for hallucinations and reasoning completeness.",
    },
    lastCommit: {"date":"2025-07-31T14:46:37Z","url":"https://github.com/Maull09/grpo-indonesian-legal-reasoning/commit/e00dfa679f57da0d012fe3fbbdfe7bf724cd678b"},
    year: "2025",
    "title": "GRPO Indonesian Legal Reasoning",
    "category": {
      "id": "LLM post-training · Eksperimen",
      "en": "LLM post-training · Experiment"
    },
    "description": {
      "id": "Eksperimen post-training untuk penalaran hukum bahasa Indonesia dengan Qwen2.5-14B-Instruct, LoRA, dan Group Relative Policy Optimization.",
      "en": "A post-training experiment for Indonesian legal reasoning using Qwen2.5-14B-Instruct, LoRA, and Group Relative Policy Optimization."
    },
    "contribution": {
      "id": "Menyiapkan notebook pelatihan GRPO, fungsi reward, pemisahan dataset, dan skrip pembuatan data penalaran.",
      "en": "Prepared the GRPO training notebook, reward function, dataset splits, and reasoning-data generation script."
    },
    "context": {
      "id": "Mengevaluasi keluaran model dengan BLEU, ROUGE-L, METEOR, dan BERTScore, serta menganalisis halusinasi dan kelengkapan penalaran pada dokumen IndoLaw.",
      "en": "Evaluates model outputs with BLEU, ROUGE-L, METEOR, and BERTScore, and analyzes hallucinations and reasoning completeness on IndoLaw documents."
    },
    "technologies": [
      "Qwen2.5",
      "LoRA",
      "TRL",
      "GRPO",
      "Python"
    ],
    "links": [
      {
        "label": {
          "id": "Lihat kode",
          "en": "View code"
        },
        "href": "https://github.com/Maull09/grpo-indonesian-legal-reasoning"
      },
      {
        "label": {
          "id": "Notebook pelatihan",
          "en": "Training notebook"
        },
        "href": "https://github.com/Maull09/grpo-indonesian-legal-reasoning/blob/main/final_notebook.ipynb"
      },
      {
        "label": {
          "id": "Baca makalah",
          "en": "Read paper"
        },
        "href": "/documents/papers/grpo-legal-reasoning.pdf"
      }
    ]
  },
  {
    id: "ai-ecommerce",
    title: "AI E-Commerce Platform",
    year: "2026",
    lastCommit: { date: "2026-12-07T19:14:23Z", url: "https://github.com/Maull09/ai-ecommerce-platform/commit/2b0d62d364faf8bde996052993b8d0b0dcc87959" },
    category: { en: "AI product engineering · Personal project", id: "AI product engineering · Proyek pribadi" },
    description: {
      en: "Fieldwork Supply is a local-first outdoor equipment storefront with a catalog-grounded AI Field Guide and shopper-approved checkout.",
      id: "Fieldwork Supply adalah etalase perlengkapan outdoor local-first dengan AI Field Guide berbasis katalog dan checkout yang disetujui pembeli.",
    },
    workflow: {
      en: "The Field Guide uses scoped MCP tools for catalog and shopping tasks. Checkout verifies the quote, reserves stock in PostgreSQL, and completes payment through a local simulator.",
      id: "Field Guide memakai tool MCP terbatas untuk tugas katalog dan belanja. Checkout memeriksa penawaran, mereservasi stok di PostgreSQL, dan menyelesaikan pembayaran melalui simulator lokal.",
    },
    contribution: {
      en: "I built the storefront, API, MCP integration, checkout and payment workflows, and automated tests.",
      id: "Saya membangun etalase, API, integrasi MCP, alur checkout dan pembayaran, serta tes otomatis.",
    },
    context: {
      en: "A 60-second local k6 catalog-read run with 100,000 synthetic variants recorded 463 requests/s and 6.93 ms p95.",
      id: "Uji baca katalog k6 lokal selama 60 detik dengan 100.000 varian sintetis mencatat 463 request/detik dan p95 6,93 ms.",
    },
    technologies: ["Next.js", "TypeScript", "Fastify", "PostgreSQL", "Ollama", "MCP", "k6"],
    links: [{ href: "https://github.com/Maull09/ai-ecommerce-platform", label: { en: "View code", id: "Lihat kode" } }],
  },
  {
    id: "travel-os",
    title: "TravelOS",
    year: "2026",
    lastCommit: { date: "2026-12-19T07:48:05Z", url: "https://github.com/Maull09/travel-os/commit/dcaf6f747fa0b650e9a75dd119c09ed8052d9964" },
    category: { en: "Travel commerce · Personal project", id: "Platform reservasi perjalanan · Proyek pribadi" },
    description: {
      en: "A travel booking sandbox for flights, stays, and activities, with an MCP-powered trip planner and simulated payments.",
      id: "Sandbox pemesanan penerbangan, penginapan, dan aktivitas dengan perencana perjalanan berbasis MCP dan pembayaran simulasi.",
    },
    workflow: {
      en: "Travelers search offers, add selections to a trip, and review a checkout quote. Approval starts the booking workflow, and the status page shows the outcome of the simulated payment.",
      id: "Pengguna mencari penawaran, menambahkan pilihan ke perjalanan, lalu meninjau rincian checkout. Persetujuan memulai proses pemesanan, dan halaman status menampilkan hasil simulasi pembayaran.",
    },
    contribution: {
      en: "I developed the travel marketplace and reservation workflows, including the web interface, Go API, and PostgreSQL-backed booking logic.",
      id: "Saya mengembangkan marketplace perjalanan dan alur reservasinya, termasuk antarmuka web, API Go, serta logika pemesanan dengan PostgreSQL.",
    },
    context: {
      en: "The local stack uses synthetic offers, simulated suppliers, and simulated payments. The repository documents integration checks for booking retries, inventory holds, and payment recovery.",
      id: "Stack lokal menggunakan penawaran sintetis, pemasok simulasi, dan pembayaran simulasi. Repositori mendokumentasikan uji integrasi untuk percobaan ulang pemesanan, reservasi stok, dan pemulihan pembayaran.",
    },
    technologies: ["Next.js", "TypeScript", "Go", "PostgreSQL", "Temporal", "Python", "LangGraph", "MCP", "Ollama", "Docker Compose"],
    links: [
      { href: "https://github.com/Maull09/travel-os", label: { en: "View code", id: "Lihat kode" } },
      { href: "https://github.com/Maull09/travel-os/blob/main/docs/architecture.md", label: { en: "Architecture", id: "Arsitektur" } },
    ],
    image: {
      src: "/images/projects/travel-os-bali.webp",
      width: 1200,
      height: 1168,
      alt: { en: "Ulun Danu Bratan temple by the lake in Bali", id: "Pura Ulun Danu Bratan di tepi danau di Bali" },
      caption: { en: "Destination photo from the TravelOS catalog. Public domain.", id: "Foto destinasi dari katalog TravelOS. Domain publik." },
      credit: { label: "Jack Merridew / Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Pura_Ulun_Danu_Bratan-Bali.jpeg" },
    },
  },
  {
    id: "road-accident-detection",
    title: "Road Accident Detection",
    year: "2023",
    lastCommit: null,
    category: { en: "Computer vision · Team research", id: "Computer vision · Riset tim" },
    description: {
      en: "A YOLOv8 study of CCTV road accident detection and a prototype workflow for reporting incident evidence.",
      id: "Studi YOLOv8 untuk deteksi kecelakaan dari CCTV dan prototipe alur pelaporan bukti insiden.",
    },
    workflow: {
      en: "The pipeline extracts video frames, detects candidate accidents, and surfaces evidence for operator review.",
      id: "Pipeline mengekstraksi frame video, mendeteksi dugaan kecelakaan, dan menampilkan bukti untuk ditinjau operator.",
    },
    contribution: {
      en: "I focused on modeling, training, experiments, and evaluation as part of a three-member research team.",
      id: "Saya berfokus pada pemodelan, pelatihan, eksperimen, dan evaluasi dalam tim riset tiga anggota.",
    },
    context: {
      en: "Top 20 national finalist at GEMASTIK XVI 2023. Our best model achieved 92.44% mAP@50 on the paper’s validation evaluation.",
      id: "Finalis nasional Top 20 GEMASTIK XVI 2023. Model terbaik tim mencapai 92,44% mAP@50 pada evaluasi validasi di makalah.",
    },
    technologies: ["Python", "YOLOv8", "Computer vision"],
    links: [
      { href: "/documents/papers/traffic-accident-yolov8.pdf", label: { en: "Read paper", id: "Baca makalah" } },
      { href: "/documents/certificates/gemastik-xvi-2023.pdf", label: { en: "Finalist certificate", id: "Bukti finalis" } },
    ],
  },
];

for (const project of projects) {
  const cover = aimlCaseStudies[project.id]?.cover;
  if (!cover) continue;
  const { file: src, width, height, alt, caption } = cover;
  project.image = { src, width, height, alt, caption };
}
