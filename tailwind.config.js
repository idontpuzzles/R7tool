/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                // Semantic Colors (Mapped to CSS Variables)
                canvas: 'var(--color-canvas)',
                surface: 'var(--color-surface)',
                'surface-dim': 'var(--color-surface-dim)',
                'text-main': 'var(--color-text-main)',
                'text-dim': 'var(--color-text-dim)',
                border: 'var(--color-border)',
                'input-bg': 'var(--color-input-bg)',
                'input-border': 'var(--color-input-border)',

                // Brand Colors
                brand: {
                    primary: '#FB8429', // Lumen Orange
                    secondary: '#007981', // Teal (Secondary Action)
                    accent: '#2AEDE5', // Cyan (Info)
                    warning: '#F95E4A', // Deep Orange
                    note: '#FDD219', // Deep Yellow
                    dark: '#0F3133', // Dark Teal
                    light: '#F5F5F7', // Light Grey
                    grey: '#777777', // Body Grey
                    white: '#FFFFFF',
                    link: '#0C9ED9', // Lumen Blue (Links)
                }
            },
            fontFamily: {
                sans: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
