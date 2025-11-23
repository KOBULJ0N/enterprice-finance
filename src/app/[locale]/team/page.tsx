import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TeamCard from '@/components/TeamCard';
import { useTranslations } from 'next-intl';

export default function Team() {
    const t = useTranslations('Team');

    const team = [
        {
            name: 'Qudratbek Rustamov',
            role: t('qudratbekRole'),
            description: t('qudratbekDesc'),
            image: '/images/team-1.jpg' // Placeholder, user didn't provide team photos, will use fallback in component
        },
        {
            name: 'Azamxon Fayziddinov',
            role: t('azamxonRole'),
            description: t('azamxonDesc'),
            image: '/images/team-2.jpg'
        },
        {
            name: 'Executive Director', // Placeholder name as per prompt
            role: t('directorRole'),
            description: t('directorDesc'),
            image: '/images/team-3.jpg'
        }
    ];

    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-black-main transition-colors duration-300">
            <Header />
            <main className="flex-grow bg-white dark:bg-black-main">
                <div className="container-custom py-16">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl font-bold font-heading text-black-main dark:text-white mb-4">{t('title')}</h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Meet the experts dedicated to ethical and transparent finance.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {team.map((member, index) => (
                            <TeamCard key={index} {...member} />
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
