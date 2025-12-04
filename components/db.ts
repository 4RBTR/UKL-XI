// components/db.ts
import Dexie, { Table } from 'dexie';

// Definisikan interface sesuai yang di Context
export interface Book {
    id: string;
    title: string;
    author: string;
    totalPages: number;
    pagesRead: number;
    coverUrl: string;
    bookFileUrl: string;
}

export interface Writer {
    id: string;
    name: string;
    avatarUrl: string;
    bio: string;
    followers: number;
}

export class DigitalLibraryDB extends Dexie {
    // Deklarasi tabel
    books!: Table<Book>;
    writers!: Table<Writer>;

    constructor() {
        super('DigitalLibraryDB');
        this.version(1).stores({
            // Primary key dan index (properti yang sering dicari)
            books: 'id, title, author',
            writers: 'id, name'
        });
    }
}

export const db = new DigitalLibraryDB();