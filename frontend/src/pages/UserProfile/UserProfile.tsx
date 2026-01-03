import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
	Box,
	Container,
	Typography,
	Paper,
	Avatar,
	Button,
	Grid,
	Tabs,
	Tab,
	TextField,
	InputAdornment,
	Divider,
	IconButton,
	ThemeProvider,
	CssBaseline,
} from "@mui/material";
import {
	MapPin,
	Settings,
	Camera,
	Mail,
	Plane,
	Heart,
	Edit2,
	Save,
	Trash2,
	LogOut,
	ArrowLeft, // Added for Back Button
} from "lucide-react";
import dayjs from "dayjs";
import { theme } from "../ItineraryBuilder/theme";
import TripPreview from "../CreateTrip/TripPreview";

// --- Updated Mock Data (Chennai Profile) ---
const USER = {
	name: "Karthik Ramachandran",
	handle: "@karthik_roams",
	email: "karthik.r@example.com",
	phone: "+91 98765 43210",
	// Generic male avatar
	avatar: "https://i.pravatar.cc/300?u=karthik",
	// Travel/Nature cover image
	cover: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200&auto=format&fit=crop",
	bio: "Techie from Chennai exploring the world one city at a time. 🌏\nBig fan of Filter Kaapi, Cricket, and Road Trips. 🏏☕",
	location: "Chennai, Tamil Nadu",
	homeAirport: "MAA - Chennai International",
	stats: {
		countries: 8,
		trips: 15,
		photos: 2400,
	},
	savedPlaces: [
		{
			id: 1,
			title: "Kyoto Temples",
			location: "Kyoto, Japan",
			image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=300&auto=format&fit=crop",
		},
		{
			id: 2,
			title: "Santorini Sunset",
			location: "Oia, Greece",
			image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=300&auto=format&fit=crop",
		},
		{
			id: 3,
			title: "Northern Lights",
			location: "Tromso, Norway",
			image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=300&auto=format&fit=crop",
		},
	],
};

// Reusing Trip Data Structure
const MY_TRIPS = [
	{
		id: 1,
		title: "Summer in Tokyo",
		destination: "Tokyo, Japan",
		startDate: dayjs("2026-06-10"),
		endDate: dayjs("2026-06-20"),
		visibility: "public",
		coverImage:
			"https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=600&auto=format&fit=crop",
		tripMates: ["Alice"],
	},
	{
		id: 2,
		title: "Trip to Chennai",
		destination: "Chennai, India",
		startDate: dayjs("2026-01-16"),
		endDate: dayjs("2026-01-20"),
		visibility: "private",
		coverImage:
			"https://images.unsplash.com/photo-1582510003544-bea4e1e978a4?q=80&w=600&auto=format&fit=crop",
		tripMates: [],
	},
	{
		id: 3,
		title: "Swiss Alps Escape",
		destination: "Interlaken, Switzerland",
		startDate: dayjs("2025-12-15"),
		endDate: dayjs("2025-12-22"),
		visibility: "friends",
		coverImage:
			"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=600&auto=format&fit=crop",
		tripMates: ["Charlie"],
	},
];

