'use client';

import { Link, usePathname } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import LanguageSwitcher from './LanguageSwitcher';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Header() {
    const t = useTranslations('Navigation');
    const pathname = usePathname();
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const isActive = (path: string) => pathname === path;

    return (
        <header className="bg-white dark:bg-black-secondary shadow-sm sticky top-0 z-50 transition-colors duration-300">
            <div className="container-custom py-4 flex justify-between items-center">
                <Link href="/" className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-primary font-heading">EnterPrice Finance</span>
                </Link>

                <nav className="hidden md:flex space-x-8">
                    {[
                        { href: '/', label: 'home' },
                        { href: '/about', label: 'about' },
                        { href: '/services', label: 'services' },
                        { href: '/team', label: 'team' },
                        { href: '/contact', label: 'contact' },
                    ].map(({ href, label }) => (
                        <Link
                            key={href}
                            href={href}
                            className={`transition-colors ${isActive(href)
                                ? 'text-primary font-bold'
                                : 'text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary'
                                }`}
                        >
                            {t(label)}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center space-x-4">
                    {mounted && (
                        <button
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                            aria-label="Toggle Dark Mode"
                        >
                            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>
                    )}
                    <LanguageSwitcher />
                    <Link href="/contact" className="hidden md:inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-accent hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors">
                        {t('contact')}
                    </Link>
                </div>
            </div>
        </header>
    );
}
