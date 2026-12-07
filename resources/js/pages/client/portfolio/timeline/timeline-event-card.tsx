import { cn } from '@/lib/utils';
import type { PortfolioExperience } from '../types';

interface TimelineEventCardProps {
    experience: PortfolioExperience;
}

function CompanyLogo({ experience }: { experience: PortfolioExperience }) {
    const logoClass = 'size-10 shrink-0 sm:size-12';

    if (experience.company_logo) {
        return (
            <img
                src={experience.company_logo}
                alt=""
                className={cn(logoClass, 'rounded-xl object-contain')}
            />
        );
    }

    return (
        <div
            className={cn(
                logoClass,
                'flex items-center justify-center rounded-xl border bg-white text-lg font-bold text-blue-600 shadow-sm',
                'dark:border-gray-700 dark:bg-gray-800 dark:text-blue-400',
            )}
            aria-hidden
        >
            {experience.company.charAt(0)}
        </div>
    );
}

/**
 * Carte d’événement de la timeline : titre, sous-titre, description et
 * technologies, avec effet de survol (ombre + léger déplacement).
 */
export default function TimelineEventCard({
    experience,
}: TimelineEventCardProps) {
    return (
        <article
            className={cn(
                'flex w-full flex-col gap-3 rounded-xl p-4',
                'border border-gray-100 bg-white shadow-md',
                'dark:border-gray-800 dark:bg-gray-900',
                'transition-all duration-300 ease-in-out',
                'hover:translate-y-1 hover:shadow-2xl',
                'md:max-w-md',
            )}
        >
            <header className="flex items-center gap-3">
                <CompanyLogo experience={experience} />
                <div className="flex min-w-0 flex-col gap-1">
                    <h3 className="text-lg font-bold text-balance sm:text-xl">
                        {experience.company}
                    </h3>
                    {experience.period && (
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            {experience.period}
                        </p>
                    )}
                </div>
            </header>

            {experience.description && (
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {experience.description}
                </p>
            )}

            {experience.technologies.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech) => (
                        <li
                            key={tech}
                            className="list-none rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                        >
                            {tech}
                        </li>
                    ))}
                </ul>
            )}
        </article>
    );
}
