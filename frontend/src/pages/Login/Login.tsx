import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
	Box,
	Button,
	TextField,
	Typography,
	Paper,
	InputAdornment,
	ThemeProvider,
	createTheme,
	CssBaseline,
	IconButton,
	Alert,
	Fade,
} from "@mui/material";
import { Mail, Lock, ArrowRight, Plane } from "lucide-react";
import { loginUser } from "../../services/authService";

// --- Theme Definition (Matches CreateTrip) ---
const theme = createTheme({
	typography: {
		fontFamily: "'Inconsolata', monospace",
		h1: { fontFamily: "'Jersey 10', sans-serif" },
		h2: { fontFamily: "'Jersey 10', sans-serif" },
		button: {
			fontFamily: "'Inconsolata', monospace",
			fontWeight: 700,
			textTransform: "none",
		},
	},
	palette: {
		primary: { main: "#192A3E" }, // Navy
		secondary: { main: "#F2545B" }, // Coral
		background: { default: "#F3F0E7" }, // Sand
		text: { primary: "#192A3E", secondary: "#64748B" },
	},
	components: {
		MuiTextField: {
			styleOverrides: {
				root: {
					"& .MuiOutlinedInput-root": {
						borderRadius: "12px",
						backgroundColor: "#f8fafc",
						"& fieldset": { borderColor: "#e2e8f0" },
						"&:hover fieldset": { borderColor: "#192A3E" },
						"&.Mui-focused fieldset": { borderColor: "#192A3E" },
					},
				},
			},
		},
		MuiButton: {
			styleOverrides: {
				root: {
					borderRadius: "12px",
					padding: "12px",
					fontSize: "1rem",
					boxShadow: "none",
				},
			},
		},
	},
});

export default function Login() {
	const navigate = useNavigate();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");

	const handleLogin = async () => {
		try {
			const res = await loginUser(email, password);
			localStorage.setItem("access_token", res.access_token);
			navigate("/dashboard"); // Redirect to app after login
		} catch (err) {
			setError("Invalid credentials. Please check your manifest.");
		}
	};

	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<Box
				sx={{
					minHeight: "100vh",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					bgcolor: "background.default",
					p: 2,
					position: "relative",
					overflow: "hidden",
				}}
			>
				{/* Decorative Background Elements */}
				<Box
					sx={{
						position: "absolute",
						top: "-10%",
						right: "-5%",
						width: "400px",
						height: "400px",
						bgcolor: "#F2545B",
						borderRadius: "50%",
						filter: "blur(100px)",
						opacity: 0.1,
					}}
				/>
				<Box
					sx={{
						position: "absolute",
						bottom: "-10%",
						left: "-5%",
						width: "300px",
						height: "300px",
						bgcolor: "#05F2C7",
						borderRadius: "50%",
						filter: "blur(80px)",
						opacity: 0.1,
					}}
				/>

				<Fade in={true} timeout={800}>
					<Paper
						elevation={0}
						sx={{
							maxWidth: 400,
							width: "100%",
							p: 4,
							borderRadius: "24px",
							border: "1px solid rgba(25, 42, 62, 0.1)",
							background: "rgba(255, 255, 255, 0.8)",
							backdropFilter: "blur(20px)",
							boxShadow:
								"0 20px 40px -10px rgba(25, 42, 62, 0.1)",
						}}
					>
						<Box sx={{ textAlign: "center", mb: 4 }}>
							<Box
								sx={{
									width: 50,
									height: 50,
									bgcolor: "primary.main",
									borderRadius: "14px",
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
									mx: "auto",
									mb: 2,
									color: "white",
								}}
							>
								<Plane size={28} strokeWidth={2} />
							</Box>
							<Typography
								variant="h2"
								sx={{
									fontSize: "2.5rem",
									color: "primary.main",
									mb: 1,
								}}
							>
								Globe Trotter
							</Typography>
							<Typography variant="body1" color="text.secondary">
								Enter your credentials to access the terminal.
							</Typography>
						</Box>

						{error && (
							<Alert
								severity="error"
								sx={{ mb: 3, borderRadius: "12px" }}
							>
								{error}
							</Alert>
						)}

						<Box
							sx={{
								display: "flex",
								flexDirection: "column",
								gap: 2.5,
							}}
						>
							<TextField
								fullWidth
								placeholder="Email Address"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								InputProps={{
									startAdornment: (
										<InputAdornment position="start">
											<Mail size={20} color="#94a3b8" />
										</InputAdornment>
									),
								}}
							/>
							<TextField
								fullWidth
								type="password"
								placeholder="Password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								InputProps={{
									startAdornment: (
										<InputAdornment position="start">
											<Lock size={20} color="#94a3b8" />
										</InputAdornment>
									),
								}}
							/>

							<Button
								variant="contained"
								color="secondary"
								size="large"
								onClick={handleLogin}
								endIcon={<ArrowRight size={20} />}
								sx={{ mt: 1 }}
							>
								ACCESS TERMINAL
							</Button>

							<Box
								sx={{
									display: "flex",
									justifyContent: "space-between",
									mt: 2,
									fontSize: "0.9rem",
								}}
							>
								<Link
									to="/forgot-password"
									style={{
										color: "#64748B",
										textDecoration: "none",
									}}
								>
									Forgot Code?
								</Link>
								<Link
									to="/register"
									style={{
										color: "#192A3E",
										fontWeight: 700,
										textDecoration: "none",
									}}
								>
									New Passport?
								</Link>
							</Box>
						</Box>
					</Paper>
				</Fade>
			</Box>
		</ThemeProvider>
	);
}
