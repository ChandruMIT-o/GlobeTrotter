import React, { useState } from "react";
import {
	Box,
	Container,
	Grid,
	IconButton,
	Fade,
	ThemeProvider,
	createTheme,
	CssBaseline,
} from "@mui/material";
import { ArrowLeft } from "lucide-react";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";

import "./CreateTrip.css";

import TripForm from "./TripForm";
import TripPreview from "./TripPreview";
import CommunityItineraries from "./CommunityItineraries";

// --- Theme Setup ---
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
		primary: { main: "#192A3E" },
		secondary: { main: "#F2545B" },
		background: { default: "#F3F0E7", paper: "#FFFFFF" },
		text: { primary: "#192A3E", secondary: "#64748B" },
	},
});

export const COVER_PRESETS = [
	"https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=600&auto=format&fit=crop",
	"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=600&auto=format&fit=crop",
	"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop",
	"https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=600&auto=format&fit=crop",
];

export default function CreateTrip() {
	const navigate = useNavigate();
	const [openCommunity, setOpenCommunity] = useState(false);
	const [formData, setFormData] = useState({
		title: "",
		destination: null as string | null,
		startDate: null as dayjs.Dayjs | null,
		endDate: null as dayjs.Dayjs | null,
		visibility: "private",
		coverImage: COVER_PRESETS[0],
		tripMates: [] as string[],
		activities: [] as string[],
	});

	const handleUpdate = (field: string, value: any) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
	};

	const handleCommunitySelect = (tripData: any) => {
		setFormData((prev) => ({
			...prev,
			title: `Copy of ${tripData.title}`,
			destination: tripData.destination,
			coverImage: tripData.cover,
			startDate: dayjs(),
			endDate: dayjs().add(tripData.days, "day"),
		}));
		setOpenCommunity(false);
	};

	// FIX: Convert Dayjs objects to Strings before navigation
	const handleLaunch = () => {
		const serializedData = {
			...formData,
			startDate: formData.startDate
				? formData.startDate.toISOString()
				: null,
			endDate: formData.endDate ? formData.endDate.toISOString() : null,
		};
		navigate("/itinerary", { state: { tripData: serializedData } });
	};

	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<LocalizationProvider dateAdapter={AdapterDayjs}>
				<Box
					sx={{
						minHeight: "100vh",
						bgcolor: "background.default",
						py: 4,
						position: "relative",
					}}
				>
					<Box
						sx={{
							position: "absolute",
							top: 20,
							left: 20,
							zIndex: 10,
						}}
					>
						<IconButton
							onClick={() => window.history.back()}
							sx={{
								bgcolor: "white",
								"&:hover": { bgcolor: "#f1f5f9" },
							}}
						>
							<ArrowLeft size={24} color="#192A3E" />
						</IconButton>
					</Box>

					<Container maxWidth="lg" sx={{ mt: 4 }}>
						<Grid container spacing={6} alignItems="flex-start">
							<Grid size={{ xs: 12, md: 6 }}>
								<Fade in={true} timeout={800}>
									<Box>
										<TripForm
											formData={formData}
											onUpdate={handleUpdate}
											presets={COVER_PRESETS}
											onOpenCommunity={() =>
												setOpenCommunity(true)
											}
											onLaunch={handleLaunch}
										/>
									</Box>
								</Fade>
							</Grid>

							<Grid
								size={{ xs: 12, md: 6 }}
								sx={{
									display: { xs: "none", md: "block" },
									position: "sticky",
									top: 20,
								}}
							>
								<TripPreview formData={formData} />
							</Grid>
						</Grid>
					</Container>

					<CommunityItineraries
						open={openCommunity}
						onClose={() => setOpenCommunity(false)}
						onSelect={handleCommunitySelect}
					/>
				</Box>
			</LocalizationProvider>
		</ThemeProvider>
	);
}
