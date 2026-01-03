import React from "react";
import {
	Box,
	Typography,
	Button,
	Avatar,
	Chip,
	IconButton,
} from "@mui/material";
import { Calendar, ChevronLeft, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ItineraryHeader({ trip }: { trip: any }) {
	const navigate = useNavigate();

	return (
		<Box sx={{ mb: 4 }}>
			<Button
				startIcon={<ChevronLeft size={16} />}
				sx={{ mb: 2, color: "text.secondary" }}
				onClick={() => navigate("/dashboard")}
			>
				Back to Dashboard
			</Button>

			{/* Cover Image Banner */}
			<Box
				sx={{
					position: "relative",
					height: 200,
					borderRadius: "24px",
					overflow: "hidden",
					mb: 3,
				}}
			>
				<Box
					component="img"
					src={trip.cover}
					sx={{ width: "100%", height: "100%", objectFit: "cover" }}
				/>
				<Box
					sx={{
						position: "absolute",
						inset: 0,
						background:
							"linear-gradient(to top, rgba(0,0,0,0.6), transparent)",
					}}
				/>
				<Box
					sx={{
						position: "absolute",
						bottom: 20,
						left: 24,
						right: 24,
						display: "flex",
						justifyContent: "space-between",
						alignItems: "flex-end",
					}}
				>
					<Box sx={{ color: "white" }}>
						<Typography
							variant="h3"
							sx={{
								fontFamily: "'Jersey 10', sans-serif",
								fontSize: "2.5rem",
								mb: 1,
							}}
						>
							{trip.title}
						</Typography>
						<Box
							sx={{
								display: "flex",
								alignItems: "center",
								gap: 1,
							}}
						>
							<Box
								sx={{
									bgcolor: "rgba(255,255,255,0.2)",
									backdropFilter: "blur(4px)",
									px: 1.5,
									py: 0.5,
									borderRadius: "8px",
									display: "flex",
									alignItems: "center",
									gap: 1,
								}}
							>
								<Calendar size={14} />
								<Typography variant="body2" fontWeight="bold">
									{trip.dates}
								</Typography>
							</Box>
						</Box>
					</Box>
					<Button
						variant="contained"
						color="secondary"
						startIcon={<Eye size={16} />}
						sx={{ borderRadius: "20px" }}
						onClick={() =>
							navigate("/preview", { state: { tripData: trip } })
						}
					>
						Preview
					</Button>
				</Box>
			</Box>

			{/* Tabs / Filters (Visual Only) */}
			<Box sx={{ display: "flex", gap: 1, overflowX: "auto", pb: 1 }}>
				{[
					"Overview",
					"Explore",
					"Notes",
					"Places to Visit",
					"Budget",
				].map((tab, i) => (
					<Chip
						key={tab}
						label={tab}
						onClick={() => {}}
						variant={i === 0 ? "filled" : "outlined"}
						color={i === 0 ? "primary" : "default"}
						sx={{ fontWeight: "bold" }}
					/>
				))}
			</Box>
		</Box>
	);
}
