export interface Student {
  id: string;
  name: string;
  studentId: string;
  email: string;
  avatar?: string;
  role?: string;
}

export interface Pengurus {
  id: string;
  name: string;
  studentId: string;
  email: string;
  avatar?: string;
  role?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
}

export const students: Student[] = [
  { id: "1", name: "Mohamat Faizin", studentId: "250253", email: "mohamat.faizin@gmail.com" },
  { id: "2", name: "Muhamad Caesar Rabbani", studentId: "2505254", email: "muhamad.caesar.rabbani@gmail.com" },
  { id: "3", name: "Muhamad Raihan Nizzar", studentId: "32505255", email: "muhamad.raihan.nizzar@gmail.com" },
  { id: "4", name: "Muhammad Agha Wafiq Hanif Athaya", studentId: "2505256", email: "muhammad.agha.wafiq.hanif.athaya@gmail.com" },
  { id: "5", name: "Muhammad Lutfhi Abdillah", studentId: "2505257", email: "muhammad.lutfhi.abdillah@gmail.com" },
  { id: "6", name: "Muhammad Reihan Evandri", studentId: "2505258", email: "muhammad.reihan.evandri@gmail.com" },
  { id: "7", name: "Muhammad Rezky Ramadhan", studentId: "2505259", email: "muhammad.rezky.ramadhan@gmail.com" },
  { id: "8", name: "Muhammad Ridho", studentId: "2505260", email: "muhammad.ridho@gmail.com", role: "Wakil Ketua Kelas" },
  { id: "9", name: "Nadiatul Nafisah", studentId: "2505261", email: "nadiatul.nafisah@gmail.com", role: "Sekretaris" },
  { id: "10", name: "Nahdah Fahdiah", studentId: "2505262", email: "nahdah.fahdiah@gmail.com", role: "Bendahara" },
  { id: "11", name: "Najila Nur Amanah", studentId: "2505263", email: "najila.nur.amanah@gmail.com" },
  { id: "12", name: "Najwa Raihani Azra", studentId: "2505264", email: "najwa.raihani.azra@gmail.com" },
  { id: "13", name: "Navaro Vidi Hernandez", studentId: "2505265", email: "navaro.vidi.hernandez@gmail.com" },
  { id: "14", name: "Nindi Rozayanah", studentId: "2505266", email: "nindi.rozayanah@gmail.com" },
  { id: "15", name: "Nurmala Putri Rahmayani", studentId: "2505267", email: "nurmala.putri.rahmayani@gmail.com" },
  { id: "16", name: "Pasha Rendra Setiaji", studentId: "2505268", email: "pasha.rendra.setiaji@gmail.com" },
  { id: "17", name: "Radit Tria Darma", studentId: "2505269", email: "radit.tria.darma@gmail.com" },
  { id: "18", name: "Rafa Adryansyah Isnaeni", studentId: "2505270", email: "rafa.adryansyah.isnaeni@gmail.com" },
  { id: "19", name: "Rafa Ardiansyah Faiq", studentId: "2505271", email: "rafa.ardiansyah.faiq@gmail.com", role: "Ketua Kelas" },
  { id: "20", name: "Rafa Hikmah Ramadhan", studentId: "2505272", email: "rafa.hikmah.ramadhan@gmail.com" },
  { id: "21", name: "Raka El Fuego Loupatty", studentId: "2505273", email: "raka.el.fuego.loupatty@gmail.com" },
  { id: "22", name: "Ralfin Sentosa", studentId: "2505274", email: "ralfin.sentosa@gmail.com" },
  { id: "23", name: "Rayhand Ayandrie Syahputra", studentId: "2505275", email: "rayhand.ayandrie.syahputra@gmail.com" },
  { id: "24", name: "Ridho Ramadhani", studentId: "2505276", email: "ridho.ramadhani@gmail.com" },
  { id: "25", name: "Rizky Nurichwan", studentId: "2505277", email: "rizky.nurichwan@gmail.com" },
  { id: "26", name: "Salsabila Meilani", studentId: "2505278", email: "salsabila.meilani@gmail.com" },
  { id: "27", name: "Salwa Hanon Prihatini", studentId: "2505279", email: "salwa.hanon.prihatini@gmail.com" },
  { id: "28", name: "Shafa Rahmah", studentId: "2505280", email: "shafa.rahmah@gmail.com" },
  { id: "29", name: "Sofwatunnida", studentId: "2505282", email: "sofwatunnida@gmail.com" },
  { id: "30", name: "Sofwatun Nisa", studentId: "2505281", email: "sofwatun.nisa@gmail.com" },
  { id: "31", name: "Tri Suci", studentId: "2505283", email: "tri.suci@gmail.com" },
  { id: "32", name: "Yunita Tri Hapsari", studentId: "2505284", email: "yunita.tri.hapsari@gmail.com" },
  { id: "33", name: "Yusnita Bunga Amanda Oktaviani", studentId: "2505285", email: "yusnita.bunga.amanda.oktaviani@gmail.com" },
  { id: "34", name: "Zahra Altafunnisa", studentId: "2505286", email: "zahra.altafunnisa@gmail.com" },
  { id: "35", name: "Zaky Fardhan", studentId: "2505287", email: "zakyfardhan229@gmail.com" }
];

