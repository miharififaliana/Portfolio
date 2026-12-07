export interface PortfolioUser {
    name: string;
    bio: string | null;
    avatar_url: string;
    email: string;
    location: string | null;
    availability: string | null;
    linkedin: string | null;
    github: string | null;
}

export interface PortfolioProject {
    id: number;
    title: string;
    description: string;
    client?: string;
    role?: string;
    start_date?: string;
    end_date?: string;
    status: string;
    github_url?: string;
    live_url?: string;
    cover_image?: string | null;
    presentation_video?: string | null;
    technologies: string[];
    duration?: string;
}

export interface PortfolioSkill {
    id: number;
    name: string;
    /** Niveau numérique 0–100 pour la barre de progression. */
    proficiency: number;
    /** Libellé textuel optionnel (expert, advanced, …). */
    level_label?: string | null;
    icon?: string | null;
}

export interface PortfolioExperience {
    id: number;
    company: string;
    company_logo?: string;
    description: string;
    technologies: string[];
    start_date: string;
    end_date?: string;
    is_current: boolean;
    period?: string;
}

export interface PortfolioData {
    user: PortfolioUser;
    projects: PortfolioProject[];
    skills: PortfolioSkill[];
    experiences: PortfolioExperience[];
}

export interface PortfolioPageProps {
    portfolio: PortfolioData;
}
