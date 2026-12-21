// Settings for building giya.css (the portal's styles).
// To rebuild after changing classes in index.html:
//   npx tailwindcss@3 -c tailwind.config.js -i input.css -o giya.css --minify
// input.css holds three lines: @tailwind base; @tailwind components; @tailwind utilities;
// Then change ?v=... on the giya.css line in index.html (and in sw.js) so phones load the new file.
module.exports = {
    content: ['./index.html'],
    theme: {
        extend: {
            colors: {
                indigo: { 50: '#FDF3F2', 100: '#FBE3E1', 200: '#F6C4C0', 300: '#EE9A93', 400: '#DF645B', 500: '#CB3B33', 600: '#B72929', 700: '#9A2121', 800: '#7E1C1C', 900: '#651919', 950: '#370A0A' },
                slate: { 50: '#FAF6F1', 100: '#F3EDE6', 200: '#E9DFD6', 300: '#D6C8BC', 400: '#A8968A', 500: '#7D6B61', 600: '#5E4F47', 700: '#463A34', 800: '#2F2623', 900: '#221B19' },
                gold: { 50: '#FEF7E6', 100: '#FDEBC2', 200: '#FADB94', 300: '#F7CC6E', 400: '#F2B33D', 500: '#E09A18', 600: '#B97C0E', 700: '#93600B' },
                ink: '#2A1F1D',
                paper: '#FAF6F1'
            },
            fontFamily: {
                sans: ['Figtree', 'system-ui', 'sans-serif'],
                display: ['"Bricolage Grotesque"', 'Figtree', 'system-ui', 'sans-serif']
            }
        }
    }
};