export const pengurus: Pengurus[] = [
  { id: "1", name: "Rafa Ardiansyah Faiq", studentId: "2505271", email: "rafa.ardiansyah.faiq@gmail.com", role: "Ketua Kelas" },
  { id: "2", name: "Muhammad Ridho", studentId: "2505260", email: "muhammad.ridho@gmail.com", role: "Wakil Ketua Kelas" },
  { id: "3", name: "Nadiatul Nafisah", studentId: "2505261", email: "nadiatul.nafisah@gmail.com", role: "Sekretaris" },
  { id: "4", name: "Nahdah Fahdiah", studentId: "2505262", email: "nahdah.fahdiah@gmail.com", role: "Bendahara" },
];


export const classStructure = {
  className: "Class 10 RPL 2",
  academicYear: "2025/2028",
  homeroom: "Nyi Lindatul Rahmi",
  schedule: "Senin - Jumat (06:40 - 3:00)",
  room: "Ruang 6",
  totalStudents: 36,
  officers: [
    { role: "Ketua Kelas", studentId: "1" },
    { role: "Wakil Ketua Kelas", studentId: "2" },
    { role: "Sekretaris", studentId: "3" },
    { role: "Bendahara", studentId: "4" },
  ],
};

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "1",
    title: "Hari Pertama di Kelas",
    description: "Hari pertama kami di kelas dengan Nyi Asha",
    imageUrl: "https://i.ibb.co.com/vxcV93QN/Whats-App-Image-2025-12-10-at-19-15-50.jpg",
    date: "Juli 25, 2025"
  },
  {
    id: "2",
    title: "Hari Guru Nasional",
    description: "Hari Guru pertama kami dengan Nyi Linda",
    imageUrl: "https://i.ibb.co.com/JVZzvQ7/Whats-App-Image-2025-12-10-at-19-20-48.jpg",
    date: "November 25, 2025"
  },
  {
    id: "3",
    title: "Hari Guru Nasional",
    description: "Potret Siswa Laki-Laki dengan Nyi Acha",
    imageUrl: "https://i.ibb.co.com/k23q8kLh/Whats-App-Image-2025-12-10-at-19-20-47-2.jpg",
    date: "November 25, 2025"
  },
  {
    id: "4",
    title: "Selasa Coding",
    description: "Kala itu sehabis coding, dihari selasa",
    imageUrl: "https://i.ibb.co.com/zVTjmrjc/Whats-App-Image-2025-12-10-at-19-20-47.jpg",
    date: "September 16, 2025"
  },
  {
    id: "5",
    title: "Potret dengan Koko",
    description: "Terlihat akur diantara mereka bertiga",
    imageUrl: "https://i.ibb.co.com/84RhMqf1/Whats-App-Image-2025-12-10-at-19-20-46.jpg",
    date: "September 9, 2025"
  },
  {
    id: "6",
    title: "Foto Pertama para Siswa Laki-Laki",
    description: "Kala itu di gerbang belakang, sehabis pulang sekolah",
    imageUrl: "https://i.ibb.co.com/WW9W1sjY/Whats-App-Image-2025-12-10-at-19-16-18.jpg",
    date: "December 1, 2025"
  },
];
