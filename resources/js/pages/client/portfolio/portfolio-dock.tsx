import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { Briefcase, Code2, Folder, Home, Mail } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface DockItem {
    href: `#${string}`;
    label: string;
    icon: LucideIcon;
}

const dockItems: DockItem[] = [
    { href: '#hero', label: 'Hero', icon: Home },
    { href: '#skills', label: 'Compétences', icon: Code2 },
    {
        href: '#experience',
        label: 'Expérience professionnelle',
        icon: Briefcase,
    },
    { href: '#projects', label: 'Projets réalisés', icon: Folder },
    { href: '#contact', label: 'Contact', icon: Mail },
];

function AppIcon({
    item,
    mouseX,
    compact,
}: {
    item: DockItem;
    mouseX: MotionValue<number>;
    compact: boolean;
}) {
    const ref = useRef<HTMLAnchorElement>(null);
    const distance = useTransform(mouseX, (value) => {
        const bounds = ref.current?.getBoundingClientRect();

        if (!bounds) {
            return Infinity;
        }

        return value - (bounds.left + window.scrollX + bounds.width / 2);
    });
    const baseWidth = compact ? 30 : 40;
    const maxWidth = compact ? 52 : 80;
    const widthSync = useTransform(
        distance,
        [-200, 0, 200],
        [baseWidth, maxWidth, baseWidth],
    );
    const width = useSpring(widthSync, {
        mass: 0.1,
        stiffness: 180,
        damping: 18,
    });
    const Icon = item.icon;

    return (
        <motion.a
            ref={ref}
            href={item.href}
            aria-label={item.label}
            title={item.label}
            style={{ width }}
            className="flex aspect-square shrink-0 items-center justify-center rounded-xl bg-white/80 text-slate-700 shadow-md ring-1 ring-slate-900/10 transition-colors hover:bg-white hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:bg-slate-700"
        >
            <Icon className="size-[55%]" aria-hidden="true" />
        </motion.a>
    );
}

export default function PortfolioDock() {
    const mouseX = useMotionValue(Number.POSITIVE_INFINITY);
    const [compact, setCompact] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(max-width: 380px)');
        const updateCompactMode = () => setCompact(mediaQuery.matches);

        updateCompactMode();
        mediaQuery.addEventListener('change', updateCompactMode);

        return () =>
            mediaQuery.removeEventListener('change', updateCompactMode);
    }, []);

    return (
        <nav
            aria-label="Navigation du portfolio"
            onMouseMove={(event) => mouseX.set(event.pageX)}
            onMouseLeave={() => mouseX.set(Number.POSITIVE_INFINITY)}
            className="pointer-events-auto flex w-fit items-end gap-1 rounded-2xl border border-white/60 bg-white/70 p-2 shadow-xl backdrop-blur-xl sm:gap-2 sm:p-3 dark:border-slate-700 dark:bg-slate-950/75"
        >
            {dockItems.map((item) => (
                <AppIcon
                    key={item.href}
                    item={item}
                    mouseX={mouseX}
                    compact={compact}
                />
            ))}
        </nav>
    );
}
