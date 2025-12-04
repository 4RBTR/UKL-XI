// app/reading-book/page.tsx
'use client';

import { useBookList, Book } from '@/components/BookListContext';
import { useNotification } from '@/components/NotificationContext';
import { BookOpen, LinkIcon, Plus, Check } from 'lucide-react';
import Image from 'next/image';

// Fungsi Ekstrak Nama File
const extractFileName = (url: string): string => {
    const match = url.match(/#filename=(.*)/);
    if (match) return decodeURIComponent(match[1]);
    return 'Document.pdf';
}

export default function ReadingBookPage() {
    const { bookList, incrementPage } = useBookList();
    const { showNotification } = useNotification();

    const handleIncrement = (book: Book) => {
        if (book.pagesRead < book.totalPages) {
            incrementPage(book.id);
            showNotification(`Update progress: ${book.title}`, 'success');
        }
    };

    return (
        <div className="p-4 md:p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2 flex items-center gap-2">
                <BookOpen size={28} /> Reading Progress
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bookList.map((book) => {
                    const progress = Math.min(100, Math.round((book.pagesRead / book.totalPages) * 100));
                    const isCompleted = progress === 100;

                    // Pisahkan URL Base64 Murni dari Nama File
                    const fullUrl = book.bookFileUrl || '';
                    const fileName = extractFileName(fullUrl);
                    const base64Url = fullUrl.split('#')[0]; // URL Murni untuk href

                    return (
                        <div key={book.id} className="bg-white rounded-xl shadow-lg p-5 border-t-4 border-indigo-500">
                            <div className='flex space-x-4'>
                                <div className="relative w-20 h-28 overflow-hidden shrink-0 shadow-md">
                                    <Image src={book.coverUrl} alt={book.title} fill className="object-cover" unoptimized={true} />
                                </div>
                                <div className="flex-1">
                                    <h2 className="text-xl font-bold text-gray-800 line-clamp-2">{book.title}</h2>
                                    <p className="text-sm text-gray-600 mb-2">{book.author}</p>

                                    {/* LINK DOWNLOAD */}
                                    {fullUrl.startsWith('data:') && (
                                        <a
                                            href={base64Url}
                                            download={fileName} // Atribut ini memaksa download
                                            className="text-xs text-indigo-600 hover:underline flex items-center gap-1 mb-3"
                                        >
                                            <LinkIcon size={12} /> Download {fileName}
                                        </a>
                                    )}
                                    <p className="text-sm font-medium text-gray-700">{book.pagesRead} / {book.totalPages} hal</p>
                                </div>
                            </div>

                            {/* Progress Bar */}
                            <div className="mt-4">
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div className="h-2.5 rounded-full bg-indigo-500" style={{ width: `${progress}%` }}></div>
                                </div>
                            </div>

                            <div className="mt-4">
                                <button
                                    onClick={() => handleIncrement(book)}
                                    disabled={isCompleted}
                                    className={`w-full py-2 rounded-lg font-semibold flex items-center justify-center gap-2 ${isCompleted ? 'bg-green-100 text-green-700' : 'bg-indigo-600 text-white'}`}
                                >
                                    {isCompleted ? <><Check size={20} /> Selesai</> : <><Plus size={20} /> +1 Halaman</>}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}