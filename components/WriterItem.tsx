    'use client';

    import Image from 'next/image';
    import Link from 'next/link';
    import { useState } from 'react';
    import { useNotification } from '@/components/NotificationContext';

    interface WriterProps {
        id: string;
        name: string;
        avatarUrl: string;
        bio: string;
        deskripsi?: string;
        followers: string;
    }

    export default function WriterItem({ id, name, avatarUrl, bio, followers }: WriterProps) {
        // Panggil fungsi notifikasi
        const { showNotification } = useNotification();

        // State untuk status follow
        const [isFollowing, setIsFollowing] = useState(false);

        // Fungsi yang dijalankan saat tombol ditekan
        const handleFollow = (e: React.MouseEvent) => {
            // Mencegah navigasi Link (agar tidak pindah halaman saat klik tombol)
            e.preventDefault();
            e.stopPropagation();

            if (isFollowing) {
                // Jika sudah follow, maka unfollow
                setIsFollowing(false);
                showNotification(`Anda batal mengikuti ${name}`, 'error');
            } else {
                // Jika belum follow, maka follow
                setIsFollowing(true);
                showNotification(`Berhasil mengikuti ${name}`, 'success');
            }
        };

        return (
            <div className="flex items-center p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-indigo-300 transition-all group relative">
                {/* Link Pembungkus Utama ke Detail */}
                <Link href={`/writers/${id}`} className="absolute inset-0 z-0" aria-label={`View details of ${name}`} />

                {/* Konten */}
                <div className="relative w-16 h-16 mr-4 z-10 pointer-events-none">
                    <Image
                        src={avatarUrl}
                        alt={name}
                        fill
                        className="rounded-full object-cover border-2 border-indigo-100"
                    />
                </div>

                <div className="flex-1 z-10 pointer-events-none">
                    <h3 className="font-bold text-gray-800 group-hover:text-indigo-600 transition">{name}</h3>
                    <p className="text-sm text-gray-500 line-clamp-1">{bio}</p>
                    <p className="text-sm text-gray-400 line-clamp-2 mt-1">{followers} followers</p>
                </div>

                {/* Tombol Follow */}
                <button
                    onClick={handleFollow}
                    className={`z-20 px-5 py-2 text-sm font-semibold rounded-full transition-all duration-200 shadow-sm
            ${isFollowing
                            ? 'bg-gray-100 text-gray-600 border border-gray-300 hover:bg-red-50 hover:text-red-600 hover:border-red-300'
                            : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md'
                        }`}
                >
                    {isFollowing ? 'Following' : 'Follow'}
                </button>
            </div>
        );
    }