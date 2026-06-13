type Config = {
  content: string[];
  theme?: {
    extend?: {
      backgroundImage?: Record<string, string>;
      colors?: Record<string, Record<string, string>>;
    };
  };
  plugins?: unknown[];
};

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        dark: {
          bg: "#09090b", // Zinc-950
          card: "#18181b", // Zinc-900
          highlight: "#27272a", // Zinc-800
        }
      }
    },
  },
  plugins: [],
};
export default config;