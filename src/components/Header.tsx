import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
    const t = useTranslations('Navigation');

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container-custom py-4 flex justify-between items-center">
                <Link href="/" className="flex items-center space-x-2">
                    {/* Placeholder for Logo - replacing with text for now if image not available, but user uploaded images so I should use them if I can. 
               I will use a text fallback for now and add the image later or if I can reference it.
               The user uploaded images. I should check their paths.
               uploaded_image_0_1763893678147.png -> likely the logo.
               I will assume I need to copy them to public/images first.
           */}
                    <span className="text-2xl font-bold text-primary font-heading">EnterPrice Finance</span>
                </Link>

                <nav className="hidden md:flex space-x-8">
                    <Link href="/" className="text-gray-700 hover:text-primary transition-colors">{t('home')}</Link>
                    <Link href="/about" className="text-gray-700 hover:text-primary transition-colors">{t('about')}</Link>
                    <Link href="/services" className="text-gray-700 hover:text-primary transition-colors">{t('services')}</Link>
                    {/* <Link href="/products" className="text-gray-700 hover:text-primary transition-colors">{t('products')}</Link> Combined with Services usually or separate? Prompt says "Services & Products Page" so maybe one link. */}
                    <Link href="/team" className="text-gray-700 hover:text-primary transition-colors">{t('team')}</Link>
                    <Link href="/contact" className="text-gray-700 hover:text-primary transition-colors">{t('contact')}</Link>
                </nav>

                <div className="flex items-center space-x-4">
                    <LanguageSwitcher />
                    <Link href="/contact" className="hidden md:inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        {t('contact')}
                    </Link>
                </div>
            </div>
        </header>
    );
}
