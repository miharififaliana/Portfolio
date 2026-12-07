import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { PortfolioProject } from '../types';

interface VideoModalProps {
    project: PortfolioProject;
    onClose: () => void;
}

/**
 * Lecteur vidéo en superposition (Échap, clic sur le fond ou bouton Fermer).
 */
export default function VideoModal({ project, onClose }: VideoModalProps) {
    const closeButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        closeButtonRef.current?.focus();

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    if (!project.presentation_video) {
        return null;
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={`Présentation vidéo de ${project.title}`}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-3xl"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="mb-3 flex items-center justify-between gap-4 text-white">
                    <h3 className="truncate text-lg font-bold">
                        {project.title}
                    </h3>
                    <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={onClose}
                        aria-label="Fermer la vidéo"
                        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                    >
                        <X className="size-5" aria-hidden />
                    </button>
                </div>

                <video
                    src={project.presentation_video}
                    controls
                    autoPlay
                    playsInline
                    className="aspect-video w-full rounded-2xl bg-black shadow-2xl"
                />
            </div>
        </div>
    );
}
