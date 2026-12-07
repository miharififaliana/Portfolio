import { cn } from '@/lib/utils';
import {
    portfolioContainer,
    portfolioSection,
    portfolioSectionSubtitle,
    portfolioSectionTitle,
    portfolioSurface,
} from './portfolio-layout';
import SwipeDeck from './swipe-cards/swipe-deck';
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
                    Balayez les cartes pour parcourir mes réalisations
                </p>

                <div className="mt-8 sm:mt-10">
                    <SwipeDeck projects={projects} />
                </div>
            </div>
        </section>
    );
}
