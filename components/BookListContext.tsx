// components/BookListContext.tsx
'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { db, Book } from './db'; // Import dari file db.ts yang baru dibuat

// Interface Book sudah ada di db.ts, tapi kita export ulang biar tidak error di file lain
export type { Book };

interface BookListContextType {
    bookList: Book[];
    addBook: (book: Book) => Promise<void>; // Jadi Promise karena IndexedDB asinkron
    removeBook: (id: string) => Promise<void>;
    incrementPage: (id: string) => Promise<void>;
    editBook: (updatedBook: Book) => Promise<void>;
}

const BookListContext = createContext<BookListContextType | undefined>(undefined);

export function BookListProvider({ children }: { children: ReactNode }) {

    // Dexie (useLiveQuery) otomatis memantau perubahan database
    // Jika belum install dexie-react-hooks, bisa pakai useEffect manual seperti di bawah
    // Tapi untuk manual, kita pakai state biasa:
    const [bookList, setBookList] = useState<Book[]>([]);

    // 1. Load Data dari IndexedDB saat pertama kali buka
    useEffect(() => {
        const loadBooks = async () => {
            const allBooks = await db.books.toArray();
            setBookList(allBooks);
        };
        loadBooks();
    }, []);

    // 2. Fungsi Helper untuk refresh state (karena IndexedDB tidak otomatis render ulang React tanpa liveQuery)
    const refreshBooks = async () => {
        const allBooks = await db.books.toArray();
        setBookList(allBooks);
    };

    // --- FUNGSI CRUD MENGGUNAKAN DB ---

    const addBook = async (newBook: Book) => {
        try {
            await db.books.add(newBook); // Simpan ke IndexedDB
            await refreshBooks(); // Update tampilan
        } catch (error) {
            console.error("Gagal menyimpan buku:", error);
            alert("Gagal menyimpan. File mungkin terlalu besar atau format salah.");
        }
    };

    const editBook = async (updatedBook: Book) => {
        try {
            await db.books.put(updatedBook); // 'put' otomatis update jika ID sama
            await refreshBooks();
        } catch (error) {
            console.error("Gagal update buku:", error);
        }
    };

    const removeBook = async (id: string) => {
        await db.books.delete(id);
        await refreshBooks();
    };

    const incrementPage = async (id: string) => {
        const book = await db.books.get(id);
        if (book && book.pagesRead < book.totalPages) {
            await db.books.update(id, { pagesRead: book.pagesRead + 1 });
            await refreshBooks();
        }
    };

    return (
        <BookListContext.Provider value={{ bookList, addBook, removeBook, incrementPage, editBook }}>
            {children}
        </BookListContext.Provider>
    );
}

export function useBookList() {
    const context = useContext(BookListContext);
    if (!context) {
        throw new Error('useBookList must be used within a BookListProvider');
    }
    return context;
}