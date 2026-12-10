// Theme palette (from Firestore themes/current) -> CSS variables.
// The last palette is cached in localStorage so a refresh paints the
// current theme immediately instead of flashing the default colors.
export const THEME_CACHE_KEY = 'portfolio-theme';

export function applyPalette(palette) {
    if (!palette?.primary) return;
    const root = document.documentElement;
    root.style.setProperty('--primary', palette.primary);
    root.style.setProperty('--secondary', palette.secondary || palette.primary);
    root.style.setProperty('--accent', palette.accent || palette.primary);
    // Reveals the boot spinner (index.html) now that the real theme color is set
    root.classList.add('theme-known');
}

export function cachePalette(palette) {
    try {
        localStorage.setItem(THEME_CACHE_KEY, JSON.stringify(palette));
    } catch { /* storage unavailable */ }
}

export function readCachedPalette() {
    try {
        return JSON.parse(localStorage.getItem(THEME_CACHE_KEY)) || null;
    } catch {
        return null;
    }
}
