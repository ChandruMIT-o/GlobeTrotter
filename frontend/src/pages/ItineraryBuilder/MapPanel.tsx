import React, { useEffect, useState } from "react";
import { Box, Fab, Tooltip } from "@mui/material";
import { MapContainer, TileLayer, useMap, ZoomControl } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Locate, Layers } from "lucide-react";
import { RichMarker, DayRoute } from "./MapComponents";

// --- Map Controller (Handles Flight/Focus Animation) ---
function MapController({
	center,
}: {
	center: { lat: number; lng: number } | null;
}) {
	const map = useMap();
	useEffect(() => {
		if (center) {
			map.flyTo([center.lat, center.lng], 15, {
				duration: 1.5,
				easeLinearity: 0.25,
			});
		}
	}, [center, map]);
	return null;
}

interface MapPanelProps {
	locations: any[]; // Flat list of all locations
	groupedLocations: any[]; // Array of days, each containing items
	focusedLocation: { lat: number; lng: number } | null;
}

export default function MapPanel({
	locations,
	groupedLocations,
	focusedLocation,
}: MapPanelProps) {
	// Default: Chennai
	const defaultCenter = { lat: 13.0827, lng: 80.2707 };
	const [mapType, setMapType] = useState<"streets" | "satellite">("streets");

	const tileLayer =
		mapType === "streets"
			? "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
			: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";

	return (
		<Box sx={{ width: "100%", height: "100%", position: "relative" }}>
			<MapContainer
				center={[defaultCenter.lat, defaultCenter.lng]}
				zoom={13}
				style={{ height: "100%", width: "100%" }}
				zoomControl={false} // We add custom zoom control
			>
				<TileLayer
					attribution="&copy; OpenStreetMap & CartoDB"
					url={tileLayer}
				/>

				{/* Custom Zoom Control Position */}
				<ZoomControl position="bottomright" />

				{/* Dynamic Focus Controller */}
				<MapController center={focusedLocation || defaultCenter} />

				{/* 1. Draw Routes first (so they are under markers) */}
				{groupedLocations.map((day, idx) => (
					<DayRoute key={idx} items={day.items} />
				))}

				{/* 2. Draw Markers */}
				{locations.map((loc, index) => (
					<RichMarker key={loc.id} item={loc} index={index} />
				))}
			</MapContainer>

			{/* --- Floating Action Controls --- */}
			<Box
				sx={{
					position: "absolute",
					top: 20,
					right: 20,
					zIndex: 1000,
					display: "flex",
					flexDirection: "column",
					gap: 2,
				}}
			>
				<Tooltip title="Switch Map Layer" placement="left">
					<Fab
						size="small"
						sx={{ bgcolor: "white", color: "#192A3E" }}
						onClick={() =>
							setMapType((prev) =>
								prev === "streets" ? "satellite" : "streets"
							)
						}
					>
						<Layers size={20} />
					</Fab>
				</Tooltip>

				<Tooltip title="Recenter Map" placement="left">
					<Fab
						size="small"
						color="primary"
						onClick={() => {
							// Logic to reset view would go here, requires context or ref
						}}
					>
						<Locate size={20} />
					</Fab>
				</Tooltip>
			</Box>
		</Box>
	);
}
