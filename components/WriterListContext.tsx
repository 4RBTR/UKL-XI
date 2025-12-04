/* eslint-disable react-hooks/set-state-in-effect */
// components/WriterListContext.tsx
'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export interface Writer {
    id: string;
    name: string;
    avatarUrl: string; // Menyimpan Base64 string atau URL
    bio: string;
    followers: number;
}

interface WriterListContextType {
    writerList: Writer[];
    addWriter: (writer: Omit<Writer, 'id' | 'followers' | 'avatarUrl'> & { avatarFile: File | null }) => void;
    removeWriter: (id: string) => void;
    editWriter: (updatedWriter: Writer & { avatarFile: File | null }) => void;
}

const WriterListContext = createContext<WriterListContextType | undefined>(undefined);
const LOCAL_STORAGE_KEY_WRITER = 'digital_library_writers';

// Data Awal Statis (digunakan untuk SSR dan inisialisasi Local Storage pertama)
const initialWriters: Writer[] = [
    { id: 'w1', name: 'Andrea Hirata', avatarUrl: 'https://randomuser.me/api/portraits/men/32.jpg', bio: 'Penulis novel Laskar Pelangi yang sangat inspiratif.', followers: 850000 },
    { id: 'w2', name: 'Tere Liye', avatarUrl: 'https://randomuser.me/api/portraits/men/85.jpg', bio: 'Penulis Indonesia yang sangat produktif dengan berbagai genre.', followers: 2100000 },
    { id: 'w3', name: 'J.K. Rowling', avatarUrl: 'https://randomuser.me/api/portraits/women/12.jpg', bio: 'Penulis seri Harry Potter yang mendunia.', followers: 12700000 },
];

export function WriterListProvider({ children }: { children: ReactNode }) {
    // 1. INITIAL STATE: Gunakan data statis saat SSR untuk menghindari Hydration Error
    const [writerList, setWriterList] = useState<Writer[]>(initialWriters);
    const [isLoaded, setIsLoaded] = useState(false);

    // Helper untuk ID unik yang stabil
    const generateUniqueId = (): string => {
        return 'w' + Date.now().toString() + Math.floor(Math.random() * 1000).toString();
    }

    // Helper untuk konversi File ke Base64
    const fileToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = error => reject(error);
        });
    };

    // --- useEffect 1: Memuat Data dari Local Storage (Hanya Client-Side) ---
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem(LOCAL_STORAGE_KEY_WRITER);
            if (saved) {
                setWriterList(JSON.parse(saved));
            } else {
                localStorage.setItem(LOCAL_STORAGE_KEY_WRITER, JSON.stringify(initialWriters));
            }
            setIsLoaded(true); // Data siap, aman untuk disimpan/diakses
        }
    }, []);

    // --- useEffect 2: Menyimpan Data ke Local Storage ---
    useEffect(() => {
        if (isLoaded) { // Hanya simpan jika sudah dimuat (mencegah write saat SSR)
            localStorage.setItem(LOCAL_STORAGE_KEY_WRITER, JSON.stringify(writerList));
        }
    }, [writerList, isLoaded]);

    // Fungsi ADD WRITER
    const addWriter = async (newWriterData: Omit<Writer, 'id' | 'followers' | 'avatarUrl'> & { avatarFile: File | null }) => {

        const avatarUrl = newWriterData.avatarFile
            ? await fileToBase64(newWriterData.avatarFile)
            : 'https://via.placeholder.com/150/505050/FFFFFF?text=NEW';

        const newWriter: Writer = {
            id: generateUniqueId(),
            name: newWriterData.name,
            bio: newWriterData.bio,
            avatarUrl,
            followers: 0,
        };
        setWriterList((prev) => [newWriter, ...prev]);
    };

    // Fungsi EDIT WRITER
    const editWriter = async (updatedWriterData: Writer & { avatarFile: File | null }) => {
        let finalAvatarUrl = updatedWriterData.avatarUrl;

        if (updatedWriterData.avatarFile) {
            finalAvatarUrl = await fileToBase64(updatedWriterData.avatarFile);
        }

        const updatedWriter: Writer = {
            ...updatedWriterData,
            avatarUrl: finalAvatarUrl
        }

        setWriterList(prev =>
            prev.map(writer => (writer.id === updatedWriter.id ? updatedWriter : writer))
        );
    };

    const removeWriter = (id: string) => {
        setWriterList((prev) => prev.filter((writer) => writer.id !== id));
    };

    return (
        <WriterListContext.Provider value={{ writerList, addWriter, removeWriter, editWriter }}>
            {children}
        </WriterListContext.Provider>
    );
}

export function useWriterList() {
    const context = useContext(WriterListContext);
    if (!context) {
        throw new Error('useWriterList must be used within a WriterListProvider');
    }
    return context;
}