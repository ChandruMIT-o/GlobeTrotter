import React from "react";
import { useNavigate } from "react-router-dom";
import {
	Box,
	Typography,
	Container,
	Grid,
	IconButton,
	ThemeProvider,
	CssBaseline,
	Fab,
	Divider,
	Chip,
} from "@mui/material";
import { ArrowLeft, Plus, History, Plane } from "lucide-react";
import dayjs from "dayjs";
import { theme } from "../ItineraryBuilder/theme";
import TripPreview from "../CreateTrip/TripPreview";

// --- Updated Mock Data ---
// Note: Current date assumed as Jan 3, 2026
const ALL_TRIPS = [
	{
		id: 1,
		title: "Summer in Tokyo",
		destination: "Tokyo, Japan",
		startDate: dayjs("2026-06-10"),
		endDate: dayjs("2026-06-20"),
		visibility: "public",
		coverImage:
			"https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=600&auto=format&fit=crop",
		tripMates: ["Alice", "Bob"],
	},
	{
		id: 2,
		title: "Trip to Chennai (Madras)",
		destination: "Chennai, India",
		startDate: dayjs("2026-01-16"), // Upcoming relative to Jan 3
		endDate: dayjs("2026-01-20"),
		visibility: "private",
		// FIXED IMAGE: High-res Kapaleeshwarar Temple
		coverImage:
			"https://deih43ym53wif.cloudfront.net/large_kapaleeshwarar-tmple-india-chennai-shutterstock_1171245493_44b78953d1.jpeg",
		tripMates: [],
	},
	{
		id: 3,
		title: "Swiss Alps Escape",
		destination: "Interlaken, Switzerland",
		startDate: dayjs("2025-12-15"), // Past
		endDate: dayjs("2025-12-22"),
		visibility: "friends",
		coverImage:
			"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=600&auto=format&fit=crop",
		tripMates: ["Charlie"],
	},
	{
		id: 4,
		title: "Bali Retreat",
		destination: "Ubud, Indonesia",
		startDate: dayjs("2026-03-01"), // Upcoming
		endDate: dayjs("2026-03-10"),
		visibility: "public",
		coverImage:
			"https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop",
		tripMates: ["YogaFam"],
	},
];

export default function ShowTrips() {
	const navigate = useNavigate();
	const today = dayjs(); // Uses current date (Jan 3, 2026)

	// Filter Logic
	const upcomingTrips = ALL_TRIPS.filter((trip) =>
		trip.endDate.isAfter(today)
	);
	const completedTrips = ALL_TRIPS.filter(
		(trip) => !trip.endDate.isAfter(today)
	);

	const handleOpenTrip = (trip: any) => {
		navigate("/itinerary", { state: { tripData: trip } });
	};

	const TripGrid = ({ trips }: { trips: any[] }) => (
		<Grid container spacing={6}>
			{trips.map((trip) => (
				<Grid size={{ xs: 12, md: 6 }} key={trip.id}>
					<Box
						onClick={() => handleOpenTrip(trip)}
						sx={{
							cursor: "pointer",
							transition: "transform 0.3s ease",
							"&:hover": { transform: "scale(1.02)" },
							"& .floating-card": { animation: "none" }, // Disable float in grid
						}}
					>
						<TripPreview formData={trip} />
					</Box>
				</Grid>
			))}
		</Grid>
	);

	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<Box
				sx={{
					minHeight: "100vh",
					bgcolor: "background.default",
					pb: 12,
					position: "relative",
				}}
			>
				{/* Header */}
				<Box sx={{ pt: 4, px: 4, mb: 4 }}>
					<Box
						sx={{
							display: "flex",
							alignItems: "center",
							gap: 2,
							mb: 2,
						}}
					>
						<IconButton onClick={() => navigate("/dashboard")}>
							<ArrowLeft size={24} color="#192A3E" />
						</IconButton>
						<Typography
							variant="caption"
							sx={{
								fontWeight: 700,
								letterSpacing: 1,
								color: "text.secondary",
							}}
						>
							BACK TO DASHBOARD
						</Typography>
					</Box>
					<Typography
						variant="h2"
						sx={{
							fontFamily: "'Jersey 10', sans-serif",
							fontSize: "4rem",
							color: "#192A3E",
							lineHeight: 1,
						}}
					>
						YOUR ADVENTURE LOG
					</Typography>
				</Box>

				<Container maxWidth="lg">
					{/* UPCOMING SECTION */}
					<Box sx={{ mb: 8 }}>
						<Box
							sx={{
								display: "flex",
								alignItems: "center",
								gap: 2,
								mb: 4,
							}}
						>
							<Plane size={28} color="#0ea5a4" />
							<Typography
								variant="h4"
								sx={{
									fontFamily: "'Jersey 10', sans-serif",
									fontSize: "2.5rem",
								}}
							>
								Upcoming Adventures
							</Typography>
							<Chip
								label={upcomingTrips.length}
								color="primary"
								size="small"
								sx={{ fontWeight: "bold" }}
							/>
						</Box>

						{upcomingTrips.length > 0 ? (
							<TripGrid trips={upcomingTrips} />
						) : (
							<Typography
								variant="body1"
								fontStyle="italic"
								color="text.secondary"
							>
								No upcoming trips. Time to plan one!
							</Typography>
						)}
					</Box>

					<Divider sx={{ mb: 8, borderStyle: "dashed" }} />

					{/* COMPLETED SECTION */}
					<Box>
						<Box
							sx={{
								display: "flex",
								alignItems: "center",
								gap: 2,
								mb: 4,
								opacity: 0.8,
							}}
						>
							<History size={28} color="#64748B" />
							<Typography
								variant="h4"
								sx={{
									fontFamily: "'Jersey 10', sans-serif",
									fontSize: "2.5rem",
									color: "#64748B",
								}}
							>
								Past Expeditions
							</Typography>
							<Chip
								label={completedTrips.length}
								size="small"
								sx={{ fontWeight: "bold" }}
							/>
						</Box>

						<Box sx={{ opacity: 0.9 }}>
							{completedTrips.length > 0 ? (
								<TripGrid trips={completedTrips} />
							) : (
								<Typography
									variant="body1"
									fontStyle="italic"
									color="text.secondary"
								>
									No past trips recorded.
								</Typography>
							)}
						</Box>
					</Box>
				</Container>

				{/* Floating Add Button */}
				<Fab
					color="primary"
					aria-label="add"
					sx={{
						position: "fixed",
						bottom: 40,
						right: 40,
						width: 70,
						height: 70,
					}}
					onClick={() => navigate("/create-trip")}
				>
					<Plus size={32} />
				</Fab>
			</Box>
		</ThemeProvider>
	);
}
