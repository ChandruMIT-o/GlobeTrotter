import React, { useState, useMemo } from "react";
import {
	Box,
	Container,
	Typography,
	TextField,
	InputAdornment,
	Button,
	Paper,
	Avatar,
	Chip,
	IconButton,
	Menu,
	MenuItem,
	Stack,
	Divider,
	ThemeProvider,
	CssBaseline,
	Collapse,
	Grid,
} from "@mui/material";
import {
	Search,
	Filter,
	ArrowUpDown,
	Layers, // For GroupBy
	Heart,
	MessageCircle,
	Share2,
	Image as ImageIcon,
	MapPin,
	Send,
	MoreHorizontal,
	Hash,
} from "lucide-react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { theme } from "../ItineraryBuilder/theme"; // Using shared theme
import Sidebar from "../ItineraryBuilder/Sidebar"; // Optional: if you want the sidebar here too

dayjs.extend(relativeTime);

// --- Mock Data ---
const MOCK_POSTS = [
	{
		id: 1,
		user: {
			name: "Sarah Jenkins",
			handle: "@sarah_j",
			avatar: "https://i.pravatar.cc/150?u=1",
		},
		content:
			"Just found the best ramen spot in Tokyo! 🍜 It's hidden in a basement in Shinjuku. Ask for the 'Black Garlic Special'. #Foodie #TokyoHiddenGems",
		image: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?q=80&w=600&auto=format&fit=crop",
		location: "Tokyo, Japan",
		category: "Food",
		likes: 124,
		comments: 18,
		timestamp: dayjs().subtract(2, "hour"),
	},
	{
		id: 2,
		user: {
			name: "Marc O.",
			handle: "@marco_polo",
			avatar: "https://i.pravatar.cc/150?u=2",
		},
		content:
			"Hiking the Swiss Alps was tougher than expected but totally worth it. Pro tip: Start early to catch the sunrise at the peak! 🏔️☀️",
		image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=600&auto=format&fit=crop",
		location: "Interlaken, Switzerland",
		category: "Adventure",
		likes: 89,
		comments: 5,
		timestamp: dayjs().subtract(5, "hour"),
	},
	{
		id: 3,
		user: {
			name: "YogaWithAdriene",
			handle: "@adriene_y",
			avatar: "https://i.pravatar.cc/150?u=3",
		},
		content:
			"Bali is pure magic. 🌿 Spent the morning meditating by the rice terraces. Highly recommend the 'Zen Villa' for anyone looking to disconnect.",
		image: null,
		location: "Ubud, Indonesia",
		category: "Relaxation",
		likes: 256,
		comments: 42,
		timestamp: dayjs().subtract(1, "day"),
	},
	{
		id: 4,
		user: {
			name: "Alex Chen",
			handle: "@chen_travels",
			avatar: "https://i.pravatar.cc/150?u=4",
		},
		content:
			"Does anyone know if the Louvre requires advance booking for next Tuesday? Planning my Paris itinerary now! 🎨🇫🇷",
		image: null,
		location: "Paris, France",
		category: "Question",
		likes: 12,
		comments: 8,
		timestamp: dayjs().subtract(1, "day"),
	},
	{
		id: 5,
		user: {
			name: "Foodie Fanatic",
			handle: "@eat_world",
			avatar: "https://i.pravatar.cc/150?u=5",
		},
		content: "Paris Croissant Tour > Eiffel Tower. Fight me. 🥐",
		image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop",
		location: "Paris, France",
		category: "Food",
		likes: 340,
		comments: 56,
		timestamp: dayjs().subtract(2, "day"),
	},
];

// --- Components ---

const CreatePostWidget = () => (
	<Paper
		elevation={0}
		sx={{ p: 3, mb: 4, border: "1px solid #e2e8f0", borderRadius: "16px" }}
	>
		<Stack direction="row" spacing={2} alignItems="flex-start">
			<Avatar src="https://i.pravatar.cc/150?u=me" />
			<Box sx={{ flex: 1 }}>
				<TextField
					fullWidth
					multiline
					minRows={2}
					placeholder="Share your adventure or ask a question..."
					variant="standard"
					InputProps={{ disableUnderline: true }}
				/>
				<Divider sx={{ my: 2 }} />
				<Stack
					direction="row"
					justifyContent="space-between"
					alignItems="center"
				>
					<Stack direction="row" spacing={1}>
						<IconButton size="small" color="primary">
							<ImageIcon size={20} />
						</IconButton>
						<IconButton size="small" color="primary">
							<MapPin size={20} />
						</IconButton>
						<IconButton size="small" color="primary">
							<Hash size={20} />
						</IconButton>
					</Stack>
					<Button
						variant="contained"
						color="secondary"
						endIcon={<Send size={16} />}
						sx={{ borderRadius: "20px" }}
					>
						Post
					</Button>
				</Stack>
			</Box>
		</Stack>
	</Paper>
);

