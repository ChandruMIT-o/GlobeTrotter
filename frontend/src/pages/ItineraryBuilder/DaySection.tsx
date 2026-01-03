import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { Plus } from "lucide-react";
import PlaceCard from "./PlaceCard";

interface DaySectionProps {
	day: any;
	onAddPlace: () => void;
	onFocus: (lat: number, lng: number) => void;
}

export default function DaySection({
	day,
	onAddPlace,
	onFocus,
}: DaySectionProps) {
	return (
		<Box sx={{ mb: 4, position: "relative", pl: 3 }}>
			{/* Timeline Line */}
			<Box
				sx={{
					position: "absolute",
					left: 6,
					top: 28,
					bottom: 0,
					width: "2px",
					bgcolor: "#e2e8f0",
					zIndex: 0,
				}}
			/>

			{/* Day Header */}
			<Box
				sx={{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					mb: 2,
					position: "relative",
					zIndex: 1,
				}}
			>
				<Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
					{/* Timeline Dot */}
					<Box
						sx={{
							width: 14,
							height: 14,
							borderRadius: "50%",
							bgcolor: "#192A3E",
							position: "absolute",
							left: -24,
							border: "2px solid white",
							boxShadow: "0 0 0 2px #e2e8f0",
						}}
					/>
					<Typography
						variant="h6"
						sx={{
							fontFamily: "'Jersey 10', sans-serif",
							fontSize: "1.5rem",
							color: "#192A3E",
						}}
					>
						{day.label}
					</Typography>
				</Box>
				<Button
					size="small"
					startIcon={<Plus size={14} />}
					sx={{
						textTransform: "none",
						color: "text.secondary",
						fontSize: "0.8rem",
					}}
					onClick={onAddPlace}
				>
					Add
				</Button>
			</Box>

			{/* Items List */}
			<Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
				{day.items.length === 0 && (
					<Typography
						variant="caption"
						color="text.secondary"
						sx={{ fontStyle: "italic", ml: 1 }}
					>
						No plans yet. Click 'Add' to start planning.
					</Typography>
				)}
				{day.items.map((item: any) => (
					<PlaceCard key={item.id} item={item} onFocus={onFocus} />
				))}
			</Box>
		</Box>
	);
}
