import React, { useState, useMemo } from "react";
import { useLocation } from "react-router-dom";
import {
	Box,
	ThemeProvider,
	CssBaseline,
	Divider,
	Typography,
} from "@mui/material";
import { theme } from "./theme";
import { MOCK_TRIP } from "./data";

// Components
import Sidebar from "./Sidebar";
import MapPanel from "./MapPanel";
import ItineraryHeader from "./ItineraryHeader";
import DaySection from "./DaySection";
import NotesSection from "./NotesSection";
import BudgetSection from "./BudgetSection";
import BucketListSection from "./BucketListSection";

export default function ItineraryBuilder() {
	const location = useLocation();

	// Merge Passed Data
	const initialTripData = useMemo(() => {
		const passed = location.state?.tripData;
		// ensure placesToVisit exists if using passed data
		const base = {
			...MOCK_TRIP,
			placesToVisit: MOCK_TRIP.placesToVisit || [],
		};
		return passed ? { ...base, ...passed } : base;
	}, [location.state]);

	const [tripData, setTripData] = useState(initialTripData);
	const [focusedLocation, setFocusedLocation] = useState<{
		lat: number;
		lng: number;
	} | null>(null);

	// --- Combined Location Logic ---
	// We want Bucket List items FIRST, then Scheduled items.
	const allLocations = useMemo(() => {
		const unscheduled = (tripData.placesToVisit || []).map((item: any) => ({
			...item,
			isUnscheduled: true,
			dayLabel: "Bucket List",
		}));

		const scheduled = tripData.days.flatMap((day: any) =>
			day.items.map((item: any) => ({
				...item,
				isUnscheduled: false,
				dayLabel: day.label,
			}))
		);

		return [...unscheduled, ...scheduled];
	}, [tripData]);

	const handleFocus = (lat: number, lng: number) => {
		setFocusedLocation({ lat, lng });
	};

	const handleUpdateNotes = (text: string) => {
		setTripData((prev: any) => ({ ...prev, notes: text }));
	};

	const handleAddPlace = (sectionId: string) => {
		alert(`Open Search Modal for ${sectionId}`);
	};

	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<Box sx={{ display: "flex", height: "100vh", overflow: "hidden" }}>
				<Sidebar />

				{/* Left Panel - Scrollable */}
				<Box
					sx={{
						width: { xs: "100%", md: "45%", lg: "40%" },
						height: "100vh",
						overflowY: "auto",
						bgcolor: "white",
						borderRight: "1px solid #e2e8f0",
						display: "flex",
						flexDirection: "column",
					}}
				>
					<Box sx={{ p: 4, pb: 10 }}>
						<ItineraryHeader trip={tripData} />
						<NotesSection
							notes={tripData.notes}
							onChange={handleUpdateNotes}
						/>

						<Divider sx={{ my: 4 }} />

						{/* 1. Bucket List Section */}
						<BucketListSection
							items={tripData.placesToVisit || []}
							onAddPlace={() => handleAddPlace("bucket-list")}
							onFocus={handleFocus}
						/>

						<Divider sx={{ my: 4 }} />

						{/* 2. Itinerary Section */}
						<Typography
							variant="h5"
							sx={{
								fontFamily: "'Jersey 10', sans-serif",
								fontSize: "2rem",
								mb: 3,
							}}
						>
							Itinerary
						</Typography>
						<Box>
							{tripData.days.map((day: any) => (
								<DaySection
									key={day.id}
									day={day}
									onAddPlace={() => handleAddPlace(day.id)}
									onFocus={handleFocus}
								/>
							))}
						</Box>

						<Divider sx={{ my: 4 }} />
						<BudgetSection />
					</Box>
				</Box>

				{/* Right Panel - Map */}
				<Box
					sx={{
						flex: 1,
						height: "100vh",
						position: "relative",
						display: { xs: "none", md: "block" },
					}}
				>
					<MapPanel
						locations={allLocations} // Contains BOTH Bucket List & Scheduled
						groupedLocations={tripData.days}
						focusedLocation={focusedLocation}
					/>
				</Box>
			</Box>
		</ThemeProvider>
	);
}
