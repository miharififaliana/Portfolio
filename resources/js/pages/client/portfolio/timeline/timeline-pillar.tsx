import { cn } from '@/lib/utils';

interface TimelinePillarProps {
    className?: string;
}

/**
 * Ligne verticale de la timeline. Sa hauteur est pilotée par le parent flex,
 * elle s’adapte donc à la hauteur de la carte d’événement.
 */
export default function TimelinePillar({ className }: TimelinePillarProps) {
    return (
        <div
            aria-hidden
            className={cn(
                'w-1 rounded-t-full rounded-b-full',
                'bg-gradient-to-b from-blue-500 to-teal-500',
                className,
            )}
        />
    );
}
