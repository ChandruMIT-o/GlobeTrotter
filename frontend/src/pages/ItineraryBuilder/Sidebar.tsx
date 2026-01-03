import React, { useState } from "react";
import { Box, IconButton, Avatar, Tooltip } from "@mui/material";
import { Home, Map as MapIcon, DollarSign, Settings } from "lucide-react";

export default function Sidebar() {
	const [active, setActive] = useState("itinerary");

	const NavItem = ({ id, icon: Icon, tooltip }: any) => (
		<Tooltip title={tooltip} placement="right">
			<IconButton
				onClick={() => setActive(id)}
				sx={{
					borderRadius: "12px",
					bgcolor: active === id ? "#eff6ff" : "transparent",
					color: active === id ? "#192A3E" : "#64748B",
					"&:hover": { bgcolor: "#f1f5f9" },
				}}
			>
				<Icon size={22} />
			</IconButton>
		</Tooltip>
	);

	return (
		<Box
			sx={{
				width: 72,
				bgcolor: "white",
				borderRight: "1px solid #e2e8f0",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				py: 3,
				gap: 2,
				position: "sticky",
				top: 0,
				height: "100vh",
				zIndex: 10,
			}}
		>
			<Avatar
				sx={{
					bgcolor: "#192A3E",
					width: 40,
					height: 40,
					mb: 2,
					fontFamily: "Inconsolata",
					fontWeight: 700,
				}}
			>
				GT
			</Avatar>

			<NavItem id="home" icon={Home} tooltip="Overview" />
			<NavItem id="itinerary" icon={MapIcon} tooltip="Itinerary" />
			<NavItem id="budget" icon={DollarSign} tooltip="Budget" />

			<Box sx={{ flexGrow: 1 }} />

			<NavItem id="settings" icon={Settings} tooltip="Settings" />
			<Avatar
				src="https://i.pravatar.cc/150?u=a"
				sx={{
					width: 32,
					height: 32,
					mt: 2,
					border: "2px solid white",
					boxShadow: 1,
				}}
			/>
		</Box>
	);
}
