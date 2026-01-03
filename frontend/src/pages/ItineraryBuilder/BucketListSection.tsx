import React, { useState } from "react";
import { Box, Typography, Button, Collapse, IconButton } from "@mui/material";
import { Plus, ChevronDown, ChevronUp, MapPin } from "lucide-react";
import PlaceCard from "./PlaceCard";

interface BucketListProps {
	items: any[];
	onAddPlace: () => void;
	onFocus: (lat: number, lng: number) => void;
}

export default function BucketListSection({
	items,
	onAddPlace,
	onFocus,
}: BucketListProps) {
	const [open, setOpen] = useState(true);

	return (
		<Box sx={{ mb: 6 }}>
			{/* Header with Toggle */}
			<Box
				sx={{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					mb: 2,
					cursor: "pointer",
				}}
				onClick={() => setOpen(!open)}
			>
				<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
					<MapPin size={20} color="#64748B" />
					<Typography
						variant="h5"
						sx={{
							fontFamily: "'Jersey 10', sans-serif",
							fontSize: "2rem",
						}}
					>
						Places to Visit
					</Typography>
					<Box
						sx={{
							bgcolor: "#e2e8f0",
							px: 1,
							borderRadius: "4px",
							fontSize: "0.8rem",
							fontWeight: "bold",
						}}
					>
						{items.length}
					</Box>
				</Box>
				<IconButton size="small">
					{open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
				</IconButton>
			</Box>

			<Collapse in={open}>
				<Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
					{items.map((item) => (
						<PlaceCard
							key={item.id}
							item={item}
							onFocus={onFocus}
						/>
					))}

					{/* Add Button */}
					<Button
						fullWidth
						variant="outlined"
						startIcon={<Plus size={16} />}
						onClick={(e) => {
							e.stopPropagation();
							onAddPlace();
						}}
						sx={{
							mt: 1,
							borderStyle: "dashed",
							borderColor: "#cbd5e1",
							color: "text.secondary",
							justifyContent: "flex-start",
							py: 1.5,
						}}
					>
						Add a place (e.g., "Restaurants")
					</Button>
				</Box>
			</Collapse>
		</Box>
	);
}
