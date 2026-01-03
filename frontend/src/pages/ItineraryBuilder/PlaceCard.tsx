import React from "react";
import { Paper, Box, Typography, Chip, IconButton } from "@mui/material";
import {
	MoreHorizontal,
	BedDouble,
	Utensils,
	Camera,
	MapPin,
} from "lucide-react";

interface PlaceCardProps {
	item: any;
	onFocus: (lat: number, lng: number) => void;
}

export default function PlaceCard({ item, onFocus }: PlaceCardProps) {
	const getIcon = () => {
		switch (item.type) {
			case "hotel":
				return <BedDouble size={16} />;
			case "food":
				return <Utensils size={16} />;
			default:
				return <Camera size={16} />;
		}
	};

	return (
		<Paper
			elevation={0}
			onClick={() => onFocus(item.lat, item.lng)}
			sx={{
				p: 2,
				mb: 2,
				border: "1px solid #e2e8f0",
				borderRadius: "16px",
				display: "flex",
				gap: 2,
				cursor: "pointer",
				transition: "all 0.2s ease",
				"&:hover": {
					borderColor: "#192A3E",
					boxShadow: "0 4px 12px rgba(25, 42, 62, 0.08)",
					transform: "translateY(-2px)",
				},
			}}
		>
			{/* Thumbnail */}
			<Box
				sx={{
					width: 80,
					height: 80,
					borderRadius: "12px",
					bgcolor: "#f1f5f9",
					overflow: "hidden",
					flexShrink: 0,
				}}
			>
				<Box
					component="img"
					src={item.image}
					sx={{ width: "100%", height: "100%", objectFit: "cover" }}
				/>
			</Box>

			{/* Content */}
			<Box sx={{ flex: 1, minWidth: 0 }}>
				<Box
					sx={{
						display: "flex",
						justifyContent: "space-between",
						alignItems: "flex-start",
					}}
				>
					<Typography
						variant="subtitle1"
						sx={{ fontWeight: 700, lineHeight: 1.2, mb: 0.5 }}
					>
						{item.title}
					</Typography>
					<IconButton size="small" sx={{ mt: -1, mr: -1 }}>
						<MoreHorizontal size={16} />
					</IconButton>
				</Box>

				<Typography
					variant="body2"
					color="text.secondary"
					noWrap
					sx={{ mb: 1 }}
				>
					{item.description}
				</Typography>

				<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
					<Chip
						icon={getIcon()}
						label={item.type.toUpperCase()}
						size="small"
						sx={{
							height: 20,
							fontSize: "0.65rem",
							fontWeight: 700,
							bgcolor: "#f1f5f9",
							borderRadius: "6px",
						}}
					/>
					<Chip
						label={item.cost}
						size="small"
						color={item.cost === "Free" ? "success" : "default"}
						sx={{
							height: 20,
							fontSize: "0.65rem",
							fontWeight: 700,
							borderRadius: "6px",
						}}
					/>
				</Box>
			</Box>
		</Paper>
	);
}
