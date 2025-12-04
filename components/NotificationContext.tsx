'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

// Tipe data untuk notifikasi
type NotificationType = 'success' | 'error';

interface NotificationContextType {
    showNotification: (message: string, type: NotificationType) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
    const [notification, setNotification] = useState<{ message: string; type: NotificationType } | null>(null);

    const showNotification = (message: string, type: NotificationType) => {
        setNotification({ message, type });
        setTimeout(() => {
            setNotification(null);
        }, 3600);
    };

    return (
        <NotificationContext.Provider value={{ showNotification }}>
            {children}

            {/* UI Pop-up Notifikasi (Floating) */}
            {notification && (
                <div className={`fixed top-5 right-5 z-100 px-6 py-4 rounded-lg shadow-2xl transition-all transform duration-500 ease-in-out flex items-center gap-3 animate-in slide-in-from-right
        ${notification.type === 'success'
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-800 text-white border border-gray-600'
                    }`}
                >
                    {/* Icon berdasarkan tipe */}
                    <span className="text-xl">
                        {notification.type === 'success' ? '✅' : 'ℹ️'}
                    </span>
                    <span className="font-semibold">{notification.message}</span>
                </div>
            )}
        </NotificationContext.Provider>
    );
}

// Hook kustom agar mudah dipanggil di komponen lain
export function useNotification() {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotification must be used within a NotificationProvider');
    }
    return context;
}