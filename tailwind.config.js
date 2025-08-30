    /** @type {import('tailwindcss').Config} */
    export default {
      content: [
        "./index.html",
        "./src/**/*.{js,jsx,ts,tsx}"
      ],
      theme: {
        extend: {
          colors: {
            primary: "hsl(209 37% 47%)",
            accent: "hsl(209 71% 59%)",
            bg: "hsl(0 0% 100%)",
            surface: "hsl(220 14% 97%)",
            textPrimary: "hsl(209 23% 27%)",
            textSecondary: "hsl(209 15% 52%)"
          },
          borderRadius: {
            sm: "4px",
            md: "8px",
            lg: "12px",
          },
          boxShadow: {
            sm: "0 1px 3px 0px hsla(0, 0%, 0%, 0.08)",
            md: "0 4px 6px -1px hsla(0, 0%, 0%, 0.1), 0 2px 4px -2px hsla(0, 0%, 0%, 0.1)"
          },
          container: {
            center: true,
            padding: "1.5rem"
          },
          transitionDuration: {
            100: "100ms",
            200: "200ms",
            400: "400ms"
          }
        }
      },
      plugins: []
    }