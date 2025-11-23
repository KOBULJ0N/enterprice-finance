import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Timeline from '@/components/Timeline';
import { useTranslations } from 'next-intl';

export default function About() {
    const t = useTranslations('About');

    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-black-main transition-colors duration-300">
            <Header />
            <main className="flex-grow">
                <div className="bg-blue-50 dark:bg-blue-900/10 py-16 transition-colors duration-300">
                    <div className="container-custom">
                        <h1 className="text-4xl font-bold font-heading text-black-main dark:text-white mb-6">{t('title')}</h1>
                        <div className="bg-white dark:bg-black-secondary p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 max-w-4xl">
                            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                                {t('description')}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="container-custom py-16">
                    <h2 className="text-3xl font-bold font-heading text-black-main dark:text-white mb-8">{t('timelineTitle')}</h2>
                    <Timeline />
                </div>
            </main>
            <Footer />
        </div>
    );
}
