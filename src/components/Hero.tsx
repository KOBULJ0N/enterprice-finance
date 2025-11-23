import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

export default function Hero() {
    const t = useTranslations('Hero');

    return (
        <section className="relative bg-white overflow-hidden">
            {/* Background Pattern - Subtle Islamic Geometry */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="islamic-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M0 20 L20 0 L40 20 L20 40 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#islamic-pattern)" />
                </svg>
            </div>

            <div className="container-custom pt-20 pb-24 lg:pt-32 lg:pb-40 relative z-10">
                <div className="max-w-3xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-black-main mb-6 leading-tight">
                        {t('headline')}
                    </h1>
                    <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                        {t('subheadline')}
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
                        <Link
                            href="/contact"
                            className="px-8 py-4 bg-primary text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 transition-all transform hover:-translate-y-1"
                        >
                            {t('contactBtn')}
                        </Link>
                        <Link
                            href="/services"
                            className="px-8 py-4 bg-white text-primary border-2 border-primary font-semibold rounded-lg hover:bg-blue-50 transition-all transform hover:-translate-y-1"
                        >
                            {t('servicesBtn')}
                        </Link>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center justify-center bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
                            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                            {t('registrationBadge')}
                        </div>
                        <div className="flex items-center justify-center bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
                            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                            {t('shariaBadge')}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
