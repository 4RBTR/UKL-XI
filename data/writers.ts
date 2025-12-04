// data/writers.ts

export interface Writer {
    id: string;
    name: string;
    avatarUrl: string; // URL gambar atau Base64 string
    bio: string;
    deskripsi: string;
    followers: number; // Angka integer
}

export const writers: Writer[] = [
    {
        id: "w1",
        name: "Andrea Hirata",
        avatarUrl: "https://randomuser.me/api/portraits/men/32.jpg",
        bio: "Penulis novel Laskar Pelangi yang sangat inspiratif, mengangkat tema pendidikan dan perjuangan mimpi anak-anak Belitung.",
        deskripsi: "Andrea Hirata adalah seorang penulis Indonesia yang terkenal dengan novelnya 'Laskar Pelangi'.",  
        followers: 850000,
    },
    {
        id: "w2",
        name: "Tere Liye",
        avatarUrl: "https://randomuser.me/api/portraits/men/85.jpg",
        bio: "Penulis Indonesia yang sangat produktif dengan berbagai genre, mulai dari romansa, aksi, hingga fantasi dunia paralel.",
        deskripsi: "Tere Liye adalah penulis Indonesia yang dikenal dengan karya-karya yang beragam, mulai dari romansa hingga fantasi dunia paralel.",
        followers: 2100000,
    },
    {
        id: "w3",
        name: "J.K. Rowling",
        avatarUrl: "https://randomuser.me/api/portraits/women/12.jpg",
        bio: "Penulis seri Harry Potter yang mendunia, dikenal dengan imajinasi sihirnya yang luar biasa dan karakter yang ikonik.",
        deskripsi: "J.K. Rowling adalah penulis Inggris yang terkenal dengan seri novel Harry Potter yang mendunia.",
        followers: 12700000,
    },
    {
        id: "w4",
        name: "Raditya Dika",
        avatarUrl: "https://randomuser.me/api/portraits/men/55.jpg",
        bio: "Penulis, komedian, dan sutradara yang dikenal dengan buku-buku komedi personalnya seperti Kambing Jantan.",
        deskripsi: "Raditya Dika adalah penulis, komedian, dan sutradara Indonesia yang dikenal dengan buku-buku komedi personalnya seperti Kambing Jantan.",
        followers: 5400000,
    },
    {
        id: "w5",
        name: "Leila S. Chudori",
        avatarUrl: "https://randomuser.me/api/portraits/women/65.jpg",
        bio: "Penulis novel sejarah dan jurnalis senior. Karyanya 'Laut Bercerita' sangat populer di kalangan pembaca muda.",
        deskripsi: "Leila S. Chudori adalah penulis novel sejarah dan jurnalis senior Indonesia yang dikenal dengan karyanya 'Laut Bercerita'.",
        followers: 320000,
    },
];