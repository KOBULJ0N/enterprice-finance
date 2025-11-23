interface TeamCardProps {
    name: string;
    role: string;
    description: string;
    image?: string;
}

export default function TeamCard({ name, role, description, image }: TeamCardProps) {
    return (
        <div className="bg-white dark:bg-black-secondary rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-all duration-300">
            <div className="aspect-[4/3] bg-gray-100 dark:bg-gray-800 relative overflow-hidden">
                {image ? (
                    <img src={image} alt={name} className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500">
                        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    </div>
                )}
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold font-heading text-black-main dark:text-white mb-1">{name}</h3>
                <p className="text-primary font-medium mb-4">{role}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{description}</p>
            </div>
        </div>
    );
}
