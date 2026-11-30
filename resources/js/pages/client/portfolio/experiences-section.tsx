import { cn } from '@/lib/utils';
import {
    portfolioCard,
    portfolioContainer,
    portfolioSection,
    portfolioSectionTitle,
    portfolioSurfaceMuted,
} from './portfolio-layout';
import type { PortfolioExperience } from './types';

interface ExperiencesSectionProps {
    experiences: PortfolioExperience[];
}

function ExperienceLogo({ experience }: { experience: PortfolioExperience }) {
    const logoClass = 'size-12 shrink-0 sm:size-14 lg:size-16';

    if (experience.company_logo) {
        return (
            <img
                src={experience.company_logo}
                alt=""
                className={cn(logoClass, 'object-contain')}
            />
        );
    }

    return (
        <div
            className={cn(
                logoClass,
                'flex items-center justify-center rounded-xl border bg-white text-2xl shadow-sm sm:rounded-2xl sm:text-3xl',
                'dark:border-gray-700 dark:bg-gray-800',
            )}
            aria-hidden
        >
            {experience.company.charAt(0)}
        </div>
    );
}

export default function ExperiencesSection({
    experiences,
}: ExperiencesSectionProps) {
    if (experiences.length === 0) {
        return null;
    }

    return (
        <section
            id="experience"
            className={cn(
                portfolioSection,
                'scroll-mt-24',
                portfolioSurfaceMuted,
            )}
        >
            <div className={portfolioContainer}>
                <h2
                    className={cn(
                        portfolioSectionTitle,
                        'mb-8 sm:mb-10 lg:mb-12',
                    )}
                >
                    Expériences professionnelles
                </h2>

                <ul className="space-y-6 sm:space-y-8 lg:space-y-10">
                    {experiences.map((exp) => (
                        <li
                            key={exp.id}
                            className="flex list-none flex-col gap-4 sm:flex-row sm:gap-6 lg:gap-8"
                        >
                            <article
                                className={cn(
                                    portfolioCard,
                                    'min-w-0 flex-1 bg-white dark:bg-gray-900',
                                )}
                            >
                                <header>
                                    <h3 className="text-xl font-bold sm:text-2xl">
                                        {exp.company}
                                    </h3>
                                    {exp.period && (
                                        <p className="mt-1 text-sm text-gray-500 sm:text-base dark:text-gray-400">
                                            {exp.period}
                                        </p>
                                    )}
                                </header>

                                <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:mt-6 sm:text-base dark:text-gray-300">
                                    {exp.description}
                                </p>

                                {exp.technologies.length > 0 && (
                                    <div className="mt-4 sm:mt-6">
                                        <p className="mb-2 text-xs text-gray-500 sm:mb-3 sm:text-sm dark:text-gray-400">
                                            Technologies utilisées :
                                        </p>
                                        <ul className="flex flex-wrap gap-2">
                                            {exp.technologies.map((tech) => (
                                                <li
                                                    key={tech}
                                                    className="list-none rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700 sm:px-4 sm:py-1.5 sm:text-sm dark:bg-gray-800 dark:text-gray-300"
                                                >
                                                    {tech}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </article>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
