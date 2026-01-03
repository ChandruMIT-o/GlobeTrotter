import { createTheme } from "@mui/material";

export const theme = createTheme({
	typography: {
		fontFamily: "'Inconsolata', monospace",
		h1: { fontFamily: "'Jersey 10', sans-serif" },
		h2: { fontFamily: "'Jersey 10', sans-serif" },
		h3: { fontFamily: "'Jersey 10', sans-serif" },
		subtitle1: { fontWeight: 700 },
		button: {
			fontFamily: "'Inconsolata', monospace",
			fontWeight: 700,
			textTransform: "none",
		},
	},
	palette: {
		primary: { main: "#192A3E" }, // Navy
		secondary: { main: "#F2545B" }, // Coral
		background: { default: "#F3F0E7", paper: "#FFFFFF" }, // Sand & White
		text: { primary: "#192A3E", secondary: "#64748B" },
	},
	components: {
		MuiButton: { styleOverrides: { root: { borderRadius: "8px" } } },
		MuiPaper: {
			styleOverrides: {
				root: {
					borderRadius: "12px",
					boxShadow: "0 4px 20px -5px rgba(0,0,0,0.05)",
				},
			},
		},
		MuiChip: {
			styleOverrides: {
				root: { fontWeight: 600, borderRadius: "8px" },
			},
		},
	},
});
