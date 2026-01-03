import React from "react";
import { Box, Typography, TextField } from "@mui/material";
import { StickyNote } from "lucide-react";

export default function NotesSection({ notes, onChange }: any) {
	return (
		<Box
			sx={{
				mb: 4,
				p: 3,
				bgcolor: "#fffbe6",
				borderRadius: "16px",
				border: "1px solid #fef3c7",
			}}
		>
			<Box
				sx={{
					display: "flex",
					alignItems: "center",
					gap: 1,
					mb: 1,
					color: "#d97706",
				}}
			>
				<StickyNote size={18} />
				<Typography variant="subtitle2" fontWeight="bold">
					TRIP NOTES
				</Typography>
			</Box>
			<TextField
				fullWidth
				multiline
				variant="standard"
				placeholder="Add flight details, confirmation codes, or general reminders..."
				value={notes}
				onChange={(e) => onChange(e.target.value)}
				InputProps={{
					disableUnderline: true,
					style: { fontSize: "0.95rem", lineHeight: 1.6 },
				}}
			/>
		</Box>
	);
}
