import { Link } from '@/i18n/routing';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
    title: string;
    description: string;
    icon?: React.ReactNode;
    href: string;
}

export default function ServiceCard({ title, description, icon, href }: ServiceCardProps) {
    return (
        <div className="bg-white dark:bg-black-secondary p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-all duration-300 flex flex-col h-full group">
            <div className="mb-6 text-primary">
                {icon || (
                    <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                        <div className="w-6 h-6 bg-primary rounded-full opacity-20"></div>
                    </div>
                )}
            </div>
            <h3 className="text-xl font-bold font-heading text-black-secondary dark:text-white mb-3">{title}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow">{description}</p>
            <Link href={href} className="inline-flex items-center text-primary font-medium hover:text-blue-700 dark:hover:text-blue-400 transition-colors group">
                Learn more <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
        </div>
    );
}
