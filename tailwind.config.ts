import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        container: {
            center: true,
            padding: '1rem'
        },
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: "#1A73E8",
                secondary: "#34A853",
            },
            fontFamily: {
                sans: ['var(--font-inter)'],
                display: ['var(--font-poppins)'],
            }
        },
    },
    plugins: [],
};
export default config;
