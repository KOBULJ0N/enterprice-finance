import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { useTranslations } from 'next-intl';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Contact() {
    const t = useTranslations('Contact');

    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-black-main transition-colors duration-300">
            <Header />
            <main className="flex-grow bg-gray-50 dark:bg-black-secondary transition-colors duration-300">
                <div className="container-custom py-16">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl font-bold font-heading text-black-main dark:text-white mb-4">{t('title')}</h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Get in touch with us to learn more about our Sharia-compliant financial solutions.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div>
                            <div className="bg-white dark:bg-black-main p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 mb-8">
                                <h3 className="text-xl font-bold font-heading text-black-main dark:text-white mb-6">Contact Information</h3>
                                <div className="space-y-6">
                                    <div className="flex items-start">
                                        <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                                            <MapPin className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-black-secondary dark:text-white">Address</p>
                                            <p className="text-gray-600 dark:text-gray-400">Tashkent, Uzbekistan (Full address to be added)</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                                            <Phone className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-black-secondary dark:text-white">Phone</p>
                                            <p className="text-gray-600 dark:text-gray-400">+998 (XX) XXX-XX-XX</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                                            <Mail className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-black-secondary dark:text-white">Email</p>
                                            <p className="text-gray-600 dark:text-gray-400">info@enterprice-finance.uz</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
