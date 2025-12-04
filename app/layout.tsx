// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import ClientLayout from '@/components/ClientLayout';
import { NotificationProvider } from '@/components/NotificationContext'; 
import { BookListProvider } from '@/components/BookListContext';
import { WriterListProvider } from '@/components/WriterListContext'; // <-- Import ini

const inter = Inter({ subsets: ['latin'] });
export const metadata: Metadata = {
  title: 'Aplikasi Manajemen Buku dan Penulis',
  description: 'Aplikasi untuk mengelola daftar buku yang sedang dibaca dan penulis favorit.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <NotificationProvider>
            <BookListProvider>
              <WriterListProvider>
                <ClientLayout>
                  {children}
                </ClientLayout>
              </WriterListProvider>
            </BookListProvider>
        </NotificationProvider>
      </body>
    </html>
  );
}