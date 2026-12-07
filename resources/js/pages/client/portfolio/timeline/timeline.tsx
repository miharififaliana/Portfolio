import { cn } from '@/lib/utils';
import type { PortfolioExperience } from '../types';
import TimelineCircle from './timeline-circle';
import TimelineEventCard from './timeline-event-card';
import TimelinePillar from './timeline-pillar';

interface TimelineProps {
    experiences: PortfolioExperience[];
}

/**
 * Timeline responsive : grille [1fr_auto_1fr] sur desktop (cartes alternées
 * à gauche / à droite du pilier central), rail à gauche sur mobile.
 */
export default function Timeline({ experiences }: TimelineProps) {
    if (experiences.length === 0) {
        return null;
    }

    return (
        <div className="relative">
            {experiences.map((experience, index) => {
                const isLeft = index % 2 === 0;

                return (
                    <div
                        key={experience.id}
                        className={cn(
                            'grid grid-cols-[auto_1fr] items-stretch gap-x-4',
                            'md:grid-cols-[1fr_auto_1fr] md:gap-x-0',
                        )}
                    >
                        {/* Rail central : pilier + cercle d’étape */}
                        <div className="col-start-1 row-start-1 flex flex-col items-center md:col-start-2">
                            <TimelinePillar
                                className={cn(
                                    'h-6 shrink-0',
                                    index === 0 && 'invisible',
                                )}
                            />
                            <TimelineCircle />
                            <TimelinePillar className="flex-1" />
                        </div>

                        {/* Carte d’événement, alternée à gauche / à droite */}
                        <div
                            className={cn(
                                'col-start-2 row-start-1 pb-8 md:pb-10',
                                isLeft
                                    ? 'md:col-start-1 md:row-start-1 md:me-8 md:flex md:justify-end'
                                    : 'md:col-start-3 md:ms-8 md:flex md:justify-start',
                            )}
                        >
                            <TimelineEventCard experience={experience} />
                        </div>
                    </div>
                );
            })}

            {/* Cercle de fin */}
            <div className="grid grid-cols-[auto_1fr] md:grid-cols-[1fr_auto_1fr]">
                <div className="col-start-1 flex justify-center md:col-start-2">
                    <TimelineCircle />
                </div>
            </div>
        </div>
    );
}
