import { useTranslations } from 'next-intl';

export default function Timeline() {
    const t = useTranslations('Hero'); // Using Hero badges for dates as per prompt logic, or I should use About messages.
    // Actually, the prompt specified specific dates in About page section.
    // "12.03.2025 — Official registration", "16.04.2025 — Sharia Board approval"

    const events = [
        { date: '12.03.2025', title: 'Official Registration', description: 'EnterPrice Finance officially registered as a microfinance organization.' },
        { date: '16.04.2025', title: 'Sharia Board Approval', description: 'Received official certification for Sharia-compliant operations.' }
    ];

    return (
        <div className="relative border-l-2 border-primary/20 ml-4 md:ml-6 space-y-12 my-12">
            {events.map((event, index) => (
                <div key={index} className="relative pl-8 md:pl-12">
                    <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white dark:bg-black-main border-4 border-primary"></span>
                    <div className="flex flex-col sm:flex-row sm:items-center mb-2">
                        <span className="text-sm font-bold text-primary uppercase tracking-wider mb-1 sm:mb-0 sm:mr-4 bg-blue-50 dark:bg-blue-900/20 px-3 py-1 rounded-full w-fit">
                            {event.date}
                        </span>
                        <h3 className="text-lg font-bold text-black-secondary dark:text-white">{event.title}</h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{event.description}</p>
                </div>
            ))}
        </div>
    );
}
