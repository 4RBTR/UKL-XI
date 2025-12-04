/* eslint-disable @typescript-eslint/no-unused-vars */
// app/manage-writers/page.tsx
'use client';

import { useState } from 'react';
import { useWriterList, Writer } from '@/components/WriterListContext';
import { useNotification } from '@/components/NotificationContext';
import { Trash2, Edit2, UserPlus, Save } from 'lucide-react';
import Image from 'next/image';

// Komponen Form terpisah (Add/Edit)
const WriterForm = ({ onCancel, currentWriter }: { onCancel: () => void, currentWriter: Writer | null }) => {
    const { addWriter, editWriter } = useWriterList();
    const { showNotification } = useNotification();

    const isEditing = !!currentWriter;

    const [name, setName] = useState(currentWriter?.name || '');
    const [bio, setBio] = useState(currentWriter?.bio || '');
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState(currentWriter?.avatarUrl || '');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setAvatarFile(file);
            // Membuat URL sementara untuk preview di browser
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!name || !bio) {
            showNotification('Nama dan Bio tidak boleh kosong!', 'error');
            return;
        }

        // Cek jika mode Add dan belum ada file
        if (!isEditing && !avatarFile) {
            showNotification('Foto Penulis harus diunggah untuk penulis baru!', 'error');
            return;
        }

        try {
            if (isEditing) {
                // Logic Edit
                const updatedWriter: Writer = {
                    ...currentWriter!,
                    name,
                    bio,
                    avatarUrl: currentWriter!.avatarUrl,
                };
                await editWriter({ ...updatedWriter, avatarFile });
                showNotification(`Penulis '${name}' berhasil diperbarui!`, 'success');
            } else {
                // Logic Add
                await addWriter({ name, bio, avatarFile });
                showNotification(`Penulis '${name}' berhasil ditambahkan!`, 'success');
            }
        } catch (error) {
            showNotification('Gagal memproses data penulis.', 'error');
        }

        onCancel();
    };

    return (
        <div className="bg-purple-50 p-6 rounded-xl shadow-inner border border-purple-100 mb-8">
            <h2 className="text-xl font-semibold mb-4 text-purple-700 flex items-center gap-2">
                {isEditing ? <><Edit2 size={20} /> Edit Penulis: {currentWriter?.name}</> : <><UserPlus size={20} /> Tambah Penulis Baru</>}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">

                {/* Bagian Upload Foto */}
                <div className="flex items-center space-x-4">
                    <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-purple-300 shrink-0">
                        <Image
                            src={previewUrl || 'https://via.placeholder.com/150/CCCCCC/FFFFFF?text=No+Image'}
                            alt="Avatar Preview"
                            fill
                            className="object-cover"
                            unoptimized={true} // WAJIB untuk Base64
                        />
                    </div>
                    <label className="block">
                        <input
                            type="file"
                            onChange={handleFileChange}
                            accept="image/*"
                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
                        />
                        <p className="text-xs text-gray-500 mt-1">{isEditing ? 'Biarkan kosong untuk mempertahankan foto lama.' : 'Pilih foto untuk penulis baru.'}</p>
                    </label>
                </div>

                <input
                    type="text"
                    placeholder="Nama Penulis"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                />
                <textarea
                    placeholder="Bio Singkat"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500 h-20"
                />
                <div className="flex space-x-3">
                    <button
                        type="submit"
                        className="flex-1 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition duration-200 flex items-center justify-center gap-2"
                    >
                        <Save size={20} /> {isEditing ? 'Simpan Perubahan' : 'Tambahkan Penulis'}
                    </button>
                    <button
                        type="button"
                        onClick={onCancel}
                        className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition duration-200"
                    >
                        Batal
                    </button>
                </div>
            </form>
        </div>
    );
};


// Halaman Utama ManageWritersPage
export default function ManageWritersPage() {
    const { writerList, removeWriter } = useWriterList();
    const { showNotification } = useNotification();

    const [isFormVisible, setIsFormVisible] = useState(false);
    const [writerToEdit, setWriterToEdit] = useState<Writer | null>(null);

    const handleEditClick = (writer: Writer) => {
        setWriterToEdit(writer);
        setIsFormVisible(true);
    };

    const handleCancelForm = () => {
        setWriterToEdit(null);
        setIsFormVisible(false);
    };

    const handleDelete = (id: string, name: string) => {
        removeWriter(id);
        showNotification(`Penulis '${name}' berhasil dihapus.`, 'error');
    };

    const formatFollowers = (num: number): string => {
        if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
        return String(num);
    };

    return (
        <div className="p-4 md:p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">✍️ Manajemen Daftar Penulis</h1>

            {!isFormVisible && (
                <button
                    onClick={() => {
                        setWriterToEdit(null); // Penting: Reset sebelum Add
                        setIsFormVisible(true);
                    }}
                    className="mb-8 px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition duration-200 flex items-center gap-2"
                >
                    <UserPlus size={20} /> Tambah Penulis Baru
                </button>
            )}

            {isFormVisible && (
                <WriterForm
                    onCancel={handleCancelForm}
                    currentWriter={writerToEdit}
                />
            )}

            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Daftar Penulis Saat Ini ({writerList.length})</h2>
            <div className="space-y-3">
                {writerList.map((writer) => (
                    <div key={writer.id} className="flex justify-between items-center p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
                        <div className='flex items-center space-x-4'>
                            <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0">
                                <Image
                                    src={writer.avatarUrl}
                                    alt={writer.name}
                                    fill
                                    className="object-cover"
                                    unoptimized={true} // WAJIB untuk Base64
                                />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-800">{writer.name}</p>
                                <p className="text-sm text-gray-500 line-clamp-1">{writer.bio}</p>
                                <p className="text-xs text-gray-400">Followers: {formatFollowers(Number(writer.followers))}</p>
                            </div>
                        </div>

                        <div className='flex space-x-2'>
                            <button
                                onClick={() => handleEditClick(writer)}
                                className="p-2 bg-yellow-500 text-white text-sm rounded-full hover:bg-yellow-600 transition duration-200 flex items-center justify-center"
                                aria-label={`Edit ${writer.name}`}
                            >
                                <Edit2 size={20} />
                            </button>
                            <button
                                onClick={() => handleDelete(writer.id, writer.name)}
                                className="p-2 bg-red-500 text-white text-sm rounded-full hover:bg-red-600 transition duration-200 flex items-center justify-center"
                                aria-label={`Hapus ${writer.name}`}
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}