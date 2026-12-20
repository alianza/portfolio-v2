/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        pro: 'url("/pro.png")',
        personal: 'url("/personal.png")',
        academic: 'url("/academic.png")',
      },
      spacing: {
        header: '4em',
      },
      screens: {
        xs: '480px',
        name: '620px',
        nameFull: '720px',
      },
      boxShadow: {
        cmsPreviewFrame: '0 0 0 64px',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
