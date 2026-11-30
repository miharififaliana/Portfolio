import { cn } from '@/lib/utils';
import {
    portfolioCard,
    portfolioContainer,
    portfolioSection,
    portfolioSectionSubtitle,
    portfolioSectionTitle,
    portfolioSurface,
} from './portfolio-layout';
import type { PortfolioProject } from './types';

interface ProjectsSectionProps {
    projects: PortfolioProject[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
    if (projects.length === 0) {
        return null;
    }

    return (
        <section
            id="projects"
            className={cn(portfolioSection, 'scroll-mt-24', portfolioSurface)}
        >
            <div className={portfolioContainer}>
                <h2 className={cn(portfolioSectionTitle, 'mb-3 sm:mb-4')}>
                    Projets réalisés
                </h2>
                <p className={portfolioSectionSubtitle}>
                    Quelques-unes de mes réalisations
                </p>

                <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
                    {projects.map((project) => (
                        <li key={project.id} className="list-none">
                            <article
                                className={cn(
                                    portfolioCard,
                                    'group flex h-full flex-col overflow-hidden border-gray-100 bg-white p-0 transition-all duration-500 hover:border-gray-200 hover:shadow-xl',
                                    'dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700',
                                )}
                            >
                                <div className="relative h-40 bg-gradient-to-br from-gray-100 to-gray-200 sm:h-48 lg:h-56 dark:from-gray-800 dark:to-gray-700">
                                    <div
                                        className="absolute inset-0 flex items-center justify-center text-5xl opacity-10 sm:text-6xl"
                                        aria-hidden
                                    >
                                        💼
                                    </div>
                                </div>

                                <div className="flex flex-1 flex-col p-4 sm:p-6 lg:p-8">
                                    <header className="mb-3 flex flex-col gap-1 sm:mb-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                                        <h3 className="text-xl font-bold transition-colors group-hover:text-blue-600 sm:text-2xl dark:group-hover:text-blue-400">
                                            {project.title}
                                        </h3>
                                        {project.client && (
                                            <span className="shrink-0 text-sm text-gray-500 dark:text-gray-400">
                                                @{project.client}
                                            </span>
                                        )}
                                    </header>

                                    <p className="mb-4 line-clamp-3 text-sm text-gray-600 sm:mb-6 sm:text-base dark:text-gray-300">
                                        {project.description}
                                    </p>

                                    {project.role && (
                                        <p className="mb-3 text-sm font-medium text-blue-600 sm:mb-4 dark:text-blue-400">
                                            Rôle : {project.role}
                                        </p>
                                    )}

                                    {project.technologies.length > 0 && (
                                        <ul className="mb-6 flex flex-wrap gap-2 sm:mb-8">
                                            {project.technologies.map(
                                                (tech) => (
                                                    <li
                                                        key={tech}
                                                        className="list-none rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                                                    >
                                                        {tech}
                                                    </li>
                                                ),
                                            )}
                                        </ul>
                                    )}

                                    {(project.live_url ||
                                        project.github_url) && (
                                        <div className="mt-auto flex flex-col gap-2 sm:flex-row sm:gap-3">
                                            {project.live_url && (
                                                <a
                                                    href={project.live_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 rounded-xl bg-blue-600 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-blue-700 sm:rounded-2xl sm:py-3 sm:text-base"
                                                >
                                                    Voir le site
                                                </a>
                                            )}
                                            {project.github_url && (
                                                <a
                                                    href={project.github_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 rounded-xl border border-gray-300 py-2.5 text-center text-sm font-medium transition-colors hover:bg-gray-50 sm:rounded-2xl sm:py-3 sm:text-base dark:border-gray-600 dark:hover:bg-gray-800"
                                                >
                                                    Code source
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </article>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
