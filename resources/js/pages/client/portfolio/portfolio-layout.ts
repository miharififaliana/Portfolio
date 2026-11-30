import { cn } from '@/lib/utils';

/** Conteneur centré — padding safe-area pour encoches Android / iOS. */
export const portfolioContainer = cn(
    'mx-auto box-border w-full max-w-5xl min-w-0',
    'ps-[max(1rem,env(safe-area-inset-left,0px))] pe-[max(1rem,env(safe-area-inset-right,0px))]',
    'max-[380px]:ps-[max(0.75rem,env(safe-area-inset-left,0px))] max-[380px]:pe-[max(0.75rem,env(safe-area-inset-right,0px))]',
    'sm:ps-6 sm:pe-6 lg:ps-8 lg:pe-8',
);

/** Espacement vertical des sections selon la taille d'écran. */
export const portfolioSection = cn('py-12 sm:py-16 lg:py-20');

/** Titre de section — échelle fluide. */
export const portfolioSectionTitle = cn(
    'font-bold text-center tracking-tight',
    'text-2xl sm:text-3xl lg:text-4xl',
);

/** Sous-titre / description de section. */
export const portfolioSectionSubtitle = cn(
    'text-center text-gray-500 dark:text-gray-400',
    'text-sm sm:text-base',
    'mb-8 sm:mb-10 lg:mb-12',
    'max-w-2xl mx-auto px-2',
);

/** Carte avec padding et coins adaptés. */
export const portfolioCard = cn(
    'rounded-2xl sm:rounded-3xl',
    'p-4 sm:p-6 lg:p-8',
    'shadow-sm border border-gray-100 dark:border-gray-800',
);

/** Fond alterné clair (sections paires / impaires). */
export const portfolioSurface = cn('bg-white dark:bg-gray-900');

/** Fond alterné gris (sections paires / impaires). */
export const portfolioSurfaceMuted = cn('bg-gray-50 dark:bg-gray-950');

/** Bouton d'action du hero — cible tactile 48px (Material / Android). */
export const heroActionLink = cn(
    'box-border flex min-h-12 w-full max-w-full min-w-0 items-center justify-center',
    'px-4 py-3 text-sm font-medium sm:px-6 sm:text-base',
    'rounded-full transition-all',
    'touch-manipulation active:scale-[0.98]',
    '[-webkit-tap-highlight-color:transparent]',
);
