import { cn } from '@/lib/utils';
import { useEffect, useRef, useState } from 'react';

interface SkillProgressBarProps {
    name: string;
    proficiency: number;
    icon?: string | null;
    levelLabel?: string | null;
    /** Délai avant le début de l’animation (ms), pour un effet en cascade. */
    animationDelayMs?: number;
}

function clampProficiency(value: number): number {
    return Math.min(100, Math.max(0, Math.round(value)));
}

/**
 * Barre de progression accessible avec remplissage animé à l’entrée dans le viewport.
 */
export default function SkillProgressBar({
    name,
    proficiency,
    icon,
    levelLabel,
    animationDelayMs = 0,
}: SkillProgressBarProps) {
    const target = clampProficiency(proficiency);
    const [displayValue, setDisplayValue] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const rootRef = useRef<HTMLLIElement>(null);

    useEffect(() => {
        const node = rootRef.current;
        if (!node || hasAnimated) {
            return;
        }

        let timeoutId: ReturnType<typeof window.setTimeout> | undefined;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) {
                    return;
                }

                timeoutId = window.setTimeout(() => {
                    setDisplayValue(target);
                    setHasAnimated(true);
                }, animationDelayMs);

                observer.disconnect();
            },
            { threshold: 0.2, rootMargin: '0px 0px -5% 0px' },
        );

        observer.observe(node);

        return () => {
            observer.disconnect();
            if (timeoutId !== undefined) {
                window.clearTimeout(timeoutId);
            }
        };
    }, [animationDelayMs, hasAnimated, target]);

    const labelId = `skill-label-${name.replace(/\s+/g, '-').toLowerCase()}`;

    return (
        <li
            ref={rootRef}
            className={cn(
                portfolioSkillItem,
            )}
        >
            <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                    {icon && (
                        <span className="text-xl shrink-0 sm:text-2xl" aria-hidden>
                            {icon}
                        </span>
                    )}
                    <span
                        id={labelId}
                        className="truncate text-sm font-semibold sm:text-base"
                    >
                        {name}
                    </span>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                    {levelLabel && (
                        <span className="hidden rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium capitalize text-blue-700 sm:inline dark:bg-blue-950 dark:text-blue-300">
                            {levelLabel}
                        </span>
                    )}
                    <span
                        className="tabular-nums text-xs font-medium text-gray-500 sm:text-sm dark:text-gray-400"
                        aria-hidden
                    >
                        {displayValue}%
                    </span>
                </div>
            </div>

            <div
                role="progressbar"
                aria-labelledby={labelId}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={displayValue}
                aria-valuetext={`${displayValue} pour cent`}
                className={cn(
                    'h-3 w-full overflow-hidden rounded-full sm:h-3.5',
                    'bg-gray-200/90 dark:bg-gray-700/90',
                    'shadow-[inset_0_2px_6px_rgba(0,0,0,0.12)] dark:shadow-[inset_0_2px_8px_rgba(0,0,0,0.35)]',
                )}
            >
                <div
                    className={cn(
                        'h-full rounded-full',
                        'bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500',
                        'transition-[width] duration-[1.1s] ease-out',
                        'motion-reduce:transition-none',
                    )}
                    style={{ width: `${displayValue}%` }}
                />
            </div>
        </li>
    );
}

const portfolioSkillItem = cn(
    'list-none rounded-2xl border border-gray-100 bg-gray-50/80 p-4 sm:rounded-3xl sm:p-5',
    'dark:border-gray-800 dark:bg-gray-800/60',
);
