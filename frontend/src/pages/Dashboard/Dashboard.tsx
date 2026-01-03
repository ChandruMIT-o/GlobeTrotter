import React from "react";
import { useNavigate } from "react-router-dom";
import {
	Box,
	Typography,
	Button,
	Paper,
	Grid, // Importing as Grid for convenience
	Container,
	ThemeProvider,
	createTheme,
	CssBaseline,
	Avatar,
	Chip,
	IconButton,
	LinearProgress,
} from "@mui/material";
import {
	Plus,
	MapPin,
	Calendar,
	ArrowRight,
	TrendingUp,
	Wallet,
	MoreHorizontal,
	Compass,
} from "lucide-react";
import dayjs from "dayjs";

// --- Theme Definition (Matches CreateTrip) ---
const theme = createTheme({
	typography: {
		fontFamily: "'Inconsolata', monospace",
		h1: { fontFamily: "'Jersey 10', sans-serif" },
		h2: { fontFamily: "'Jersey 10', sans-serif" },
		h3: { fontFamily: "'Jersey 10', sans-serif" },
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
		MuiPaper: {
			styleOverrides: {
				root: {
					borderRadius: "16px",
					boxShadow: "0 4px 20px -5px rgba(0,0,0,0.05)",
				},
			},
		},
		MuiButton: {
			styleOverrides: {
				root: {
					borderRadius: "12px",
					boxShadow: "none",
				},
			},
		},
	},
});

// --- Mock Data ---
const UPCOMING_TRIPS = [
	{
		id: 1,
		title: "Summer in Tokyo",
		dates: "2026-06-10",
		duration: "10 Days",
		cover: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=600&auto=format&fit=crop",
		status: "Planning",
		budget: 0.4, // 40% spent
	},
	{
		id: 2,
		title: "Weekend in Paris",
		dates: "2026-09-15",
		duration: "3 Days",
		cover: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=600&auto=format&fit=crop",
		status: "Confirmed",
		budget: 0.8, // 80% spent
	},
];

const POPULAR_CITIES = [
	{
		city: "Kyoto",
		country: "Japan",
		image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop",
		rating: 4.9,
	},
	{
		city: "Cape Town",
		country: "South Africa",
		image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?q=80&w=600&auto=format&fit=crop",
		rating: 4.8,
	},
	{
		city: "Lisbon",
		country: "Portugal",
		image: "https://plus.unsplash.com/premium_photo-1677344289076-b4e8d7325e94?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		rating: 4.7,
	},
];

