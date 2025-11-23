import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Timeline from '@/components/Timeline';
import { useTranslations } from 'next-intl';

export default function About() {
    const t = useTranslations('About');

    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow">
                <div className="bg-blue-50 py-16">
                    <div className="container-custom">
                        <h1 className="text-4xl font-bold font-heading text-black-main mb-6">{t('title')}</h1>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 max-w-4xl">
                            <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">
                                {t('description')}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="container-custom py-16">
                    <h2 className="text-3xl font-bold font-heading text-black-main mb-8">{t('timelineTitle')}</h2>
                    <Timeline />
                </div>
            </main>
            <Footer />
        </div>
    );
}
