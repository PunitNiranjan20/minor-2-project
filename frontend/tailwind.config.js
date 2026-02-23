export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f5f7ff",
          100: "#e9edff",
          500: "#2643e9",
          600: "#1d35bd"
        }
      },
      boxShadow: {
        soft: "0 10px 35px -18px rgba(15, 23, 42, 0.45)"
      },
      backgroundImage: {
        mesh: "radial-gradient(circle at 0% 0%, rgba(38, 67, 233, 0.16), transparent 48%), radial-gradient(circle at 100% 100%, rgba(20, 184, 166, 0.18), transparent 42%)"
      }
    }
  },
  plugins: []
};
