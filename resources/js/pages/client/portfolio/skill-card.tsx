import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import type { MouseEvent } from 'react';
import type { IconType } from 'react-icons';
import {
    SiDocker,
    SiFigma,
    SiGit,
    SiJavascript,
    SiLaravel,
    SiMongodb,
    SiMysql,
    SiNextdotjs,
    SiNodedotjs,
    SiPhp,
    SiPostgresql,
    SiPrisma,
    SiPython,
    SiReact,
    SiRedis,
    SiSass,
    SiSymfony,
    SiTailwindcss,
    SiTypescript,
    SiVuedotjs,
} from 'react-icons/si';
import { cn } from '@/lib/utils';

const skillIcons: Record<string, IconType> = {
    docker: SiDocker,
    figma: SiFigma,
    git: SiGit,
    javascript: SiJavascript,
    laravel: SiLaravel,
    mongodb: SiMongodb,
    mysql: SiMysql,
    nextjs: SiNextdotjs,
    nodejs: SiNodedotjs,
    php: SiPhp,
    postgresql: SiPostgresql,
    prisma: SiPrisma,
    python: SiPython,
    react: SiReact,
    redis: SiRedis,
    sass: SiSass,
    symfony: SiSymfony,
    tailwindcss: SiTailwindcss,
    typescript: SiTypescript,
    vuejs: SiVuedotjs,
};

/** Couleur principale de chaque technologie, utilisée en fond adouci. */
const skillAccents: Record<string, string> = {
    docker: '#2496ED',
    figma: '#F24E1E',
    git: '#F05032',
    javascript: '#F7DF1E',
    laravel: '#FF2D20',
    mongodb: '#47A248',
    mysql: '#4479A1',
    nextjs: '#111111',
    nodejs: '#5FA04E',
    php: '#777BB4',
    postgresql: '#4169E1',
    prisma: '#2D3748',
    python: '#3776AB',
    react: '#61DAFB',
    redis: '#FF4438',
    sass: '#CF649A',
    symfony: '#1A1A1A',
    tailwindcss: '#06B6D4',
    typescript: '#3178C6',
    vuejs: '#4FC08D',
};

const fallbackAccent = '#6366F1';

const spring = { stiffness: 150, damping: 20, mass: 0.1 };

interface SkillCardProps {
    name: string;
    icon?: string | null;
}

/**
 * Carte de compétence 3D : rotation suivant la souris, couches en relief
 * (translateZ) et retour à plat à la sortie du curseur.
 */
export default function SkillCard({ name, icon }: SkillCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springX = useSpring(mouseX, spring);
    const springY = useSpring(mouseY, spring);

    const rotateY = useTransform(springX, [-0.5, 0.5], ['-7.5deg', '7.5deg']);
    const rotateX = useTransform(springY, [-0.5, 0.5], ['7.5deg', '-7.5deg']);

    const iconKey = name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[\s._-]+/g, '');
    const SkillIcon = skillIcons[iconKey];
    const accent = skillAccents[iconKey] ?? fallbackAccent;

    /**
     * Mélange l'accent avec la teinte de base (`--skill-base`) pour un fond
     * doux : blanc en mode clair, blanc grisé en mode sombre.
     */
    const soften = (weight: number) =>
        `color-mix(in srgb, ${accent} ${weight}%, var(--skill-base, white))`;

    const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
        const card = cardRef.current;

        if (!card) {
            return;
        }

        const rect = card.getBoundingClientRect();
        const xPercent = (event.clientX - rect.left) / rect.width - 0.5;
        const yPercent = (event.clientY - rect.top) / rect.height - 0.5;

        mouseX.set(xPercent);
        mouseY.set(yPercent);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <div
            className="aspect-square w-full [perspective:1000px] [--skill-base:#ffffff] dark:[--skill-base:#cbd5e1]"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <motion.div
                ref={cardRef}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                    backgroundColor: soften(16),
                    borderColor: soften(30),
                    boxShadow: `0 16px 32px -24px ${accent}`,
                }}
                className={cn(
                    'relative h-full w-full overflow-visible rounded-2xl border',
                    'flex flex-col items-center justify-center gap-3 p-3',
                )}
            >
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_28%_18%,rgba(255,255,255,0.75),transparent_62%)] dark:bg-[radial-gradient(circle_at_28%_18%,rgba(255,255,255,0.3),transparent_62%)]"
                    style={{ transform: 'translateZ(25px)' }}
                />

                <div
                    className="relative flex size-12 items-center justify-center rounded-xl text-xl"
                    style={{
                        transform: 'translateZ(75px)',
                        backgroundColor: soften(22),
                        color: `color-mix(in srgb, ${accent} 82%, #111827)`,
                        boxShadow: `inset 0 0 0 1px ${soften(38)}`,
                    }}
                >
                    {SkillIcon ? (
                        <SkillIcon className="size-6" aria-hidden />
                    ) : (
                        <span aria-hidden>{icon ?? '💻'}</span>
                    )}
                </div>

                <div
                    className="relative w-full text-center"
                    style={{ transform: 'translateZ(50px)' }}
                >
                    <h3
                        className="truncate text-sm font-bold sm:text-base"
                        style={{
                            color: `color-mix(in srgb, ${accent} 72%, #111827)`,
                        }}
                    >
                        {name}
                    </h3>
                </div>
            </motion.div>
        </div>
    );
}
