export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
      <div className="p-6 rounded-full bg-indigo-100 text-6xl">
        🏠
      </div>
      <h1 className="text-4xl font-extrabold text-gray-900">Selamat Datang</h1>
      <p className="text-xl text-gray-600 max-w-2xl">
        Ini adalah aplikasi Digital Library untuk Ujian Kenaikan Level (UKL).
        Silakan gunakan navigasi di sebelah kiri untuk melihat progress membaca atau daftar penulis.
      </p>
    </div>
  );
}