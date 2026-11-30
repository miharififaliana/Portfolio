import { cn } from '@/lib/utils';
import {
    portfolioContainer,
    portfolioSection,
    portfolioSectionTitle,
    portfolioSurface,
} from './portfolio-layout';
import SkillProgressBar from './skill-progress-bar';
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
                    className="mx-auto grid w-full max-w-3xl list-none gap-4 sm:gap-5"
                    role="list"
                >
                    {skills.map((skill, index) => (
                        <SkillProgressBar
                            key={skill.id}
                            name={skill.name}
                            proficiency={skill.proficiency}
                            icon={skill.icon}
                            levelLabel={skill.level_label}
                            animationDelayMs={index * 80}
                        />
                    ))}
                </ul>
            </div>
        </section>
    );
}
