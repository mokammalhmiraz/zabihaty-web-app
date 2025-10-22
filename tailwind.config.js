/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '320px',
        // => @media (min-width: 320px) { ... }
        'ms': '375px',
        // => @media (min-width: 375px) { ... }
        'ml': '425px',
        // => @media (min-width: 425px) { ... }
        'sm': '640px',
        // => @media (min-width: 640px) { ... }
        'md': '768px',
        // => @media (min-width: 768px) { ... }
        'lg': '1024px',
        // => @media (min-width: 1024px) { ... }
        'xl': '1280px',
        // => @media (min-width: 1280px) { ... }
        '2xl': '1536px',
        // => @media (min-width: 1536px) { ... }
      },
      height: {
        '15': '15px',
        '25': '25px',
        '59': '50px',
      },
      margin: {
        '70px': '70px',
        '100px': '100px',
      },
      zIndex: {
        '100': '100',
      },
      spacing: {
        '30': '30px',
        '40': '40px',
        '50': '50px',
        '79': '70px',
      },
      inset: {
        '30': '30px',
        '50': '50px',
      },
      rotate: {
        '7': '7deg',
      },
      backgroundImage: {
        'login-pattern': "url('/assets/Auth/login.png')",
        // 'forgotpassword-banner': "url('/assets/Auth/forgotpasswordposter.png')",
      },
      fontFamily: {
          'dm': [ 'DM Sans', 'sans-serif'],
      },
      fontSize: {
        "7":"7px",
        "10":"10px",
        "11":"11px",
        "13":"13px",
        "16":"16px",
        "18":"18px",
        "20":"20px",
        "22":"22px",
        "25":"25px",
        "28":"28px",
        "30":"30px",
        "36":"36px",
        "39":"39px",
        "40":"40px",
        "49":"49px",
        "50":"50px",
        "50":"50px",
      },
      maxWidth: {
        'container': '1920px',
      },
      width: {
        '3/8': '48%',
        '150': '150px',
        'DealProduct':'25%',
      },
      colors:{
      'offwhite':'#FFF0EA',
      'dark':'#000000',
      'light-ash':'#D0D0D0',
      'ash':'#E9E9E9',
      'maroon-red':' #980000',
      'dark-green':'#003725',
      'pale-green':'#E6EBE9',
      'offwhite':'#E6EBE9',
      'ash-black':'#1C1C1C',
      'pale-yellow':'#F6C311',
      'light-green':'#D3FFD3',
      'green':'#266726',
      'darkash':'#878181',
      background: "var(--background)",
      foreground: "var(--foreground)",
      },
      padding: {
        '20': '20px',
        '30': '30px',
        '40': '40px',
        '50': '50px',
        '70': '70px',
        '80': '80px',
        '100': '100px',
        '140': '140px',
      }
    },
  },
  plugins: [],
};