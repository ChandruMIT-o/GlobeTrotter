import React from "react";
import {
	Dialog,
	AppBar,
	Toolbar,
	IconButton,
	Typography,
	Box,
	Container,
	Grid,
	Paper,
	Button,
	Chip,
	Slide,
} from "@mui/material";
import { X, MapPin, Calendar, User, ArrowRight } from "lucide-react";
import { type TransitionProps } from "@mui/material/transitions";

// Transition for the full screen dialog
const Transition = React.forwardRef(function Transition(
	props: TransitionProps & { children: React.ReactElement },
	ref: React.Ref<unknown>
) {
	return <Slide direction="up" ref={ref} {...props} />;
});

// Mock Community Data
const COMMUNITY_TRIPS = [
	{
		id: 1,
		title: "Neon Nights in Tokyo",
		destination: "Tokyo, Japan",
		author: "Sarah Jenkins",
		days: 7,
		cover: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=600&auto=format&fit=crop",
		tags: ["Foodie", "Nightlife", "Culture"],
	},
	{
		id: 2,
		title: "Alpine Escape",
		destination: "Swiss Alps",
		author: "Marc O.",
		days: 5,
		cover: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=600&auto=format&fit=crop",
		tags: ["Hiking", "Nature"],
	},
	{
		id: 3,
		title: "Bali Wellness Retreat",
		destination: "Bali, Indonesia",
		author: "YogaWithAdriene",
		days: 10,
		cover: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop",
		tags: ["Relaxation", "Beach"],
	},
	{
		id: 4,
		title: "New York Art Tour",
		destination: "New York, USA",
		author: "MoMA Fan",
		days: 4,
		cover: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=600&auto=format&fit=crop",
		tags: ["Museums", "Urban"],
	},
];

interface Props {
	open: boolean;
	onClose: () => void;
	onSelect: (trip: any) => void;
}

export default function CommunityItineraries({
	open,
	onClose,
	onSelect,
}: Props) {
	return (
		<Dialog
			fullScreen
			open={open}
			onClose={onClose}
			TransitionComponent={Transition}
			PaperProps={{ sx: { bgcolor: "#F3F0E7" } }}
		>
			<AppBar
				sx={{
					position: "relative",
					bgcolor: "#192A3E",
					boxShadow: "none",
				}}
			>
				<Toolbar>
					<Typography
						sx={{
							ml: 2,
							flex: 1,
							fontFamily: "'Jersey 10', sans-serif",
							fontSize: "1.5rem",
						}}
						variant="h6"
						component="div"
					>
						COMMUNITY ITINERARIES
					</Typography>
					<IconButton
						edge="start"
						color="inherit"
						onClick={onClose}
						aria-label="close"
					>
						<X />
					</IconButton>
				</Toolbar>
			</AppBar>

			<Container maxWidth="lg" sx={{ py: 4 }}>
				<Box mb={4} textAlign="center">
					<Typography
						variant="h4"
						sx={{
							fontFamily: "'Jersey 10', sans-serif",
							fontSize: "3rem",
							color: "#192A3E",
						}}
					>
						DISCOVER & DUPLICATE
					</Typography>
					<Typography variant="body1" color="text.secondary">
						Browse trips curated by the GlobeTrotter community.
						Click to copy their plan.
					</Typography>
				</Box>

				<Grid container spacing={4}>
					{COMMUNITY_TRIPS.map((trip) => (
						<Grid key={trip.id} size={{ xs: 12, sm: 6, md: 4 }}>
							<Paper
								sx={{
									p: 2,
									borderRadius: "16px",
									height: "100%",
									display: "flex",
									flexDirection: "column",
									transition: "transform 0.2s",
									"&:hover": {
										transform: "translateY(-5px)",
										boxShadow: 4,
									},
								}}
							>
								{/* Image Area */}
								<Box
									sx={{
										position: "relative",
										height: 180,
										borderRadius: "12px",
										overflow: "hidden",
										mb: 2,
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
											right: 10,
										}}
									>
										<Chip
											label={`${trip.days} Days`}
											size="small"
											sx={{
												bgcolor: "white",
												fontWeight: "bold",
											}}
										/>
									</Box>
								</Box>

								{/* Content */}
								<Typography
									variant="h6"
									sx={{
										fontWeight: 800,
										lineHeight: 1.2,
										mb: 0.5,
									}}
								>
									{trip.title}
								</Typography>

								<Box
									sx={{
										display: "flex",
										alignItems: "center",
										gap: 0.5,
										mb: 2,
										color: "text.secondary",
									}}
								>
									<MapPin size={14} />
									<Typography
										variant="caption"
										fontWeight={600}
									>
										{trip.destination}
									</Typography>
								</Box>

								<Box
									sx={{
										display: "flex",
										gap: 1,
										mb: 3,
										flexWrap: "wrap",
									}}
								>
									{trip.tags.map((tag) => (
										<Chip
											key={tag}
											label={tag}
											size="small"
											variant="outlined"
											sx={{
												borderRadius: "4px",
												height: 20,
												fontSize: "0.7rem",
											}}
										/>
									))}
								</Box>

								<Box
									sx={{
										mt: "auto",
										display: "flex",
										justifyContent: "space-between",
										alignItems: "center",
										pt: 2,
										borderTop: "1px dashed #e2e8f0",
									}}
								>
									<Box
										sx={{
											display: "flex",
											alignItems: "center",
											gap: 1,
										}}
									>
										<Box
											sx={{
												width: 24,
												height: 24,
												borderRadius: "50%",
												bgcolor: "#e2e8f0",
												display: "flex",
												alignItems: "center",
												justifyContent: "center",
											}}
										>
											<User size={14} />
										</Box>
										<Typography
											variant="caption"
											fontWeight={600}
										>
											{trip.author}
										</Typography>
									</Box>
									<Button
										variant="contained"
										color="secondary"
										size="small"
										endIcon={<ArrowRight size={14} />}
										onClick={() => onSelect(trip)}
										sx={{
											borderRadius: "8px",
											textTransform: "none",
										}}
									>
										Use Plan
									</Button>
								</Box>
							</Paper>
						</Grid>
					))}
				</Grid>
			</Container>
		</Dialog>
	);
}
