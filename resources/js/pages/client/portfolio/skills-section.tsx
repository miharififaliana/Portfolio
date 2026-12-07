import { cn } from '@/lib/utils';
import {
    portfolioContainer,
    portfolioSection,
    portfolioSectionTitle,
    portfolioSurface,
} from './portfolio-layout';
import SkillCard from './skill-card';
import type { PortfolioSkill } from './types';

interface SkillsSectionProps {
    skills: PortfolioSkill[];
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
    if (skills.length === 0) {
        return null;
    }

    return (
        <section
            id="skills"
            className={cn(portfolioSection, 'scroll-mt-24', portfolioSurface)}
            aria-labelledby="skills-heading"
        >
            <div className={portfolioContainer}>
                <h2
                    id="skills-heading"
                    className={cn(
                        portfolioSectionTitle,
                        'mb-8 sm:mb-10 lg:mb-12',
                    )}
                >
                    Compétences
                </h2>

                <ul
                    className="mx-auto grid w-full list-none grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4"
                    role="list"
                >
                    {skills.map((skill) => (
                        <li key={skill.id} className="list-none">
                            <SkillCard name={skill.name} icon={skill.icon} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
