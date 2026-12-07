import ThemeToggle from '@/components/theme-toggle';
import { cn } from '@/lib/utils';
import ContactSection from './contact-section';
import ExperiencesSection from './experiences-section';
import HeroSection from './hero-section';
import PortfolioDock from './portfolio-dock';
import { portfolioSurfaceMuted } from './portfolio-layout';
import ProjectsSection from './projects-section';
import SkillsSection from './skills-section';
import type { PortfolioPageProps } from './types';

/**
 * Page portfolio — composition de sections responsives.
 * Chaque section gère son propre layout mobile / tablette / desktop.
 */
export default function Home({ portfolio }: PortfolioPageProps) {
    const { user, projects, skills, experiences } = portfolio;

    return (
        <div
            className={cn(
                'min-h-screen overflow-x-hidden text-foreground transition-colors duration-300',
                portfolioSurfaceMuted,
            )}
        >
            <HeroSection user={user} />
            <SkillsSection skills={skills} />
            <ExperiencesSection experiences={experiences} />
            <ProjectsSection projects={projects} />
            <ContactSection
                email={user.email}
                linkedin={user.linkedin}
                github={user.github}
            />
            <div className="pointer-events-none fixed inset-x-0 top-[max(1rem,env(safe-area-inset-top,0px))] z-[200] flex justify-center px-4">
                <div className="pointer-events-auto flex max-w-full items-center gap-2">
                    <PortfolioDock />
                    <ThemeToggle className="shrink-0" />
                </div>
            </div>
        </div>
    );
}
