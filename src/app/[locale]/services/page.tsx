import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import { useTranslations } from 'next-intl';
import { ShoppingBag, Home, Users, Handshake } from 'lucide-react';

export default function Services() {
    const t = useTranslations('Services');

    const services = [
        {
            title: t('murabahaTitle'),
            description: t('murabahaDesc'),
            icon: <ShoppingBag className="w-8 h-8" />,
            href: '/contact?product=murabaha'
        },
        {
            title: t('ijaraTitle'),
            description: t('ijaraDesc'),
            icon: <Home className="w-8 h-8" />,
            href: '/contact?product=ijara'
        },
        {
            title: t('musharakahTitle'),
            description: t('musharakahDesc'),
            icon: <Users className="w-8 h-8" />,
            href: '/contact?product=musharakah'
        },
        {
            title: t('mudarabahTitle'),
            description: t('mudarabahDesc'),
            icon: <Handshake className="w-8 h-8" />,
            href: '/contact?product=mudarabah'
        }
    ];

    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-black-main transition-colors duration-300">
            <Header />
            <main className="flex-grow bg-gray-50 dark:bg-black-secondary transition-colors duration-300">
                <div className="container-custom py-16">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl font-bold font-heading text-black-main dark:text-white mb-4">{t('title')}</h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Transparent, Sharia-compliant financing solutions tailored to your needs.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {services.map((service, index) => (
                            <ServiceCard key={index} {...service} />
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
