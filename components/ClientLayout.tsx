// components/ClientLayout.tsx
'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setSidebarOpen] = useState(false); // Default terbuka

    return (
        <div className="relative min-h-screen">

            {/* 1. Komponen Sidebar (Menerima props isOpen) */}
            <Sidebar isOpen={isSidebarOpen} />

            {/* 2. Tombol Toggle (Selalu terlihat di pojok kiri atas) */}
            <button
                onClick={() => setSidebarOpen(!isSidebarOpen)}
                className="fixed top-4 left-4 z-60 p-2 bg-indigo-600 text-white rounded-md shadow-lg hover:bg-indigo-700 transition-all"
                aria-label="Toggle Sidebar"
            >
                {/* Ikon Hamburger / Close sederhana menggunakan SVG */}
                {isSidebarOpen ? (
                    // Ikon X (Close)
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                ) : (
                    // Ikon Menu (Hamburger)
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
                )}
            </button>

            {/* 3. Konten Utama */}
            <main
                className={`flex-1 p-8 md:p-12 min-h-screen bg-gray-50 transition-all duration-300 ease-in-out
        ${isSidebarOpen ? 'ml-64' : 'ml-0'}`}
            >
                <div className="mt-12">
                    {children}
                </div>
            </main>

        </div>
    );
}