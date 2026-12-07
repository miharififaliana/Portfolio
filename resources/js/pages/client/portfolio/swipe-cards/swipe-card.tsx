import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import { Play } from 'lucide-react';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import type { PortfolioProject } from '../types';

const SWIPE_THRESHOLD = 100;
/** Rayon de l’arc de cercle suivi par les cartes. */
const ARC_RADIUS = 480;
/** Angle entre deux cartes posées sur l’arc. */
const ARC_STEP = 16;

interface SwipeCardProps {
    project: PortfolioProject;
    /** Position relative à la carte active : 0 = centre, négatif = gauche, positif = droite. */
    position: number;
    /** 1 = balayage vers la droite (précédent), -1 = vers la gauche (suivant). */
    onSwiped: (direction: 1 | -1) => void;
    onOpenVideo: (project: PortfolioProject) => void;
}

/**
 * Carte du carrousel circulaire. La carte active suit le doigt, puis le
 * carrousel pivote : les cartes glissent le long d’un arc de cercle.
 */
export default function SwipeCard({
    project,
    position,
    onSwiped,
    onOpenVideo,
}: SwipeCardProps) {
    const isFront = position === 0;
    const depth = Math.abs(position);
    const angle = position * ARC_STEP;
    const scale = 1 - depth * 0.035;
    const x = useMotionValue(0);
    const dragged = useRef(false);
    const dragEndTimer = useRef<number | undefined>(undefined);
    const rotate = useTransform(x, [-250, 0, 250], [-8, 0, 8]);

    // Position sur le cercle : rotation autour d’un pivot éloigné, puis
    // contre-rotation partielle pour que la carte reste lisible.
    const transform = [
        `translateY(${ARC_RADIUS}px)`,
        `rotate(${angle}deg)`,
        `translateY(-${ARC_RADIUS}px)`,
        `rotate(${-angle * 0.5}deg)`,
        `scale(${scale})`,
    ].join(' ');

    const handleDragEnd = (
        _event: MouseEvent | TouchEvent | PointerEvent,
        info: PanInfo,
    ) => {
        window.clearTimeout(dragEndTimer.current);
        dragEndTimer.current = window.setTimeout(() => {
            dragged.current = false;
        }, 250);

        if (Math.abs(info.offset.x) < SWIPE_THRESHOLD) {
            animate(x, 0, { type: 'spring', stiffness: 300, damping: 26 });

            return;
        }

        const direction: 1 | -1 = info.offset.x > 0 ? 1 : -1;

        // La carte revient au centre pendant que le carrousel pivote : les
        // deux mouvements se compensent et la carte suit l’arc.
        animate(x, 0, {
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
        });
        onSwiped(direction);
    };

    const openVideo = () => {
        // Un glissement peut aussi déclencher onTap : on l’ignore.
        if (dragged.current) {
            return;
        }

        if (project.presentation_video) {
            onOpenVideo(project);
        }
    };

    return (
        <div
            className="col-start-1 row-start-1 h-[28rem] w-[min(85vw,20rem)] sm:h-[30rem] sm:w-[22rem]"
            style={{
                zIndex: 10 - depth,
                transform,
                transition: 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
                pointerEvents: isFront ? 'auto' : 'none',
            }}
        >
            <motion.div
                className={cn(
                    'relative h-full w-full touch-pan-y select-none',
                    'rounded-2xl bg-white p-2 shadow-2xl',
                    'dark:bg-gray-900',
                    isFront
                        ? 'cursor-grab active:cursor-grabbing'
                        : undefined,
                )}
                style={{ x, rotate: isFront ? rotate : undefined }}
                drag={isFront ? 'x' : false}
                onDragStart={() => {
                    dragged.current = true;
                }}
                onDragEnd={handleDragEnd}
                onTap={isFront ? openVideo : undefined}
                role={
                    isFront && project.presentation_video ? 'button' : undefined
                }
                tabIndex={isFront && project.presentation_video ? 0 : -1}
                aria-hidden={!isFront}
                aria-label={
                    isFront && project.presentation_video
                        ? `Lire la présentation vidéo de ${project.title}`
                        : undefined
                }
                onKeyDown={(event) => {
                    if (
                        isFront &&
                        (event.key === 'Enter' || event.key === ' ')
                    ) {
                        event.preventDefault();
                        openVideo();
                    }
                }}
            >
                <div className="relative h-full w-full overflow-hidden rounded-lg bg-gradient-to-br from-slate-700 via-blue-800 to-teal-600">
                    {project.cover_image ? (
                        <img
                            src={project.cover_image}
                            alt={`Aperçu du projet ${project.title}`}
                            draggable={false}
                            className="h-full w-full object-cover"
                            loading={isFront ? 'eager' : 'lazy'}
                        />
                    ) : (
                        <div
                            className="flex h-full w-full items-center justify-center text-6xl"
                            aria-hidden
                        >
                            💼
                        </div>
                    )}

                    <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 pt-16 text-white"
                        aria-hidden={!isFront}
                    >
                        <h3 className="text-lg font-bold text-balance">
                            {project.title}
                        </h3>
                        {project.client && (
                            <p className="text-sm text-white/75">
                                @{project.client}
                            </p>
                        )}
                        {project.presentation_video && (
                            <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-white/85">
                                <Play
                                    className="size-3.5 fill-current"
                                    aria-hidden
                                />
                                Cliquez sur l’image pour la présentation
                            </p>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
