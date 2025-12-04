// app/writers/page.tsx
'use client';

import WriterItem from '@/components/WriterItem';
// FIX: Pastikan import useWriterList benar
import { useWriterList } from '@/components/WriterListContext';
import Link from 'next/link';

export default function WritersPage() {
    const { writerList } = useWriterList();

    return (
        <div className="p-4 md:p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">✍️ Daftar Penulis</h1>

            <Link href="/manage-writers" className="inline-block bg-purple-100 text-purple-700 font-semibold py-2 px-4 rounded-lg mb-6 hover:bg-purple-200 transition">
                Kelola Penulis (Tambah/Hapus/Edit)
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {writerList.map((writer) => (
                    <WriterItem
                        key={writer.id}
                        id={writer.id}
                        name={writer.name}
                        avatarUrl={writer.avatarUrl}
                        bio={writer.bio}
                        followers={writer.followers.toString()}
                    // Tambahkan props lain jika diperlukan oleh WriterItem
                    />
                ))}
            </div>
        </div>
    );
}