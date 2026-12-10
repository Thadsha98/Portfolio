/** @type {import('tailwindcss').Config} */
// Theme colors come from Firebase as CSS variables (hex). Wrapping them in
// color-mix lets opacity modifiers like `bg-primary/10` work.
const themeColor = (v) => `color-mix(in srgb, var(${v}) calc(<alpha-value> * 100%), transparent)`;

export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: 'var(--background)',
                primary: themeColor('--primary'),
                secondary: themeColor('--secondary'),
                accent: themeColor('--accent'),
                text: 'var(--text)',
                muted: 'var(--text-muted)',
            },
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
                outfit: ['"Space Grotesk"', 'Inter', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
            },
        },
    },
    plugins: [],
}
