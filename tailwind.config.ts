import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Syne', 'sans-serif'],
            },
            colors: {
                obsidian: '#0a0a0a',
                charcoal: '#121212',
                gold: {
                    400: '#d4af37',
                    500: '#c5a028',
                    600: '#b08d26',
                },
                concrete: '#f3f4f6',
            },
            animation: {
                'fade-up': 'fadeUp 1s cubic-bezier(0.2, 1, 0.3, 1) forwards',
                'reveal': 'reveal 1.5s cubic-bezier(0.77, 0, 0.175, 1) forwards',
                'scale-in': 'scaleIn 1.5s cubic-bezier(0.2, 1, 0.3, 1) forwards',
            },
            keyframes: {
                fadeUp: {
                    '0%': { opacity: '0', transform: 'translateY(60px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                reveal: {
                    '0%': { clipPath: 'inset(100% 0 0 0)' },
                    '100%': { clipPath: 'inset(0 0 0 0)' },
                },
                scaleIn: {
                    '0%': { transform: 'scale(1.1)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
            },
        },
    },
    plugins: [],
};

export default config;