const PostCard = ({ post }: { post: any }) => (
	<Paper
		elevation={0}
		sx={{
			p: 3,
			mb: 3,
			border: "1px solid #e2e8f0",
			borderRadius: "16px",
			transition: "all 0.2s",
			"&:hover": {
				borderColor: "#94a3b8",
				boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
			},
		}}
	>
		{/* Header */}
		<Stack
			direction="row"
			justifyContent="space-between"
			alignItems="flex-start"
			mb={2}
		>
			<Stack direction="row" spacing={1.5} alignItems="center">
				<Avatar src={post.user.avatar} />
				<Box>
					<Typography variant="subtitle2" fontWeight="bold">
						{post.user.name}
					</Typography>
					<Typography variant="caption" color="text.secondary">
						{post.user.handle} • {dayjs(post.timestamp).fromNow()}
					</Typography>
				</Box>
			</Stack>
			<IconButton size="small">
				<MoreHorizontal size={18} />
			</IconButton>
		</Stack>

		{/* Content */}
		<Typography variant="body1" sx={{ mb: 2, whiteSpace: "pre-line" }}>
			{post.content}
		</Typography>

		{/* Optional Image */}
		{post.image && (
			<Box
				sx={{
					mb: 2,
					borderRadius: "12px",
					overflow: "hidden",
					maxHeight: 400,
				}}
			>
				<img
					src={post.image}
					alt="Post attachment"
					style={{
						width: "100%",
						height: "100%",
						objectFit: "cover",
					}}
				/>
			</Box>
		)}

		{/* Tags/Location */}
		<Stack direction="row" spacing={1} mb={2} alignItems="center">
			<Chip
				icon={<MapPin size={12} />}
				label={post.location}
				size="small"
				variant="outlined"
				sx={{ borderRadius: "8px", border: "1px solid #e2e8f0" }}
			/>
			<Chip
				label={post.category}
				size="small"
				sx={{
					borderRadius: "8px",
					bgcolor: "#f1f5f9",
					fontWeight: "bold",
					color: "#64748B",
				}}
			/>
		</Stack>

		<Divider sx={{ mb: 2 }} />

		{/* Actions */}
		<Stack
			direction="row"
			justifyContent="space-between"
			alignItems="center"
		>
			<Button
				startIcon={<Heart size={18} />}
				color="inherit"
				sx={{ color: "#64748B" }}
			>
				{post.likes}
			</Button>
			<Button
				startIcon={<MessageCircle size={18} />}
				color="inherit"
				sx={{ color: "#64748B" }}
			>
				{post.comments}
			</Button>
			<Button
				startIcon={<Share2 size={18} />}
				color="inherit"
				sx={{ color: "#64748B" }}
			>
				Share
			</Button>
		</Stack>
	</Paper>
);

