import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import type { PortfolioProject } from '../types';
import SwipeCard from './swipe-card';
import VideoModal from './video-modal';

interface SwipeDeckProps {
    projects: PortfolioProject[];
}

/**
 * Carrousel de projets en boucle : glisser à gauche passe au projet suivant,
 * glisser à droite revient au précédent, la dernière carte enchaîne sur la
 * première. Un tap sur l’image lance la vidéo de présentation.
 */
export default function SwipeDeck({ projects }: SwipeDeckProps) {
    const [index, setIndex] = useState(0);
    const [videoProject, setVideoProject] = useState<PortfolioProject | null>(
        null,
    );

    const total = projects.length;
    // Nombre de cartes visibles de chaque côté de la carte active.
    const maxOffset = Math.min(2, Math.floor((total - 1) / 2));
    const visibleProjects = Array.from(
        { length: maxOffset * 2 + 1 },
        (_, i) => {
            const position = i - maxOffset;

            return {
                project: projects[
                    ((index + position) % total + total) % total
                ],
                position,
            };
        },
    );

    const goTo = (next: number) => {
        setIndex(((next % total) + total) % total);
    };

    /** 1 = balayage vers la droite (carte précédente), -1 = vers la gauche. */
    const handleSwiped = (direction: 1 | -1) => {
        goTo(index + (direction === 1 ? -1 : 1));
    };

    return (
        <div className="flex flex-col items-center gap-6">
            <div className="grid place-items-center pt-4 pb-24">
                {visibleProjects.map(({ project, position }) => (
                    <SwipeCard
                        key={project.id}
                        project={project}
                        position={position}
                        onSwiped={handleSwiped}
                        onOpenVideo={setVideoProject}
                    />
                ))}
            </div>

            <div className="flex flex-col items-center gap-2 text-center text-sm text-gray-500 dark:text-gray-400">
                <p>
                    Glissez à gauche pour avancer, à droite pour revenir • le
                    carrousel tourne en boucle • cliquez sur l’image pour la
                    présentation vidéo
                </p>
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={() => goTo(index - 1)}
                        aria-label="Projet précédent"
                        className="inline-flex size-9 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
                    >
                        <ChevronLeft className="size-4" aria-hidden />
                    </button>
                    <p className="text-xs tabular-nums">
                        Carte {index + 1} sur {total}
                    </p>
                    <button
                        type="button"
                        onClick={() => goTo(index + 1)}
                        aria-label="Projet suivant"
                        className="inline-flex size-9 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
                    >
                        <ChevronRight className="size-4" aria-hidden />
                    </button>
                </div>
            </div>

            {videoProject && (
                <VideoModal
                    project={videoProject}
                    onClose={() => setVideoProject(null)}
                />
            )}
        </div>
    );
}