export default function UserProfile() {
	const navigate = useNavigate();
	const [tabIndex, setTabIndex] = useState(0);
	const [isEditing, setIsEditing] = useState(false);
	const [userData, setUserData] = useState(USER);

	const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
		setTabIndex(newValue);
	};

	const handleSaveProfile = () => {
		setIsEditing(false);
		// Logic to save to backend would go here
	};

	const today = dayjs();
	const upcomingTrips = MY_TRIPS.filter((t) => t.endDate.isAfter(today));
	const pastTrips = MY_TRIPS.filter((t) => !t.endDate.isAfter(today));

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
				{/* --- Hero / Cover Section --- */}
				<Box sx={{ height: 280, position: "relative" }}>
					{/* Back Button Overlay */}
					<Box
						sx={{
							position: "absolute",
							top: 20,
							left: 20,
							zIndex: 10,
						}}
					>
						<Button
							variant="contained"
							color="inherit"
							startIcon={<ArrowLeft size={18} />}
							onClick={() => navigate("/dashboard")}
							sx={{
								bgcolor: "rgba(255,255,255,0.9)",
								color: "#192A3E",
								"&:hover": { bgcolor: "white" },
							}}
						>
							Back to Dashboard
						</Button>
					</Box>

					<Box
						component="img"
						src={userData.cover}
						sx={{
							width: "100%",
							height: "100%",
							objectFit: "cover",
						}}
					/>
					<Box
						sx={{
							position: "absolute",
							inset: 0,
							background:
								"linear-gradient(to bottom, transparent 60%, rgba(243, 240, 231, 1))",
						}}
					/>
				</Box>

				<Container
					maxWidth="lg"
					sx={{ mt: -10, position: "relative", zIndex: 1 }}
				>
					<Grid container spacing={4}>
						{/* --- Left Column: Profile Card --- */}
						<Grid size={{ xs: 12, md: 4, lg: 3 }}>
							<Paper
								elevation={3}
								sx={{
									p: 3,
									borderRadius: "24px",
									textAlign: "center",
									position: "sticky",
									top: 24,
								}}
							>
								<Box
									sx={{
										position: "relative",
										display: "inline-block",
										mb: 2,
									}}
								>
									<Avatar
										src={userData.avatar}
										sx={{
											width: 120,
											height: 120,
											border: "4px solid white",
											boxShadow:
												"0 4px 14px rgba(0,0,0,0.1)",
										}}
									/>
									<IconButton
										size="small"
										sx={{
											position: "absolute",
											bottom: 0,
											right: 0,
											bgcolor: "primary.main",
											color: "white",
											"&:hover": {
												bgcolor: "secondary.main",
											},
										}}
									>
										<Camera size={16} />
									</IconButton>
								</Box>

								<Typography
									variant="h5"
									sx={{
										fontFamily: "'Jersey 10'",
										fontSize: "2rem",
									}}
								>
									{userData.name}
								</Typography>
								<Typography
									variant="body2"
									color="text.secondary"
									gutterBottom
								>
									{userData.handle}
								</Typography>

								<Box
									sx={{
										my: 3,
										display: "flex",
										justifyContent: "space-around",
									}}
								>
									<Box>
										<Typography
											variant="h6"
											fontWeight="bold"
										>
											{userData.stats.countries}
										</Typography>
										<Typography
											variant="caption"
											color="text.secondary"
										>
											Countries
										</Typography>
									</Box>
									<Divider orientation="vertical" flexItem />
									<Box>
										<Typography
											variant="h6"
											fontWeight="bold"
										>
											{userData.stats.trips}
										</Typography>
										<Typography
											variant="caption"
											color="text.secondary"
										>
											Trips
										</Typography>
									</Box>
									<Divider orientation="vertical" flexItem />
									<Box>
										<Typography
											variant="h6"
											fontWeight="bold"
										>
											{userData.stats.photos}
										</Typography>
										<Typography
											variant="caption"
											color="text.secondary"
										>
											Photos
										</Typography>
									</Box>
								</Box>

								<Button
									variant={
										isEditing ? "contained" : "outlined"
									}
									color={isEditing ? "secondary" : "primary"}
									fullWidth
									startIcon={
										isEditing ? (
											<Save size={18} />
										) : (
											<Edit2 size={18} />
										)
									}
									onClick={
										isEditing
											? handleSaveProfile
											: () => setIsEditing(true)
									}
									sx={{ borderRadius: "12px" }}
								>
									{isEditing
										? "Save Changes"
										: "Edit Profile"}
								</Button>

								<Divider sx={{ my: 3 }} />

								<Box
									sx={{
										textAlign: "left",
										display: "flex",
										flexDirection: "column",
										gap: 2,
									}}
								>
									<Box
										sx={{
											display: "flex",
											alignItems: "center",
											gap: 1.5,
											color: "text.secondary",
										}}
									>
										<Mail size={18} />
										<Typography
											variant="body2"
											sx={{ wordBreak: "break-all" }}
										>
											{userData.email}
										</Typography>
									</Box>
									<Box
										sx={{
											display: "flex",
											alignItems: "center",
											gap: 1.5,
											color: "text.secondary",
										}}
									>
										<MapPin size={18} />
										<Typography variant="body2">
											{userData.location}
										</Typography>
									</Box>
								</Box>
							</Paper>
						</Grid>

						{/* --- Right Column: Content --- */}
						<Grid size={{ xs: 12, md: 8, lg: 9 }}>
							<Paper
								elevation={0}
								sx={{
									borderRadius: "16px",
									bgcolor: "rgba(255,255,255,0.5)",
									backdropFilter: "blur(10px)",
									mb: 4,
								}}
							>
								<Tabs
									value={tabIndex}
									onChange={handleTabChange}
									variant="scrollable"
									scrollButtons="auto"
									sx={{
										px: 2,
										"& .MuiTab-root": {
											minHeight: 60,
											fontWeight: "bold",
										},
										"& .Mui-selected": {
											color: "#F2545B !important",
										},
										"& .MuiTabs-indicator": {
											bgcolor: "#F2545B",
										},
									}}
								>
									<Tab
										icon={<Plane size={20} />}
										iconPosition="start"
										label="My Journeys"
									/>
									<Tab
										icon={<Heart size={20} />}
										iconPosition="start"
										label="Bucket List"
									/>
									<Tab
										icon={<Settings size={20} />}
										iconPosition="start"
										label="Settings"
									/>
								</Tabs>
							</Paper>

							{/* TAB 1: JOURNEYS */}
							{tabIndex === 0 && (
								<Box>
									{/* Upcoming */}
									<Typography
										variant="h5"
										sx={{
											fontFamily: "'Jersey 10'",
											fontSize: "1.8rem",
											mb: 2,
										}}
									>
										Upcoming Adventures
									</Typography>
									{upcomingTrips.length > 0 ? (
										<Grid
											container
											spacing={3}
											sx={{ mb: 6 }}
										>
											{upcomingTrips.map((trip) => (
												<Grid
													size={{ xs: 12, lg: 6 }}
													key={trip.id}
												>
													<Box
														onClick={() =>
															navigate(
																"/itinerary",
																{
																	state: {
																		tripData:
																			trip,
																	},
																}
															)
														}
														sx={{
															cursor: "pointer",
														}}
													>
														<TripPreview
															formData={trip}
														/>
													</Box>
												</Grid>
											))}
										</Grid>
									) : (
										<Typography
											fontStyle="italic"
											color="text.secondary"
											sx={{ mb: 6 }}
										>
											No upcoming trips planned. Time to
											book one!
										</Typography>
									)}

									{/* Past */}
									<Typography
										variant="h5"
										sx={{
											fontFamily: "'Jersey 10'",
											fontSize: "1.8rem",
											mb: 2,
											color: "text.secondary",
										}}
									>
										Past Expeditions
									</Typography>
									<Grid container spacing={3}>
										{pastTrips.map((trip) => (
											<Grid
												size={{ xs: 12, lg: 6 }}
												key={trip.id}
											>
												<Box
													onClick={() =>
														navigate("/itinerary", {
															state: {
																tripData: trip,
															},
														})
													}
													sx={{
														cursor: "pointer",
														opacity: 0.9,
													}}
												>
													<TripPreview
														formData={trip}
													/>
												</Box>
											</Grid>
										))}
									</Grid>
								</Box>
							)}

							{/* TAB 2: BUCKET LIST */}
							{tabIndex === 1 && (
								<Box>
									<Typography
										variant="h5"
										sx={{
											fontFamily: "'Jersey 10'",
											fontSize: "1.8rem",
											mb: 3,
										}}
									>
										Saved Destinations
									</Typography>
									<Grid container spacing={3}>
										{userData.savedPlaces.map((place) => (
											<Grid
												size={{ xs: 12, sm: 6, md: 4 }}
												key={place.id}
											>
												<Paper
													sx={{
														overflow: "hidden",
														borderRadius: "16px",
														cursor: "pointer",
														transition:
															"transform 0.2s",
														"&:hover": {
															transform:
																"translateY(-4px)",
														},
													}}
												>
													<Box sx={{ height: 160 }}>
														<Box
															component="img"
															src={place.image}
															sx={{
																width: "100%",
																height: "100%",
																objectFit:
																	"cover",
															}}
														/>
													</Box>
													<Box sx={{ p: 2 }}>
														<Typography
															variant="subtitle1"
															fontWeight="bold"
														>
															{place.title}
														</Typography>
														<Box
															sx={{
																display: "flex",
																alignItems:
																	"center",
																gap: 0.5,
																color: "text.secondary",
															}}
														>
															<MapPin size={14} />
															<Typography variant="caption">
																{place.location}
															</Typography>
														</Box>
													</Box>
												</Paper>
											</Grid>
										))}
										{/* Add New Placeholder */}
										<Grid size={{ xs: 12, sm: 6, md: 4 }}>
											<Paper
												variant="outlined"
												sx={{
													height: "100%",
													minHeight: 230,
													borderRadius: "16px",
													borderStyle: "dashed",
													display: "flex",
													alignItems: "center",
													justifyContent: "center",
													flexDirection: "column",
													cursor: "pointer",
													"&:hover": {
														bgcolor:
															"rgba(0,0,0,0.02)",
													},
												}}
											>
												<Heart
													size={32}
													color="#cbd5e1"
												/>
												<Typography
													color="text.secondary"
													mt={1}
												>
													Add New Place
												</Typography>
											</Paper>
										</Grid>
									</Grid>
								</Box>
							)}

							{/* TAB 3: SETTINGS */}
							{tabIndex === 2 && (
								<Paper sx={{ p: 4, borderRadius: "24px" }}>
									<Typography variant="h6" gutterBottom>
										Account Preferences
									</Typography>
									<Grid container spacing={3}>
										<Grid size={{ xs: 12, md: 6 }}>
											<TextField
												fullWidth
												label="Full Name"
												defaultValue={userData.name}
												disabled={!isEditing}
											/>
										</Grid>
										<Grid size={{ xs: 12, md: 6 }}>
											<TextField
												fullWidth
												label="Email"
												defaultValue={userData.email}
												disabled={!isEditing}
											/>
										</Grid>
										<Grid size={{ xs: 12, md: 6 }}>
											<TextField
												fullWidth
												label="Phone"
												defaultValue={userData.phone}
												disabled={!isEditing}
											/>
										</Grid>
										<Grid size={{ xs: 12, md: 6 }}>
											<TextField
												fullWidth
												label="Home Airport"
												defaultValue={
													userData.homeAirport
												}
												disabled={!isEditing}
												InputProps={{
													startAdornment: (
														<InputAdornment position="start">
															<Plane size={18} />
														</InputAdornment>
													),
												}}
											/>
										</Grid>

										<Grid size={{ xs: 12 }}>
											<TextField
												fullWidth
												label="Bio"
												multiline
												rows={3}
												defaultValue={userData.bio}
												disabled={!isEditing}
											/>
										</Grid>
									</Grid>

									<Divider sx={{ my: 4 }} />

									<Typography variant="h6" gutterBottom>
										Regional Settings
									</Typography>
									<Grid container spacing={3}>
										<Grid size={{ xs: 12, md: 6 }}>
											<TextField
												fullWidth
												select
												label="Currency"
												SelectProps={{ native: true }}
												defaultValue="INR"
											>
												<option value="USD">
													USD ($)
												</option>
												<option value="EUR">
													EUR (€)
												</option>
												<option value="INR">
													INR (₹)
												</option>
											</TextField>
										</Grid>
										<Grid size={{ xs: 12, md: 6 }}>
											<TextField
												fullWidth
												select
												label="Language"
												SelectProps={{ native: true }}
												defaultValue="en"
											>
												<option value="en">
													English
												</option>
												<option value="es">
													Spanish
												</option>
												<option value="fr">
													French
												</option>
											</TextField>
										</Grid>
									</Grid>

									<Divider sx={{ my: 4 }} />

									<Typography
										variant="h6"
										color="error"
										gutterBottom
									>
										Danger Zone
									</Typography>
									<Box
										sx={{
											border: "1px solid #fee2e2",
											borderRadius: "12px",
											p: 2,
											bgcolor: "#fef2f2",
										}}
									>
										<Box
											sx={{
												display: "flex",
												justifyContent: "space-between",
												alignItems: "center",
											}}
										>
											<Box>
												<Typography
													variant="subtitle1"
													fontWeight="bold"
													color="error.main"
												>
													Delete Account
												</Typography>
												<Typography
													variant="caption"
													color="error.main"
												>
													Permanently delete your
													account and all trip data.
												</Typography>
											</Box>
											<Button
												variant="contained"
												color="error"
												startIcon={<Trash2 size={16} />}
											>
												Delete
											</Button>
										</Box>
									</Box>

									<Box
										sx={{
											mt: 4,
											display: "flex",
											justifyContent: "flex-end",
										}}
									>
										<Button
											variant="outlined"
											color="inherit"
											startIcon={<LogOut size={18} />}
											onClick={() => navigate("/")}
										>
											Log Out
										</Button>
									</Box>
								</Paper>
							)}
						</Grid>
					</Grid>
				</Container>
			</Box>
		</ThemeProvider>
	);
}