export default function Dashboard() {
	const navigate = useNavigate();

	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<Box
				sx={{
					minHeight: "100vh",
					bgcolor: "background.default",
					pb: 8,
				}}
			>
				{/* Top Navigation Bar */}
				<Box
					sx={{
						py: 2,
						px: 4,
						bgcolor: "white",
						borderBottom: "1px solid #e2e8f0",
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
					}}
				>
					<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
						<Box
							sx={{
								width: 32,
								height: 32,
								bgcolor: "primary.main",
								borderRadius: "8px",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								color: "white",
								fontWeight: "bold",
							}}
						>
							GT
						</Box>
						<Typography
							variant="h6"
							sx={{ fontFamily: "'Jersey 10', sans-serif" }}
						>
							GLOBE TROTTER
						</Typography>
					</Box>
					<Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
						<Button
							startIcon={<Compass size={18} />}
							color="inherit"
							onClick={() => navigate("/community")}
						>
							Explore
						</Button>
						<Avatar
							sx={{
								bgcolor: "primary.main",
								width: 36,
								height: 36,
								fontSize: "0.9rem",
							}}
							onClick={() => navigate("/profile")}
						>
							JD
						</Avatar>
					</Box>
				</Box>

				<Container maxWidth="lg" sx={{ mt: 6 }}>
					{/* Welcome Section */}
					<Grid
						container
						spacing={4}
						alignItems="center"
						sx={{ mb: 6 }}
					>
						<Grid size={{ xs: 12, md: 8 }}>
							<Typography
								variant="h2"
								sx={{
									fontSize: "3rem",
									lineHeight: 1,
									mb: 1,
									color: "primary.main",
								}}
							>
								READY FOR TAKEOFF, <br />
								<span style={{ color: "#F2545B" }}>
									CAPTAIN?
								</span>
							</Typography>
							<Typography variant="body1" color="text.secondary">
								You have 2 upcoming trips and 1 pending
								invitation.
							</Typography>
						</Grid>
						<Grid
							size={{ xs: 12, md: 4 }}
							sx={{
								display: "flex",
								justifyContent: {
									xs: "flex-start",
									md: "flex-end",
								},
							}}
						>
							<Button
								variant="contained"
								color="primary"
								size="large"
								startIcon={<Plus size={20} />}
								onClick={() => navigate("/create-trip")}
								sx={{ borderRadius: "100px", px: 4, py: 1.5 }}
							>
								Plan New Trip
							</Button>
						</Grid>
					</Grid>

					{/* Stats / Budget Overview Widget */}
					<Grid container spacing={3} sx={{ mb: 6 }}>
						<Grid size={{ xs: 12, md: 4 }}>
							<Paper
								sx={{ p: 3, bgcolor: "white", height: "100%" }}
							>
								<Box
									sx={{
										display: "flex",
										alignItems: "center",
										gap: 2,
										mb: 2,
									}}
								>
									<Box
										sx={{
											p: 1.5,
											bgcolor: "#f0f9ff",
											borderRadius: "12px",
											color: "#0ea5e9",
										}}
									>
										<Wallet size={24} />
									</Box>
									<Box>
										<Typography
											variant="caption"
											fontWeight="bold"
											color="text.secondary"
										>
											TOTAL BUDGET
										</Typography>
										<Typography
											variant="h5"
											fontWeight="bold"
										>
											₹2,50,000
										</Typography>
									</Box>
								</Box>
								<Typography
									variant="body2"
									color="text.secondary"
									sx={{ mb: 1 }}
								>
									Total spent across active trips
								</Typography>
								<LinearProgress
									variant="determinate"
									value={65}
									sx={{
										height: 8,
										borderRadius: 4,
										bgcolor: "#e2e8f0",
										"& .MuiLinearProgress-bar": {
											bgcolor: "#0ea5e9",
										},
									}}
								/>
							</Paper>
						</Grid>
						<Grid size={{ xs: 12, md: 4 }}>
							<Paper
								sx={{ p: 3, bgcolor: "white", height: "100%" }}
							>
								<Box
									sx={{
										display: "flex",
										alignItems: "center",
										gap: 2,
										mb: 2,
									}}
								>
									<Box
										sx={{
											p: 1.5,
											bgcolor: "#f0fdf4",
											borderRadius: "12px",
											color: "#22c55e",
										}}
									>
										<MapPin size={24} />
									</Box>
									<Box>
										<Typography
											variant="caption"
											fontWeight="bold"
											color="text.secondary"
										>
											COUNTRIES VISITED
										</Typography>
										<Typography
											variant="h5"
											fontWeight="bold"
										>
											12
										</Typography>
									</Box>
								</Box>
								<Typography
									variant="body2"
									color="text.secondary"
								>
									Top Region: <strong>Southeast Asia</strong>
								</Typography>
							</Paper>
						</Grid>
						<Grid size={{ xs: 12, md: 4 }}>
							<Paper
								sx={{
									p: 3,
									bgcolor: "#192A3E",
									color: "white",
									height: "100%",
									position: "relative",
									overflow: "hidden",
								}}
							>
								<Box sx={{ position: "relative", zIndex: 1 }}>
									<Typography
										variant="h5"
										fontFamily="'Jersey 10'"
										sx={{ fontSize: "1.8rem", mb: 1 }}
									>
										TRAVEL INSIGHTS
									</Typography>
									<Typography
										variant="body2"
										sx={{ opacity: 0.8, mb: 2 }}
									>
										Flights to Bali are 20% cheaper this
										month.
									</Typography>
									<Button
										variant="outlined"
										color="inherit"
										size="small"
										endIcon={<TrendingUp size={16} />}
									>
										View Deals
									</Button>
								</Box>
								{/* Decorative Blob */}
								<Box
									sx={{
										position: "absolute",
										bottom: -20,
										right: -20,
										width: 100,
										height: 100,
										bgcolor: "#F2545B",
										borderRadius: "50%",
										opacity: 0.5,
										filter: "blur(40px)",
									}}
								/>
							</Paper>
						</Grid>
					</Grid>

					{/* Upcoming Trips Section */}
					<Box sx={{ mb: 6 }}>
						<Box
							sx={{
								display: "flex",
								justifyContent: "space-between",
								alignItems: "flex-end",
								mb: 3,
							}}
						>
							<Typography
								variant="h4"
								sx={{
									fontFamily: "'Jersey 10', sans-serif",
									fontSize: "2.5rem",
								}}
							>
								YOUR ITINERARIES
							</Typography>
							<Button
								color="inherit"
								endIcon={<ArrowRight size={18} />}
								onClick={() => navigate("/all-trips")}
							>
								View All
							</Button>
						</Box>

						<Grid container spacing={3}>
							{UPCOMING_TRIPS.map((trip) => (
								<Grid size={{ xs: 12, md: 6 }} key={trip.id}>
									<Paper
										sx={{
											display: "flex",
											overflow: "hidden",
											height: 200,
											transition: "transform 0.2s",
											"&:hover": {
												transform: "translateY(-4px)",
											},
										}}
									>
										<Box
											sx={{
												width: "40%",
												position: "relative",
											}}
										>
											<Box
												component="img"
												src={trip.cover}
												sx={{
													width: "100%",
													height: "100%",
													objectFit: "cover",
												}}
											/>
											<Box
												sx={{
													position: "absolute",
													top: 10,
													left: 10,
												}}
											>
												<Chip
													label={trip.status}
													size="small"
													color={
														trip.status ===
														"Confirmed"
															? "success"
															: "warning"
													}
													sx={{ fontWeight: "bold" }}
												/>
											</Box>
										</Box>
										<Box
											sx={{
												p: 3,
												flex: 1,
												display: "flex",
												flexDirection: "column",
											}}
										>
											<Box
												sx={{
													display: "flex",
													justifyContent:
														"space-between",
													alignItems: "flex-start",
												}}
											>
												<Typography
													variant="h5"
													sx={{
														fontFamily:
															"'Jersey 10'",
														fontSize: "1.8rem",
													}}
												>
													{trip.title}
												</Typography>
												<IconButton size="small">
													<MoreHorizontal size={18} />
												</IconButton>
											</Box>

											<Box
												sx={{
													display: "flex",
													alignItems: "center",
													gap: 1,
													color: "text.secondary",
													mt: 1,
												}}
											>
												<Calendar size={14} />
												<Typography
													variant="body2"
													fontWeight="bold"
												>
													{dayjs(trip.dates).format(
														"MMM D, YYYY"
													)}
												</Typography>
												<Typography variant="caption">
													• {trip.duration}
												</Typography>
											</Box>

											<Box sx={{ mt: "auto" }}>
												<Box
													sx={{
														display: "flex",
														justifyContent:
															"space-between",
														mb: 0.5,
													}}
												>
													<Typography
														variant="caption"
														fontWeight="bold"
														color="text.secondary"
													>
														Budget Used
													</Typography>
													<Typography
														variant="caption"
														fontWeight="bold"
														color="primary"
													>
														{trip.budget * 100}%
													</Typography>
												</Box>
												<LinearProgress
													variant="determinate"
													value={trip.budget * 100}
													sx={{
														borderRadius: 2,
														height: 6,
														bgcolor: "#f1f5f9",
														"& .MuiLinearProgress-bar":
															{
																bgcolor:
																	trip.budget >
																	0.7
																		? "#F2545B"
																		: "#05F2C7",
															},
													}}
												/>
											</Box>
										</Box>
									</Paper>
								</Grid>
							))}

							{/* "New Trip" Placeholder Card */}
							<Grid
								size={{ xs: 12, md: 6 }}
								sx={{ display: "flex" }}
							>
								<Paper
									variant="outlined"
									onClick={() => navigate("/create-trip")}
									sx={{
										width: "100%",
										borderStyle: "dashed",
										borderColor: "#cbd5e1",
										bgcolor: "transparent",
										display: "flex",
										flexDirection: "column",
										alignItems: "center",
										justifyContent: "center",
										cursor: "pointer",
										minHeight: 200,
										"&:hover": {
											borderColor: "primary.main",
											bgcolor: "rgba(25, 42, 62, 0.02)",
										},
									}}
								>
									<Box
										sx={{
											width: 48,
											height: 48,
											borderRadius: "50%",
											bgcolor: "#e2e8f0",
											display: "flex",
											alignItems: "center",
											justifyContent: "center",
											mb: 2,
										}}
									>
										<Plus size={24} color="#64748B" />
									</Box>
									<Typography
										variant="h6"
										color="text.secondary"
									>
										Plan a new adventure
									</Typography>
								</Paper>
							</Grid>
						</Grid>
					</Box>

					{/* Inspiration Section */}
					<Box>
						<Typography
							variant="h4"
							sx={{
								fontFamily: "'Jersey 10', sans-serif",
								fontSize: "2.5rem",
								mb: 3,
							}}
						>
							POPULAR THIS SEASON
						</Typography>
						<Grid container spacing={3}>
							{POPULAR_CITIES.map((city) => (
								<Grid
									size={{ xs: 12, sm: 6, md: 4 }}
									key={city.city}
								>
									<Paper
										sx={{
											position: "relative",
											height: 280,
											overflow: "hidden",
											cursor: "pointer",
											"&:hover img": {
												transform: "scale(1.1)",
											},
										}}
									>
										<Box
											component="img"
											src={city.image}
											sx={{
												width: "100%",
												height: "100%",
												objectFit: "cover",
												transition: "transform 0.4s",
											}}
										/>
										<Box
											sx={{
												position: "absolute",
												inset: 0,
												background:
													"linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)",
											}}
										/>
										<Box
											sx={{
												position: "absolute",
												bottom: 20,
												left: 20,
												color: "white",
											}}
										>
											<Typography
												variant="h5"
												fontWeight="bold"
											>
												{city.city}
											</Typography>
											<Box
												sx={{
													display: "flex",
													alignItems: "center",
													gap: 0.5,
												}}
											>
												<MapPin
													size={14}
													color="#F2545B"
												/>
												<Typography variant="body2">
													{city.country}
												</Typography>
											</Box>
										</Box>
										<Box
											sx={{
												position: "absolute",
												top: 15,
												right: 15,
												bgcolor: "white",
												px: 1,
												py: 0.5,
												borderRadius: "6px",
												fontWeight: "bold",
												fontSize: "0.8rem",
											}}
										>
											⭐ {city.rating}
										</Box>
									</Paper>
								</Grid>
							))}
						</Grid>
					</Box>
				</Container>
			</Box>
		</ThemeProvider>
	);
}
