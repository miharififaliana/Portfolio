import { cn } from '@/lib/utils';
import {
    portfolioContainer,
    portfolioSection,
    portfolioSectionTitle,
    portfolioSurfaceMuted,
} from './portfolio-layout';
import Timeline from './timeline/timeline';
import type { PortfolioExperience } from './types';

interface ExperiencesSectionProps {
    experiences: PortfolioExperience[];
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

                <Timeline experiences={experiences} />
            </div>
        </section>
    );
}
