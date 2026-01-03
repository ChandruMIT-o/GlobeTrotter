import React, { useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
	Box,
	Typography,
	Button,
	Chip,
	Paper,
	Divider,
	Grid,
	ThemeProvider,
	CssBaseline,
	Stack,
	Snackbar,
	Alert,
} from "@mui/material";
import {
	Share2,
	Image as ImageIcon,
	ArrowLeft,
	Calendar,
	MapPin,
	Clock,
	Wallet,
	Compass,
} from "lucide-react";
import html2canvas from "html2canvas";
import dayjs from "dayjs";
import { theme } from "../ItineraryBuilder/theme";
import { MOCK_TRIP } from "../ItineraryBuilder/data";

export default function PreviewItinerary() {
	const navigate = useNavigate();
	const location = useLocation();
	const printRef = useRef<HTMLDivElement>(null);
	const [toast, setToast] = useState({ open: false, msg: "" });

	// Merge Data
	const trip = location.state?.tripData
		? { ...MOCK_TRIP, ...location.state.tripData }
		: MOCK_TRIP;

	// --- Actions ---
	const handleShare = () => {
		navigator.clipboard.writeText(window.location.href);
		setToast({ open: true, msg: "Trip link copied to clipboard!" });
	};

	const handleExportPNG = async () => {
		if (printRef.current) {
			try {
				const canvas = await html2canvas(printRef.current, {
					useCORS: true, // Required for Unsplash images
					scale: 2,
					backgroundColor: "#F3F0E7",
					allowTaint: true,
				});
				const link = document.createElement("a");
				link.download = `${trip.title.replace(
					/\s+/g,
					"-"
				)}-Itinerary.png`;
				link.href = canvas.toDataURL("image/png");
				link.click();
				setToast({ open: true, msg: "Itinerary downloaded as PNG!" });
			} catch (err) {
				console.error("Export failed:", err);
				setToast({ open: true, msg: "Export failed. Check console." });
			}
		}
	};

	// Fallback for broken images
	const handleImageError = (
		e: React.SyntheticEvent<HTMLImageElement, Event>
	) => {
		e.currentTarget.src =
			"https://deih43ym53wif.cloudfront.net/large_kapaleeshwarar-tmple-india-chennai-shutterstock_1171245493_44b78953d1.jpeg"; // Generic travel fallback
		e.currentTarget.onerror = null; // Prevent infinite loop
	};

	const renderItemCard = (item: any) => (
		<Paper
			elevation={0}
			sx={{
				display: "flex",
				borderRadius: "16px",
				overflow: "hidden",
				border: "1px solid #e2e8f0",
				bgcolor: "white",
				height: "100%",
			}}
		>
			{/* Image Section */}
			<Box sx={{ width: 140, display: { xs: "none", sm: "block" } }}>
				<Box
					component="img"
					src={item.image}
					crossOrigin="anonymous"
					onError={handleImageError} // Added error handling
					sx={{ width: "100%", height: "100%", objectFit: "cover" }}
				/>
			</Box>

			{/* Info Section */}
			<Box
				sx={{
					p: 2,
					flex: 1,
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
				}}
			>
				<Box
					sx={{
						display: "flex",
						justifyContent: "space-between",
						mb: 0.5,
					}}
				>
					<Typography
						variant="h6"
						sx={{ fontSize: "1.1rem", fontWeight: 700 }}
					>
						{item.title}
					</Typography>
					<Chip
						label={item.cost}
						size="small"
						sx={{
							bgcolor:
								item.cost === "Free" ? "#dcfce7" : "#f1f5f9",
							fontWeight: "bold",
						}}
					/>
				</Box>
				<Typography
					variant="body2"
					color="text.secondary"
					sx={{ mb: 1 }}
				>
					{item.description}
				</Typography>
				<Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
					<Chip
						icon={<Clock size={14} />}
						label="Planned"
						size="small"
						variant="outlined"
						sx={{ border: "none", pl: 0 }}
					/>
					<Typography
						variant="caption"
						sx={{
							color: "#64748B",
							display: "flex",
							alignItems: "center",
							gap: 0.5,
						}}
					>
						<MapPin size={12} /> {item.lat.toFixed(4)},{" "}
						{item.lng.toFixed(4)}
					</Typography>
				</Box>
			</Box>
		</Paper>
	);

	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />

			{/* --- Top Action Bar --- */}
			<Box
				sx={{
					position: "sticky",
					top: 0,
					zIndex: 100,
					bgcolor: "rgba(255,255,255,0.9)",
					backdropFilter: "blur(10px)",
					borderBottom: "1px solid #e2e8f0",
					px: 4,
					py: 2,
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
				}}
			>
				<Button
					startIcon={<ArrowLeft size={18} />}
					onClick={() => navigate(-1)}
					sx={{ color: "text.secondary" }}
				>
					Back to Editor
				</Button>
				<Stack direction="row" spacing={2}>
					<Button
						variant="outlined"
						startIcon={<Share2 size={18} />}
						onClick={handleShare}
					>
						Share
					</Button>
					<Button
						variant="contained"
						color="primary"
						startIcon={<ImageIcon size={18} />}
						onClick={handleExportPNG}
					>
						Export PNG
					</Button>
				</Stack>
			</Box>

			{/* --- Main Content Area (Scrollable) --- */}
			<Box
				sx={{ py: 6, px: 2, display: "flex", justifyContent: "center" }}
			>
				{/* --- The Printable "Sheet" --- */}
				<Paper
					id="printable-itinerary"
					ref={printRef}
					elevation={3}
					sx={{
						maxWidth: 900,
						width: "100%",
						minHeight: "100vh",
						bgcolor: "#F3F0E7", // Sand Background
						borderRadius: "2px", // Paper-like corner
						overflow: "hidden",
						position: "relative",
					}}
				>
					{/* Hero Header */}
					<Box sx={{ position: "relative", height: 350 }}>
						<Box
							component="img"
							src={trip.cover}
							crossOrigin="anonymous" // Needed for html2canvas
							onError={handleImageError} // Added error handling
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
									"linear-gradient(to top, #F3F0E7 5%, transparent 60%)",
							}}
						/>
						<Box
							sx={{
								position: "absolute",
								bottom: 20,
								left: 40,
								right: 40,
							}}
						>
							<Chip
								label="CONFIRMED ITINERARY"
								sx={{
									bgcolor: "#05F2C7",
									fontWeight: "bold",
									color: "#192A3E",
									mb: 2,
								}}
							/>
							<Typography
								variant="h1"
								sx={{
									fontFamily: "'Jersey 10', sans-serif",
									fontSize: "4.5rem",
									lineHeight: 0.9,
									color: "#192A3E",
									mb: 2,
								}}
							>
								{trip.title.toUpperCase()}
							</Typography>

							{/* Trip Metadata Bar */}
							<Stack
								direction="row"
								spacing={4}
								divider={
									<Divider
										orientation="vertical"
										flexItem
										sx={{ borderColor: "#cbd5e1" }}
									/>
								}
								sx={{
									bgcolor: "rgba(255,255,255,0.6)",
									backdropFilter: "blur(4px)",
									p: 2,
									borderRadius: "16px",
									display: "inline-flex",
								}}
							>
								<Box
									sx={{
										display: "flex",
										alignItems: "center",
										gap: 1,
									}}
								>
									<Calendar size={20} color="#F2545B" />
									<Typography fontWeight="bold">
										{trip.dates}
									</Typography>
								</Box>
								<Box
									sx={{
										display: "flex",
										alignItems: "center",
										gap: 1,
									}}
								>
									<Wallet size={20} color="#F2545B" />
									<Typography fontWeight="bold">
										Budget: {trip.budget.currency}
										{trip.budget.total.toLocaleString()}
									</Typography>
								</Box>
								<Box
									sx={{
										display: "flex",
										alignItems: "center",
										gap: 1,
									}}
								>
									<MapPin size={20} color="#F2545B" />
									<Typography fontWeight="bold">
										{trip.center.lat.toFixed(2)},{" "}
										{trip.center.lng.toFixed(2)}
									</Typography>
								</Box>
							</Stack>
						</Box>
					</Box>

					{/* Body Content */}
					<Box sx={{ p: 5 }}>
						{/* Notes Quote */}
						{trip.notes && (
							<Box
								sx={{
									borderLeft: "4px solid #F2545B",
									pl: 3,
									py: 1,
									mb: 6,
									bgcolor: "rgba(242, 84, 91, 0.1)",
									borderRadius: "0 12px 12px 0",
								}}
							>
								<Typography
									variant="body1"
									sx={{
										fontStyle: "italic",
										fontSize: "1.1rem",
										fontWeight: 500,
									}}
								>
									"{trip.notes}"
								</Typography>
							</Box>
						)}

						{/* Bucket List Section */}
						{trip.placesToVisit &&
							trip.placesToVisit.length > 0 && (
								<Box sx={{ mb: 6 }}>
									<Box
										sx={{
											display: "flex",
											alignItems: "center",
											gap: 2,
											mb: 3,
										}}
									>
										<Box
											sx={{
												width: 40,
												height: 40,
												borderRadius: "50%",
												bgcolor: "#cbd5e1",
												color: "#192A3E",
												display: "flex",
												alignItems: "center",
												justifyContent: "center",
											}}
										>
											<Compass size={24} />
										</Box>
										<Typography
											variant="h4"
											sx={{
												fontFamily: "'Jersey 10'",
												fontSize: "2rem",
												color: "#192A3E",
											}}
										>
											Places to Visit
										</Typography>
									</Box>
									<Grid container spacing={2} sx={{ pl: 7 }}>
										{trip.placesToVisit.map((item: any) => (
											<Grid
												size={{ xs: 12 }}
												key={item.id}
											>
												{renderItemCard(item)}
											</Grid>
										))}
									</Grid>
								</Box>
							)}

						{/* Daily Timeline */}
						<Box sx={{ position: "relative" }}>
							<Box
								sx={{
									position: "absolute",
									left: 19,
									top: 10,
									bottom: 20,
									width: "2px",
									bgcolor: "#cbd5e1",
									zIndex: 0,
								}}
							/>

							{trip.days.map((day: any) => (
								<Box
									key={day.id}
									sx={{
										mb: 6,
										position: "relative",
										zIndex: 1,
									}}
								>
									{/* Date Header */}
									<Box
										sx={{
											display: "flex",
											alignItems: "center",
											gap: 2,
											mb: 3,
										}}
									>
										<Box
											sx={{
												width: 40,
												height: 40,
												borderRadius: "50%",
												bgcolor: "#192A3E",
												color: "white",
												display: "flex",
												alignItems: "center",
												justifyContent: "center",
												border: "4px solid #F3F0E7",
												fontWeight: "bold",
												fontFamily: "'Jersey 10'",
												fontSize: "1.2rem",
											}}
										>
											{dayjs(day.date).format("D")}
										</Box>
										<Typography
											variant="h4"
											sx={{
												fontFamily:
													"'Jersey 10', sans-serif",
												fontSize: "2rem",
												color: "#192A3E",
											}}
										>
											{day.label}
										</Typography>
									</Box>

									{/* Items Grid */}
									<Box sx={{ pl: 7 }}>
										{day.items.length === 0 ? (
											<Typography
												variant="body2"
												color="text.secondary"
												fontStyle="italic"
											>
												Free day for exploration.
											</Typography>
										) : (
											<Grid container spacing={2}>
												{day.items.map((item: any) => (
													<Grid
														size={{ xs: 12 }}
														key={item.id}
													>
														{renderItemCard(item)}
													</Grid>
												))}
											</Grid>
										)}
									</Box>
								</Box>
							))}
						</Box>

						{/* Footer */}
						<Box
							sx={{
								mt: 8,
								pt: 4,
								borderTop: "2px dashed #cbd5e1",
								textAlign: "center",
								opacity: 0.6,
							}}
						>
							<Typography
								variant="h5"
								sx={{ fontFamily: "'Jersey 10'", mb: 1 }}
							>
								GLOBE TROTTER
							</Typography>
							<Typography variant="caption">
								Generated on {dayjs().format("MMMM D, YYYY")} •
								Scan to view interactive map
							</Typography>
						</Box>
					</Box>
				</Paper>
			</Box>

			{/* Notifications */}
			<Snackbar
				open={toast.open}
				autoHideDuration={3000}
				onClose={() => setToast({ ...toast, open: false })}
			>
				<Alert
					severity="success"
					variant="filled"
					sx={{ borderRadius: "12px" }}
				>
					{toast.msg}
				</Alert>
			</Snackbar>
		</ThemeProvider>
	);
}
