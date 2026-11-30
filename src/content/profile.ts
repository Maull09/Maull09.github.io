import type { LocalizedText } from "./localized-text";

type PublicProfile = {
  name: string;
  alternateNames: string[];
  shortName: string;
  role: string;
  introduction: LocalizedText;
  about: LocalizedText[];
  contact: LocalizedText;
  cvFile: `/documents/${string}.pdf` | null;
  github: `https://github.com/${string}` | null;
  linkedin: `https://www.linkedin.com/${string}` | null;
  email: string | null;
};

export const profile: PublicProfile = {
  "name": "Mohamad Maulana Firdaus Ramadhan",
  "alternateNames": ["Mohamad Maulana Firdaus R.", "maull04", "Maull09"],
  "shortName": "Maulana Firdaus",
  "role": "AI Engineer",
  "introduction": {
    "id": "Saya membangun Voice AI, sistem agentic RAG, dan aplikasi machine learning. Pekerjaan saya mencakup integrasi model, backend, dan deployment di AWS.",
    "en": "I build Voice AI, agentic RAG systems, and machine-learning applications. I work on model integration, backends, and deployment on AWS."
  },
  "about": [
    {
      "id": "Saya Mohamad Maulana Firdaus Ramadhan, seorang AI Engineer dengan latar belakang Sistem dan Teknologi Informasi di Institut Teknologi Bandung. Saya tertarik membangun perangkat lunak yang membantu orang memahami informasi dan menyelesaikan pekerjaan sehari-hari. Minat saya mencakup kecerdasan buatan, pengembangan aplikasi, dan cara keduanya bertemu dalam produk yang mudah digunakan.",
      "en": "I'm Mohamad Maulana Firdaus Ramadhan, an AI engineer with a background in Information Systems and Technology at Institut Teknologi Bandung. I'm interested in building software that helps people make sense of information and get everyday work done. My interests span artificial intelligence, application development, and how the two come together in products that are easy to use."
    },
    {
      "id": "Saat mengerjakan proyek, saya suka mulai dari memahami siapa yang akan memakai sistem dan masalah apa yang mereka hadapi. Dari sana, saya membuat prototipe untuk menguji ide, melihat bagaimana sistem bekerja dengan berbagai masukan, dan memperbaiki bagian yang masih menyulitkan pengguna. Saya juga menikmati pekerjaan di balik layar, seperti menyiapkan data, menghubungkan layanan, dan mengevaluasi hasil agar keputusan teknis bisa dijelaskan.",
      "en": "On a project, I like to start by understanding who will use the system and what problem they face. From there, I build prototypes to test ideas, see how the system handles different inputs, and improve the parts that still cause friction. I also enjoy the work behind the scenes, from preparing data and connecting services to evaluating results so I can explain the technical decisions I make."
    },
    {
      "id": "Pengalaman saya di tim engineering, riset kampus, dan kompetisi memberi saya kesempatan untuk mengerjakan masalah dengan kebutuhan yang berbeda. Beberapa proyek berangkat dari percakapan suara dan pencarian informasi, sementara yang lain berangkat dari pengolahan gambar atau kebutuhan aplikasi web. Saya menikmati proses menerjemahkan ide menjadi sesuatu yang bisa dicoba, didiskusikan, dan dikembangkan bersama.",
      "en": "Working in engineering teams, academic research, and competitions has given me the chance to tackle problems with different requirements. Some projects grew out of voice interactions and information retrieval, while others started with image processing or the needs of a web app. I enjoy turning an idea into something people can try, discuss, and develop together."
    },
    {
      "id": "Di luar proyek, saya pernah memimpin Data Community HMIF ITB dan senang berbagi lewat workshop atau sesi diskusi. Menjelaskan sebuah ide ke orang dengan latar belakang berbeda membantu saya memahami kembali pilihan yang saya buat. Ke depan, saya ingin terus mendalami cara membangun sistem yang mudah diuji, dipahami, dan dirawat seiring bertambahnya kebutuhan pengguna.",
      "en": "Outside project work, I led Data Community HMIF ITB and enjoy sharing what I've learned through workshops and discussions. Explaining an idea to people with different backgrounds helps me revisit the choices I made. I want to keep learning how to build systems that are easy to test, understand, and maintain as users' needs evolve."
    },
    {
      "id": "Ke depan, saya ingin mendalami proyek yang mempertemukan AI, otomasi, data science, dan machine learning engineering. Saya tertarik memakai data untuk memahami langkah mana yang paling banyak menyita waktu, lalu menguji apakah AI bisa membantu, misalnya dengan mengelompokkan permintaan yang masuk atau menyiapkan draf untuk ditinjau. Saya juga ingin belajar lebih jauh tentang cara membawa model ke produksi dan memantau kinerjanya saat pola data berubah.",
      "en": "I want to work on more projects that bring together AI, automation, data science, and machine learning engineering. I'm interested in using data to understand which steps take the most time, then testing where AI can help, such as sorting incoming requests or preparing drafts for review. I also want to learn more about deploying models and monitoring their performance as data patterns change."
    }
  ],
  "contact": {
    "id": "Hubungi saya untuk berdiskusi tentang AI engineering, sistem ML, riset, atau kolaborasi. Anda juga bisa melihat kode dan eksperimen saya di GitHub.",
    "en": "Get in touch to discuss AI engineering, ML systems, research, or collaboration. You can also explore my code and experiments on GitHub."
  },
  "cvFile": "/documents/cv.pdf",
  "github": "https://github.com/Maull09",
  "linkedin": "https://www.linkedin.com/in/mohamad-maulana-firdaus-ramadhan",
  "email": "maulanafirdaus63@gmail.com"
};

export const navigation = [
  { key: "about", href: "#about" },
  { key: "skills", href: "#skills" },
  { key: "projects", href: "#projects" },
  { key: "experience", href: "#experience" },
  { key: "speakers", href: "#speakers" },
  { key: "papers", href: "#papers" },
  { key: "contact", href: "#contact" },
] as const;
