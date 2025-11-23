import { useTranslations } from 'next-intl';

export default function Footer() {
    const t = useTranslations('Footer');
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-black-secondary text-white py-8">
            <div className="container-custom">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <span className="text-xl font-bold font-heading">EnterPrice Finance</span>
                        <p className="text-gray-400 text-sm mt-1">
                            &copy; {currentYear} EnterPrice Finance. {t('rights')}
                        </p>
                    </div>
                    <div className="flex space-x-6">
                        {/* Social Links or Quick Links could go here */}
                    </div>
                </div>
            </div>
        </footer>
    );
}
