
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Tambahkan interface untuk props
interface SidebarProps {
    isOpen: boolean;
}

// Terima props isOpen di sini
export default function Sidebar({ isOpen }: SidebarProps) {
    const pathname = usePathname();

    const navItems = [
        { name: 'Home', href: '/', icon: '🏠' },
        { name: 'Reading Book', href: '/reading-book', icon: '📚' },
        { name: 'Writers', href: '/writers', icon: '✍️' },
        { name: 'Manage Books', href: '/book-manager', icon: '➕' },
        { name: 'Manage Writers', href: '/manage-writers', icon: '👤' },
    ];

    return (
        <aside
            className={`fixed left-0 top-0 h-screen w-64 bg-gray-900 text-white shadow-2xl z-50 flex flex-col p-6 pt-20 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
            <h1 className="text-2xl font-bold text-indigo-400 mb-10 text-center">Digital Library</h1>

            <nav className="space-y-3">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 
                ${isActive
                                    ? 'bg-indigo-600 text-white shadow-lg translate-x-1'
                                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                                }`}
                        >
                            <span className="text-xl">{item.icon}</span>
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto pt-6 border-t border-gray-700">
                <p className="text-xs text-center text-gray-500">© 2024 UKL Frontend</p>
            </div>
        </aside>
    );
}