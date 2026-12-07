import { Canvas } from '@react-three/fiber';
import { Github, Linkedin, Mail } from 'lucide-react';
import { Suspense } from 'react';
import { Model } from '@/components/Avatar';
import { cn } from '@/lib/utils';
import { portfolioContainer } from './portfolio-layout';
import type { PortfolioUser } from './types';

interface HeroSectionProps {
    user: PortfolioUser;
}

interface HeroAction {
    href: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    variant: 'secondary' | 'primary';
    external?: boolean;
}

// Des styles simplifiés et élégants basés sur l'opacité pour s'adapter au mode clair/sombre
const heroActionVariant = {
    secondary:
        'bg-white/10 text-white hover:bg-white/20 active:bg-white/25 border border-white/20',
    primary:
        'bg-white text-indigo-600 hover:bg-white/90 active:bg-white/80 dark:text-slate-900',
} as const;

/**
 * Actions du hero : Une rangée d'icônes alignée à gauche (ou centrée sur mobile)
 */
function HeroActions({ actions }: { actions: HeroAction[] }) {
    if (actions.length === 0) {
        return null;
    }

    return (
        <nav
            aria-label="Réseaux sociaux et contact"
            className="mt-6 w-full max-w-full min-w-0 sm:mt-8 md:mt-10"
        >
            {/* Flexbox simple pour aligner les icônes horizontalement */}
            <ul className="flex flex-wrap items-center justify-center gap-4 md:justify-start">
                {actions.map((action) => {
                    const Icon = action.icon;

                    return (
                        <li key={action.label}>
                            <a
                                href={action.href}
                                title={
                                    action.label
                                } /* Permet d'afficher le texte au survol de la souris */
                                aria-label={action.label}
                                {...(action.external
                                    ? {
                                          target: '_blank',
                                          rel: 'noopener noreferrer',
                                      }
                                    : {})}
                                className={cn(
                                    // Base commune pour des boutons icônes carrés/arrondis identiques
                                    'flex size-12 items-center justify-center rounded-xl shadow-sm transition-all duration-200',
                                    heroActionVariant[action.variant],
                                )}
                            >
                                <Icon className="size-5" />
                            </a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}

export default function HeroSection({ user }: HeroSectionProps) {
    // Association des icônes respectives à chaque action
    const actions: HeroAction[] = [
        ...(user.linkedin
            ? [
                  {
                      href: user.linkedin,
                      label: 'LinkedIn',
                      icon: Linkedin,
                      variant: 'secondary' as const,
                      external: true,
                  },
              ]
            : []),
        ...(user.github
            ? [
                  {
                      href: user.github,
                      label: 'GitHub',
                      icon: Github,
                      variant: 'secondary' as const,
                      external: true,
                  },
              ]
            : []),
        {
            href: '#contact',
            label: 'Me contacter',
            icon: Mail,
            variant: 'primary',
        },
    ];

    return (
        <section
            id="hero"
            className={cn(
                'relative isolate overflow-hidden text-white',
                // ☀️ Mode clair : Dégradé vif
                'bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500',
                // 🌙 Mode sombre : Dégradé profond
                'dark:from-indigo-950 dark:via-slate-950 dark:to-blue-900',
                'py-10 max-[380px]:py-8 sm:py-16 md:py-20 lg:py-24',
                'pt-24 sm:pt-24 md:pt-24 lg:pt-24',
                '[padding-bottom:max(2.5rem,env(safe-area-inset-bottom,0px))]',
            )}
        >
            <div
                className={cn(
                    portfolioContainer,
                    'min-w-0 text-center',
                    'md:grid md:grid-cols-3 md:items-center md:gap-8 md:text-left lg:gap-12',
                )}
            >
                <div
                    className="hero-avatar relative isolate mx-auto mb-5 h-[360px] w-full max-w-[300px] sm:mb-6 sm:h-[400px] sm:max-w-[340px] md:col-span-1 md:mb-0"
                    role="img"
                    aria-label={`Avatar 3D de ${user.name}`}
                >
                    {/* Mobile / tablette : plus de cercle, un fond blanc plein
                        largeur dont le bord inférieur s’aligne sur le bas de
                        l’avatar et qui remplit tout l’espace au-dessus. */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[100vh] w-[100vw] -translate-x-1/2 bg-white md:hidden dark:bg-slate-300"
                    />

                    {/* Desktop : le fond blanc est ancré sur la colonne de l’avatar
                        (mêmes repères que lui), donc les deux restent solidaires
                        à toute taille d’écran. */}
                    {/* Disque qui englobe l’avatar, centré sur lui. */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 hidden h-[240%] w-[115%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white md:block dark:bg-slate-300"
                    />
                    {/* Prolongement du blanc jusqu’au bord gauche de l’écran. */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute top-1/2 right-1/2 -z-10 hidden h-[240%] w-[100vw] -translate-y-1/2 bg-white md:block dark:bg-slate-300"
                    />

                    <Canvas camera={{ position: [0, 0, 3.8], fov: 32 }}>
                        <ambientLight intensity={1.5} />
                        <directionalLight position={[2, 4, 5]} intensity={2} />
                        <Suspense fallback={null}>
                            <Model position={[0, -0.72, 0]} scale={0.78} />
                        </Suspense>
                    </Canvas>
                </div>

                {/* Conteneur des informations */}
                <div className="md:col-span-2">
                    <h1
                        className={cn(
                            'mb-3 px-1 font-bold tracking-tight text-balance break-words',
                            'text-[clamp(1.375rem,6.5vw+0.75rem,2.25rem)]',
                            'sm:mb-4 sm:text-4xl md:text-5xl lg:text-6xl',
                        )}
                    >
                        {user.name}
                    </h1>

                    {user.bio && (
                        <p
                            className={cn(
                                'mx-auto mb-5 max-w-2xl px-1 leading-relaxed text-pretty break-words opacity-90 md:mx-0',
                                'text-[clamp(0.875rem,3.5vw+0.5rem,1.125rem)]',
                                'sm:mb-6 sm:text-lg md:mb-8 lg:text-xl',
                            )}
                        >
                            {user.bio}
                        </p>
                    )}

                    {(user.location || user.availability) && (
                        <div
                            className={cn(
                                'flex flex-col items-center justify-center gap-2 px-1',
                                'text-[clamp(0.8125rem,3vw+0.5rem,1rem)]',
                                'md:flex-row md:flex-wrap md:justify-start md:gap-x-6',
                            )}
                        >
                            {user.location && (
                                <p className="max-w-full text-pretty break-words">
                                    📍 {user.location}
                                </p>
                            )}
                            {user.availability && (
                                <p className="max-w-full text-center text-pretty break-words md:text-left">
                                    Disponible à partir du {user.availability}
                                </p>
                            )}
                        </div>
                    )}

                    <HeroActions actions={actions} />
                </div>
            </div>
        </section>
    );
}