// --- Main Page Component ---
export default function Community() {
	const [search, setSearch] = useState("");
	const [filterType, setFilterType] = useState("All");
	const [sortBy, setSortBy] = useState("Latest");
	const [groupBy, setGroupBy] = useState("None"); // None | Location

	// Dropdown Anchors
	const [filterAnchor, setFilterAnchor] = useState<null | HTMLElement>(null);
	const [sortAnchor, setSortAnchor] = useState<null | HTMLElement>(null);

	// --- Logic ---
	const filteredPosts = useMemo(() => {
		let result = [...MOCK_POSTS];

		// 1. Search
		if (search) {
			const q = search.toLowerCase();
			result = result.filter(
				(p) =>
					p.content.toLowerCase().includes(q) ||
					p.location.toLowerCase().includes(q) ||
					p.user.name.toLowerCase().includes(q)
			);
		}

		// 2. Filter (Category)
		if (filterType !== "All") {
			result = result.filter((p) => p.category === filterType);
		}

		// 3. Sort
		if (sortBy === "Latest") {
			result.sort((a, b) =>
				dayjs(a.timestamp).isBefore(b.timestamp) ? 1 : -1
			);
		} else if (sortBy === "Popular") {
			result.sort((a, b) => b.likes - a.likes);
		}

		return result;
	}, [search, filterType, sortBy]);

	// Grouping Logic
	const groupedContent = useMemo(() => {
		if (groupBy === "None") return { Feed: filteredPosts };

		// Group by Location
		return filteredPosts.reduce((groups: any, post) => {
			const key = post.location.split(",")[0].trim(); // Use City name
			if (!groups[key]) groups[key] = [];
			groups[key].push(post);
			return groups;
		}, {});
	}, [groupBy, filteredPosts]);

	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<Box
				sx={{
					minHeight: "100vh",
					bgcolor: "background.default",
					pb: 10,
				}}
			>
				{/* Header */}
				<Box
					sx={{
						bgcolor: "#192A3E",
						color: "white",
						py: 6,
						px: 2,
						textAlign: "center",
						mb: 4,
					}}
				>
					<Container maxWidth="md">
						<Typography
							variant="h2"
							sx={{
								fontFamily: "'Jersey 10'",
								fontSize: "3.5rem",
								mb: 2,
							}}
						>
							TRAVELER'S HUB
						</Typography>
						<Typography
							variant="body1"
							sx={{ opacity: 0.8, fontSize: "1.1rem" }}
						>
							Share stories, ask questions, and get inspired by
							the GlobeTrotter community.
						</Typography>
					</Container>
				</Box>

				<Container maxWidth="md">
					{/* Controls Bar */}
					<Paper
						elevation={0}
						sx={{
							p: 1,
							mb: 4,
							display: "flex",
							gap: 1,
							flexWrap: "wrap",
							borderRadius: "16px",
							border: "1px solid #e2e8f0",
							position: "sticky",
							top: 20,
							zIndex: 10,
						}}
					>
						<TextField
							placeholder="Search adventures..."
							size="small"
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							sx={{ flex: 1, minWidth: 200 }}
							InputProps={{
								startAdornment: (
									<InputAdornment position="start">
										<Search size={18} color="#94a3b8" />
									</InputAdornment>
								),
								sx: {
									borderRadius: "12px",
									bgcolor: "#f8fafc",
									"& fieldset": { border: "none" },
								},
							}}
						/>

						<Button
							startIcon={<Filter size={16} />}
							onClick={(e) => setFilterAnchor(e.currentTarget)}
							variant={
								filterType !== "All" ? "contained" : "text"
							}
							color={
								filterType !== "All" ? "secondary" : "inherit"
							}
							sx={{ borderRadius: "12px" }}
						>
							{filterType === "All" ? "Filter" : filterType}
						</Button>
						<Menu
							anchorEl={filterAnchor}
							open={Boolean(filterAnchor)}
							onClose={() => setFilterAnchor(null)}
						>
							{[
								"All",
								"Food",
								"Adventure",
								"Relaxation",
								"Question",
							].map((opt) => (
								<MenuItem
									key={opt}
									onClick={() => {
										setFilterType(opt);
										setFilterAnchor(null);
									}}
								>
									{opt}
								</MenuItem>
							))}
						</Menu>

						<Button
							startIcon={<ArrowUpDown size={16} />}
							onClick={(e) => setSortAnchor(e.currentTarget)}
							sx={{
								borderRadius: "12px",
								color: "text.secondary",
							}}
						>
							{sortBy}
						</Button>
						<Menu
							anchorEl={sortAnchor}
							open={Boolean(sortAnchor)}
							onClose={() => setSortAnchor(null)}
						>
							{["Latest", "Popular"].map((opt) => (
								<MenuItem
									key={opt}
									onClick={() => {
										setSortBy(opt);
										setSortAnchor(null);
									}}
								>
									{opt}
								</MenuItem>
							))}
						</Menu>

						<Button
							startIcon={<Layers size={16} />}
							onClick={() =>
								setGroupBy((prev) =>
									prev === "None" ? "Location" : "None"
								)
							}
							color={groupBy !== "None" ? "primary" : "inherit"}
							sx={{ borderRadius: "12px" }}
						>
							{groupBy === "None" ? "Group" : "By City"}
						</Button>
					</Paper>

					{/* Create Post */}
					<CreatePostWidget />

					{/* Feed or Groups */}
					{Object.entries(groupedContent).map(
						([groupName, posts]: [string, any]) => (
							<Box key={groupName} sx={{ mb: 4 }}>
								{groupBy !== "None" && (
									<Box
										sx={{
											display: "flex",
											alignItems: "center",
											gap: 1,
											mb: 2,
										}}
									>
										<MapPin size={20} color="#F2545B" />
										<Typography
											variant="h5"
											sx={{
												fontFamily: "'Jersey 10'",
												fontSize: "2rem",
											}}
										>
											{groupName}
										</Typography>
										<Chip
											label={posts.length}
											size="small"
										/>
									</Box>
								)}

								{posts.length > 0 ? (
									posts.map((post: any) => (
										<PostCard key={post.id} post={post} />
									))
								) : (
									<Typography
										textAlign="center"
										color="text.secondary"
										fontStyle="italic"
										py={4}
									>
										No posts found matching your criteria.
									</Typography>
								)}
							</Box>
						)
					)}
				</Container>
			</Box>
		</ThemeProvider>
	);
}
