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
	Stepper,
	Step,
	StepLabel,
	Stack,
	Fade,
} from "@mui/material";
import {
	User,
	MapPin,
	Lock,
	FileText,
	ArrowRight,
	ArrowLeft,
	CheckCircle,
} from "lucide-react";
import { registerUser } from "../../services/authService";

// --- Theme Definition ---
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
		primary: { main: "#192A3E" },
		secondary: { main: "#F2545B" },
		background: { default: "#F3F0E7" },
		text: { primary: "#192A3E", secondary: "#64748B" },
	},
	components: {
		MuiTextField: {
			styleOverrides: {
				root: {
					"& .MuiOutlinedInput-root": {
						borderRadius: "12px",
						backgroundColor: "#fff",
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
					padding: "10px 24px",
					boxShadow: "none",
				},
			},
		},
		MuiStepIcon: {
			styleOverrides: {
				root: {
					color: "#e2e8f0",
					"&.Mui-active": { color: "#192A3E" },
					"&.Mui-completed": { color: "#05F2C7" },
				},
			},
		},
	},
});

export default function Register() {
	const navigate = useNavigate();
	const [activeStep, setActiveStep] = useState(0);
	const [formData, setFormData] = useState({
		firstName: "",
		lastName: "",
		email: "",
		country: "",
		state: "",
		city: "",
		phone: "",
		password: "",
		confirmPassword: "",
		description: "",
	});

	const steps = ["IDENTITY", "ORIGIN", "SECURITY", "PROFILE"];

	const handleNext = async () => {
		if (activeStep === steps.length - 1) {
			// Submit
			try {
				await registerUser(formData);
				navigate("/");
			} catch (err) {
				alert("Registration failed.");
			}
		} else {
			setActiveStep((prev) => prev + 1);
		}
	};

	const handleBack = () => {
		setActiveStep((prev) => prev - 1);
	};

	const update = (field: string, value: string) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
	};

	// --- Step Components (Internal) ---
	const renderStepContent = (step: number) => {
		switch (step) {
			case 0: // Identity
				return (
					<Stack spacing={2.5}>
						<Typography
							variant="body1"
							color="text.secondary"
							gutterBottom
						>
							Let's get your passport stamped. Who are you?
						</Typography>
						<Box sx={{ display: "flex", gap: 2 }}>
							<TextField
								fullWidth
								label="First Name"
								value={formData.firstName}
								onChange={(e) =>
									update("firstName", e.target.value)
								}
							/>
							<TextField
								fullWidth
								label="Last Name"
								value={formData.lastName}
								onChange={(e) =>
									update("lastName", e.target.value)
								}
							/>
						</Box>
						<TextField
							fullWidth
							label="Email Address"
							value={formData.email}
							onChange={(e) => update("email", e.target.value)}
							InputProps={{
								startAdornment: (
									<InputAdornment position="start">
										<User size={18} />
									</InputAdornment>
								),
							}}
						/>
					</Stack>
				);
			case 1: // Origin
				return (
					<Stack spacing={2.5}>
						<Typography
							variant="body1"
							color="text.secondary"
							gutterBottom
						>
							Where is your home base located?
						</Typography>
						<TextField
							fullWidth
							label="Country"
							value={formData.country}
							onChange={(e) => update("country", e.target.value)}
							InputProps={{
								startAdornment: (
									<InputAdornment position="start">
										<MapPin size={18} />
									</InputAdornment>
								),
							}}
						/>
						<Box sx={{ display: "flex", gap: 2 }}>
							<TextField
								fullWidth
								label="State"
								value={formData.state}
								onChange={(e) =>
									update("state", e.target.value)
								}
							/>
							<TextField
								fullWidth
								label="City"
								value={formData.city}
								onChange={(e) => update("city", e.target.value)}
							/>
						</Box>
						<TextField
							fullWidth
							label="Phone"
							value={formData.phone}
							onChange={(e) => update("phone", e.target.value)}
						/>
					</Stack>
				);
			case 2: // Security
				return (
					<Stack spacing={2.5}>
						<Typography
							variant="body1"
							color="text.secondary"
							gutterBottom
						>
							Secure your manifest with a strong key.
						</Typography>
						<TextField
							fullWidth
							type="password"
							label="Password"
							value={formData.password}
							onChange={(e) => update("password", e.target.value)}
							InputProps={{
								startAdornment: (
									<InputAdornment position="start">
										<Lock size={18} />
									</InputAdornment>
								),
							}}
						/>
						<TextField
							fullWidth
							type="password"
							label="Confirm Password"
							value={formData.confirmPassword}
							onChange={(e) =>
								update("confirmPassword", e.target.value)
							}
						/>
					</Stack>
				);
			case 3: // Profile
				return (
					<Stack spacing={2.5}>
						<Typography
							variant="body1"
							color="text.secondary"
							gutterBottom
						>
							Tell us a bit about your travel style.
						</Typography>
						<TextField
							fullWidth
							multiline
							rows={4}
							label="Bio / Travel Style"
							placeholder="I love hiking and street food..."
							value={formData.description}
							onChange={(e) =>
								update("description", e.target.value)
							}
							InputProps={{
								startAdornment: (
									<InputAdornment
										position="start"
										sx={{ mt: 1.5 }}
									>
										<FileText size={18} />
									</InputAdornment>
								),
							}}
						/>
					</Stack>
				);
			default:
				return null;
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
				}}
			>
				<Fade in={true} timeout={600}>
					<Paper
						elevation={0}
						sx={{
							maxWidth: 550,
							width: "100%",
							borderRadius: "24px",
							overflow: "hidden",
							border: "1px solid rgba(25, 42, 62, 0.1)",
							boxShadow:
								"0 20px 40px -10px rgba(25, 42, 62, 0.1)",
						}}
					>
						{/* Header */}
						<Box
							sx={{
								bgcolor: "primary.main",
								p: 4,
								color: "white",
							}}
						>
							<Typography
								variant="h2"
								sx={{ fontSize: "2rem", mb: 0.5 }}
							>
								NEW MANIFEST
							</Typography>
							<Typography
								variant="body2"
								sx={{ opacity: 0.8, fontFamily: "Inconsolata" }}
							>
								JOIN THE GLOBETROTTER CREW
							</Typography>
							<Stepper
								activeStep={activeStep}
								alternativeLabel
								sx={{
									mt: 3,
									"& .MuiStepLabel-label": {
										color: "#94a3b8",
									},
								}}
							>
								{steps.map((label) => (
									<Step key={label}>
										<StepLabel
											sx={{
												"& .MuiStepLabel-label.Mui-active":
													{
														color: "white",
														fontWeight: 700,
													},
												"& .MuiStepLabel-label.Mui-completed":
													{
														color: "#05F2C7",
													},
											}}
										>
											{label}
										</StepLabel>
									</Step>
								))}
							</Stepper>
						</Box>

						{/* Form Content */}
						<Box sx={{ p: 4, bgcolor: "white", minHeight: 300 }}>
							{renderStepContent(activeStep)}
						</Box>

						{/* Footer / Actions */}
						<Box
							sx={{
								p: 3,
								bgcolor: "#f8fafc",
								borderTop: "1px solid #e2e8f0",
								display: "flex",
								justifyContent: "space-between",
								alignItems: "center",
							}}
						>
							<Button
								disabled={activeStep === 0}
								onClick={handleBack}
								startIcon={<ArrowLeft size={18} />}
								color="inherit"
							>
								Back
							</Button>
							<Box>
								{activeStep === steps.length - 1 ? (
									<Button
										variant="contained"
										color="secondary"
										onClick={handleNext}
										endIcon={<CheckCircle size={18} />}
									>
										COMPLETE REGISTRATION
									</Button>
								) : (
									<Button
										variant="contained"
										onClick={handleNext}
										endIcon={<ArrowRight size={18} />}
										sx={{ bgcolor: "primary.main" }}
									>
										Next Step
									</Button>
								)}
							</Box>
						</Box>

						<Box
							sx={{
								textAlign: "center",
								py: 2,
								bgcolor: "white",
							}}
						>
							<Typography
								variant="caption"
								color="text.secondary"
							>
								Already have an account?{" "}
								<Link
									to="/"
									style={{
										color: "#192A3E",
										fontWeight: 700,
									}}
								>
									Login
								</Link>
							</Typography>
						</Box>
					</Paper>
				</Fade>
			</Box>
		</ThemeProvider>
	);
}
