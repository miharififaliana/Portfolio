import { cn } from '@/lib/utils';

interface TimelineCircleProps {
    className?: string;
}

/**
 * Point d’étape de la timeline.
 */
export default function TimelineCircle({ className }: TimelineCircleProps) {
    return (
        <div
            aria-hidden
            className={cn(
                'mx-auto h-4 w-4 shrink-0 rounded-full',
                'bg-gradient-to-r from-blue-500 to-teal-500',
                'ring-4 ring-gray-50 dark:ring-gray-950',
                className,
            )}
        />
    );
}
