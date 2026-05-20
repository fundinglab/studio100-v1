module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-jakarta)', 'sans-serif'],
        body: ['var(--font-poppins)', 'sans-serif'],
      },
      colors: {
        primary: '#484DFF',
        'primary-hover': '#6366FF',
        dark: '#001632',
        'dark-2': '#070D18',
        muted: '#98A2BF',
        'bg-soft': '#F7F8FF',
      },
    },
  },
};
