// components/BookItem.tsx
'use client';

import { Plus, Trash2 } from 'lucide-react'; // Icon Plus dan Hapus

// Props baru: semuanya berasal dari Context dan parent
interface BookItemProps {
    id: string;
    title: string;
    author: string;
    totalPages: number;
    pagesRead: number;
    onIncrement: (id: string) => void; // Fungsi dari Context
    onRemove: (id: string, title: string) => void; // Fungsi dari Context
}

export default function BookItem({
    id,
    title,
    author,
    totalPages,
    pagesRead,
    onIncrement,
    onRemove
}: BookItemProps) {

    const progressPercentage = Math.round((pagesRead / totalPages) * 100);
    const isComplete = pagesRead >= totalPages;

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-indigo-100 hover:shadow-xl transition duration-300 flex justify-between items-center">
            <div className="flex flex-col grow">
                <h3 className="text-xl font-bold text-gray-800">{title}</h3>
                <p className="text-sm text-indigo-600 mb-3">By: {author}</p>

                {/* Progress Bar and Status */}
                <div className="w-full max-w-xs">
                    <p className="text-xs font-medium text-gray-500 mb-1">
                        {isComplete ? 'Selesai Dibaca' : `Progress: ${progressPercentage}%`}
                    </p>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                            className={`h-2.5 rounded-full transition-all duration-500 ${isComplete ? 'bg-green-500' : 'bg-indigo-600'}`}
                            style={{ width: `${progressPercentage}%` }}
                        ></div>
                    </div>
                    <span className="text-xs text-gray-500 mt-1 block">
                        {pagesRead} / {totalPages} pages
                    </span>
                </div>
            </div>

            {/* Control Buttons (Increment & Remove) */}
            <div className="flex flex-col space-y-2 ml-4 shrink-0">

                {/* Tombol "+" (Increment) */}
                <button
                    onClick={() => onIncrement(id)} // Memanggil fungsi Context dari props
                    disabled={isComplete}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition duration-150 ease-in-out
            ${isComplete
                            ? 'bg-green-500 text-white cursor-not-allowed opacity-70'
                            : 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-md'
                        }`}
                    aria-label="Increase page count"
                >
                    <Plus size={20} />
                </button>

                {/* Tombol Hapus Buku */}
                <button
                    onClick={() => onRemove(id, title)} // Memanggil fungsi Context dari props
                    className="w-10 h-10 rounded-full flex items-center justify-center transition duration-150 ease-in-out bg-red-100 hover:bg-red-200 text-red-600 shadow-md"
                    aria-label="Remove book"
                >
                    <Trash2 size={20} />
                </button>
            </div>
        </div>
    );
}