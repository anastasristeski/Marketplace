import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        // Your files here
    ],
    theme: {
        extend: {
            fontFamily: {
                'source-serif': ['Source Serif Pro', ...defaultTheme.fontFamily.serif],
            },
        },
    },
    plugins: [],
};