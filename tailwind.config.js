/**
 * @format
 * @type {import('tailwindcss').Config}
 */

module.exports = {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	darkMode: "class",
	theme: {
		extend: {
			colors: {
				chestnut: "#973F29",
			},
			fontFamily: {
				body: ["Poppins", "sans-serif"],
				heading: ['"Playfair Display"', "serif"],
				quicksand: ["Quicksand", "sans-serif"],
				Mono: ["Comic Relief", "sans-serif"],
			},
			screens: {
				mobXL: "912px",

				mobL: "500px",
				mobM: "375px",
				mobS: "330px",
			},
			keyframes: {
				slideLeft: {
					from: {
						transform: "translateX(0%)",
					},
					to: {
						transform: "translateX(-100%)",
					},
				},
				slideUp: {
					to: {
						bottom: "20px",
					},
				},
			},
			animation: {
				slideLeft: "slideLeft 8s linear infinite",
				slideUp: "slideUp .5s ease-in-out forwards",
			},
		},
	},
	plugins: [require("tailwind-scrollbar")({ nocompatible: true })],
};
