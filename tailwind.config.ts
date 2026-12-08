import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        linen: "#F5F8F3",
        paper: "#FFFFFF",
        cream: "#F7F1E4",
        rice: "#F2EDE3",
        kraft: "#D9C3A5",
        ink: "#2A2A26",
        inkSoft: "#5B564C",
        mossDeep: "#4F5A48",
        mossSoft: "#7C8770",
        clay: "#A8755C",
        clayDeep: "#8A5640",
        sand: "#CFD8C3",
        jungle: "#2A4F39",
        jungleDark: "#1E3D2B",
        coral: "#D9896A",
        marigold: "#F0D78C",
        espresso: "#223127",
        espressoSoft: "#55665B",
        moss: "#7FA07A",
        leaf: "#A8C49A",
      },
      fontFamily: {
        serif: [
          '"Iowan Old Style"',
          '"Palatino Linotype"',
          '"Book Antiqua"',
          "Palatino",
          "Georgia",
          "serif",
        ],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(34, 49, 39, 0.10)",
        card: "0 12px 40px rgba(20, 40, 28, 0.22)",
      },
      backgroundImage: {
        "warm-glow":
          "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(168, 196, 154, 0.28), transparent 70%), radial-gradient(ellipse 60% 40% at 85% 10%, rgba(231, 201, 122, 0.14), transparent 60%)",
      },
    },
  },
  plugins: [],
};
export default config;
