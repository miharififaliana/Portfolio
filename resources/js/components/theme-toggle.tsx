import { Moon, Sun } from 'lucide-react';
import type { ButtonHTMLAttributes } from 'react';
import { useAppearance } from '@/hooks/use-appearance';
import { cn } from '@/lib/utils';

interface ThemeToggleProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** When true, the button is pinned to the viewport (top-right). */
    fixed?: boolean;
}

/**
 * Light / Dark mode toggle button.
 *
 * Relies on the global `useAppearance` store, which:
 *  1. Persists the choice in localStorage (client) and a cookie (SSR hydration).
 *  2. Toggles the `dark` class on `<html>` so Tailwind `dark:` variants apply.
 *  3. Sets `color-scheme` on the root element for native form controls / scrollbars.
 *
 * This component intentionally switches only between explicit `light` and `dark`
 * modes (not `system`) so each click produces a predictable result.
 */
export default function ThemeToggle({
    className,
    fixed = false,
    ...props
}: ThemeToggleProps) {
    const { resolvedAppearance, updateAppearance } = useAppearance();

    /**
     * `resolvedAppearance` is the *effective* theme after resolving `system`
     * against `prefers-color-scheme`. We flip based on that value so users
     * who previously chose "system" still get an intuitive toggle experience.
     */
    const isDark = resolvedAppearance === 'dark';

    const handleToggle = (): void => {
        updateAppearance(isDark ? 'light' : 'dark');
    };

    return (
        <button
            type="button"
            onClick={handleToggle}
            aria-label={
                isDark ? 'Activer le mode clair' : 'Activer le mode sombre'
            }
            aria-pressed={isDark}
            className={cn(
                // Base: circular control with subtle glass effect
                'relative inline-flex size-9 items-center justify-center rounded-full',
                'border border-gray-200/80 bg-white/90 text-gray-700 shadow-sm backdrop-blur-sm',
                'transition-all duration-200',
                'hover:bg-white hover:shadow-md active:scale-95',
                'focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:outline-none',
                // Dark-mode styling for the button itself
                'dark:border-gray-700/80 dark:bg-gray-900/90 dark:text-gray-200',
                'dark:hover:bg-gray-800 dark:focus-visible:ring-offset-gray-950',
                // Optional fixed placement for public pages (portfolio, landing, etc.)
                fixed &&
                    cn(
                        'fixed end-4 top-4 z-50',
                        'top-[max(1rem,env(safe-area-inset-top,0px))]',
                        'end-[max(1rem,env(safe-area-inset-right,0px))]',
                    ),
                className,
            )}
            {...props}
        >
            {/*
             * Both icons are rendered; CSS opacity handles the cross-fade so
             * the swap feels smooth without remounting Lucide SVG nodes.
             */}
            <Sun
                aria-hidden
                className={cn(
                    'absolute size-4 transition-all duration-300',
                    isDark
                        ? 'scale-0 rotate-90 opacity-0'
                        : 'scale-100 rotate-0 opacity-100',
                )}
            />
            <Moon
                aria-hidden
                className={cn(
                    'absolute size-4 transition-all duration-300',
                    isDark
                        ? 'scale-100 rotate-0 opacity-100'
                        : 'scale-0 -rotate-90 opacity-0',
                )}
            />
        </button>
    );
}
