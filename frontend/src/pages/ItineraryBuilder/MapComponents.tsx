import React from "react";
import { Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import { Box, Typography, Button, Chip } from "@mui/material";
import { Navigation } from "lucide-react";

// --- Custom Icon Generator ---
const createCustomIcon = (
	index: number,
	type: string,
	isUnscheduled: boolean
) => {
	let color = "#3b82f6"; // Default Blue

	if (isUnscheduled) {
		color = "#64748B"; // Grey for bucket list items
	} else {
		if (type === "food") color = "#f97316"; // Orange
		if (type === "hotel") color = "#8b5cf6"; // Purple
		if (type === "activity") color = "#10b981"; // Emerald
	}

	return L.divIcon({
		className: "custom-marker",
		html: `
      <div style="
        background-color: ${color};
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 2px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-family: sans-serif;
        font-size: 14px;
      ">${index}</div>
    `,
		iconSize: [28, 28],
		iconAnchor: [14, 14],
		popupAnchor: [0, -14],
	});
};

// --- Rich Marker Component ---
export const RichMarker = ({ item, index }: { item: any; index: number }) => {
	return (
		<Marker
			position={[item.lat, item.lng]}
			icon={createCustomIcon(index + 1, item.type, item.isUnscheduled)}
		>
			<Popup closeButton={false} className="rich-popup">
				<Box sx={{ width: 200, p: 0 }}>
					<Box
						sx={{
							height: 120,
							width: "100%",
							backgroundImage: `url(${item.image})`,
							backgroundSize: "cover",
							borderRadius: "8px 8px 0 0",
							position: "relative",
						}}
					>
						<Chip
							label={
								item.isUnscheduled
									? "To Visit"
									: item.dayLabel || item.type
							}
							size="small"
							sx={{
								position: "absolute",
								top: 8,
								right: 8,
								bgcolor: "rgba(255,255,255,0.9)",
								fontWeight: "bold",
								height: 20,
								fontSize: "0.7rem",
							}}
						/>
					</Box>
					<Box sx={{ p: 1.5 }}>
						<Typography
							variant="subtitle2"
							fontWeight="bold"
							sx={{ lineHeight: 1.2 }}
						>
							{item.title}
						</Typography>
						<Typography
							variant="caption"
							color="text.secondary"
							display="block"
							sx={{ mb: 1 }}
						>
							{item.description}
						</Typography>
						<Button
							variant="outlined"
							size="small"
							fullWidth
							startIcon={<Navigation size={14} />}
							sx={{ fontSize: "0.75rem", py: 0.5 }}
							onClick={() =>
								window.open(
									`https://www.google.com/maps/search/?api=1&query=${item.lat},${item.lng}`
								)
							}
						>
							Directions
						</Button>
					</Box>
				</Box>
			</Popup>
		</Marker>
	);
};

export const DayRoute = ({ items }: { items: any[] }) => {
	if (items.length < 2) return null;
	const positions = items.map(
		(item) => [item.lat, item.lng] as [number, number]
	);
	return (
		<Polyline
			positions={positions}
			pathOptions={{
				color: "#64748B",
				weight: 3,
				dashArray: "10, 10",
				opacity: 0.6,
			}}
		/>
	);
};
