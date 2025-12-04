// app/book-manager/page.tsx
'use client';

import { useState } from 'react';
import { useBookList, Book } from '@/components/BookListContext';
import { useNotification } from '@/components/NotificationContext';
import { Trash2, Edit2, BookOpen, LinkIcon, FileText } from 'lucide-react';
import Image from 'next/image';

// Helper Base64
const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};

// Komponen Form
const BookForm = ({ onCancel, currentBook }: { onCancel: () => void, currentBook: Book | null }) => {
    const { addBook, editBook } = useBookList();
    const { showNotification } = useNotification();
    const isEditing = !!currentBook;

    const [title, setTitle] = useState(currentBook?.title || '');
    const [author, setAuthor] = useState(currentBook?.author || '');
    const [totalPages, setTotalPages] = useState(String(currentBook?.totalPages || ''));
    const [coverFile, setCoverFile] = useState<File | null>(null);
    const [bookFile, setBookFile] = useState<File | null>(null);
    const [previewCoverUrl, setPreviewCoverUrl] = useState(currentBook?.coverUrl || 'https://via.placeholder.com/150/CCCCCC/FFFFFF?text=No+Cover');

    const handleCoverFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setCoverFile(file);
            setPreviewCoverUrl(URL.createObjectURL(file));
        }
    };

    const handleBookFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        setBookFile(file || null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const pages = parseInt(totalPages);

        if (!title || !author || !pages || pages <= 0) {
            showNotification('Data tidak valid!', 'error');
            return;
        }

        let finalCoverUrl = currentBook?.coverUrl || '';
        let finalBookFileUrl = currentBook?.bookFileUrl || '#file-not-available';

        try {
            // 1. Proses Cover
            if (coverFile) {
                finalCoverUrl = await fileToBase64(coverFile);
            } else if (!isEditing && finalCoverUrl === '') {
                showNotification('Sampul wajib diisi!', 'error');
                return;
            }

            // 2. Proses File Buku (PDF/Epub)
            if (bookFile) {
                const base64Data = await fileToBase64(bookFile);
                // Format: Base64Data#filename=NamaFile.pdf
                finalBookFileUrl = `${base64Data}#filename=${encodeURIComponent(bookFile.name)}`;
            }

            // 3. Simpan ke Database via Context
            if (isEditing && currentBook) {
                const updatedBook: Book = {
                    ...currentBook,
                    title,
                    author,
                    totalPages: pages,
                    coverUrl: finalCoverUrl,
                    bookFileUrl: finalBookFileUrl,
                };
                await editBook(updatedBook);
                showNotification(`Buku diperbarui!`, 'success');
            } else {
                const newBook: Book = {
                    id: Date.now().toString(),
                    title,
                    author,
                    totalPages: pages,
                    pagesRead: 0,
                    coverUrl: finalCoverUrl,
                    bookFileUrl: finalBookFileUrl,
                }
                await addBook(newBook);
                showNotification(`Buku berhasil ditambahkan!`, 'success');
            }

            onCancel();

        } catch (error) {
            console.error(error);
            showNotification("Gagal memproses file. Coba file yang lebih kecil.", "error");
        }
    };

    return (
        <div className="bg-indigo-50 p-6 rounded-xl shadow-inner border border-indigo-100 mb-8">
            <h2 className="text-xl font-semibold mb-4 text-indigo-700 flex items-center gap-2">
                {isEditing ? <><Edit2 size={20} /> Edit Buku</> : <><BookOpen size={20} /> Tambah Buku Baru</>}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Input Cover */}
                <div className="flex items-center space-x-4 border p-4 rounded-lg bg-white">
                    <div className="relative w-16 h-20 overflow-hidden shrink-0">
                        <Image src={previewCoverUrl} alt="Cover" fill className="object-cover" unoptimized={true} />
                    </div>
                    <label className="block flex-1">
                        <span className="text-sm font-medium">Sampul Buku</span>
                        <input type="file" onChange={handleCoverFileChange} accept="image/*" className="block w-full text-sm mt-1" />
                    </label>
                </div>

                {/* Input File Buku */}
                <div className="flex items-center space-x-4 border p-4 rounded-lg bg-white">
                    <FileText size={32} className="text-indigo-500 shrink-0" />
                    <label className="block flex-1">
                        <span className="text-sm font-medium">File Buku (PDF)</span>
                        <input type="file" onChange={handleBookFileChange} accept=".pdf,.epub" className="block w-full text-sm mt-1" />
                        {isEditing && currentBook?.bookFileUrl.includes('data:') && <p className="text-xs text-green-600">File sudah ada</p>}
                    </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input type="text" placeholder="Judul" value={title} onChange={(e) => setTitle(e.target.value)} required className="p-3 border rounded-lg" />
                    <input type="text" placeholder="Penulis" value={author} onChange={(e) => setAuthor(e.target.value)} required className="p-3 border rounded-lg" />
                    <input type="number" placeholder="Hal" value={totalPages} onChange={(e) => setTotalPages(e.target.value)} required min="1" className="p-3 border rounded-lg" />
                </div>

                <div className='flex space-x-3 pt-4'>
                    <button type="submit" className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold">Simpan</button>
                    <button type="button" onClick={onCancel} className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold">Batal</button>
                </div>
            </form>
        </div>
    );
};

// Halaman Utama
export default function BookManagerPage() {
    const { bookList, removeBook } = useBookList();
    const { showNotification } = useNotification();
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [bookToEdit, setBookToEdit] = useState<Book | null>(null);

    const handleEditClick = (book: Book) => {
        setBookToEdit(book);
        setIsFormVisible(true);
    };

    const handleDelete = async (id: string, title: string) => {
        await removeBook(id);
        showNotification(`Buku '${title}' dihapus.`, 'error');
    };

    return (
        <div className="p-4 md:p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">📚 Manajemen Daftar Buku</h1>

            {!isFormVisible && (
                <button onClick={() => { setBookToEdit(null); setIsFormVisible(true); }} className="mb-8 px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold flex items-center gap-2">
                    <BookOpen size={20} /> Tambah Buku Baru
                </button>
            )}

            {isFormVisible && <BookForm onCancel={() => setIsFormVisible(false)} currentBook={bookToEdit} />}

            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Daftar Buku ({bookList.length})</h2>
            <div className="space-y-3">
                {bookList.map((book) => (
                    <div key={book.id} className="flex justify-between items-center p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
                        <div className='flex items-center space-x-4'>
                            <div className="relative w-12 h-16 overflow-hidden shrink-0">
                                <Image src={book.coverUrl} alt={book.title} fill className="object-cover" unoptimized={true} />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-800">{book.title}</p>
                                <p className="text-sm text-gray-500">{book.author}</p>
                                {book.bookFileUrl.includes('data:') && <span className="text-xs text-green-500 flex items-center gap-1"><LinkIcon size={12} /> File OK</span>}
                            </div>
                        </div>
                        <div className='flex space-x-2'>
                            <button onClick={() => handleEditClick(book)} className="p-2 bg-yellow-500 text-white rounded-full" title='button'><Edit2 size={20} /></button>
                            <button onClick={() => handleDelete(book.id, book.title)} className="p-2 bg-red-500 text-white rounded-full" title='button'><Trash2 size={20} /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}