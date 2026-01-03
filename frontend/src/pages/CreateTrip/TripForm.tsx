import React from "react";
import {
	Box,
	Button,
	TextField,
	Typography,
	Paper,
	InputAdornment,
	Switch,
	Autocomplete,
	Avatar,
	Chip,
	Tooltip,
	Stack,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import {
	MapPin,
	Globe,
	Lock,
	Sparkles,
	Users,
	ArrowRight,
	Compass,
	UserPlus,
} from "lucide-react";

interface TripFormProps {
	formData: any;
	onUpdate: (field: string, value: any) => void;
	presets: string[];
	onOpenCommunity: () => void;
	onLaunch: () => void;
}

const CITIES = [
	"Chennai, India",
	"Tokyo, Japan",
	"Paris, France",
	"New York, USA",
	"London, UK",
	"Bali, Indonesia",
];
const FRIENDS = [
	{ label: "Alice", avatar: "https://i.pravatar.cc/150?u=a" },
	{ label: "Bob", avatar: "https://i.pravatar.cc/150?u=b" },
	{ label: "Charlie", avatar: "https://i.pravatar.cc/150?u=c" },
];

export default function TripForm({
	formData,
	onUpdate,
	presets,
	onOpenCommunity,
	onLaunch,
}: TripFormProps) {
	const handleInviteMore = () => {
		alert("Invite link copied to clipboard!");
	};

	return (
		<Box>
			<Box mb={4}>
				<Typography
					variant="h2"
					color="primary"
					sx={{ fontSize: "3.5rem", lineHeight: 0.9, mb: 1 }}
				>
					START YOUR
					<br />
					NEXT ADVENTURE
				</Typography>
				<Typography variant="body1" color="text.secondary">
					Draft your manifest. Set your coordinates.
				</Typography>
			</Box>

			<Paper
				elevation={0}
				sx={{ p: 4, bgcolor: "#fff", border: "1px solid #e2e8f0" }}
			>
				<Stack spacing={2.5}>
					<TextField
						fullWidth
						size="small"
						label="Trip Name"
						placeholder="e.g. Summer in Tokyo"
						value={formData.title}
						onChange={(e) => onUpdate("title", e.target.value)}
						InputProps={{
							startAdornment: (
								<InputAdornment position="start">
									<Sparkles size={16} color="#94a3b8" />
								</InputAdornment>
							),
						}}
					/>

					<Box>
						<Stack direction="row" spacing={1}>
							<Autocomplete
								fullWidth
								options={CITIES}
								value={formData.destination}
								onChange={(_, newValue) =>
									onUpdate("destination", newValue)
								}
								renderInput={(params) => (
									<TextField
										{...params}
										label="Main Destination"
										size="small"
										InputProps={{
											...params.InputProps,
											startAdornment: (
												<>
													<InputAdornment position="start">
														<MapPin
															size={16}
															color="#94a3b8"
														/>
													</InputAdornment>
													{
														params.InputProps
															.startAdornment
													}
												</>
											),
										}}
									/>
								)}
							/>
							<Tooltip title="Browse Community Trips">
								<Button
									variant="outlined"
									color="inherit"
									onClick={onOpenCommunity}
									sx={{
										borderColor: "#c4c4c4",
										height: 40,
										minWidth: 50,
									}}
								>
									<Compass size={20} />
								</Button>
							</Tooltip>
						</Stack>
						<Typography
							variant="caption"
							color="text.secondary"
							sx={{ mt: 0.5, display: "block" }}
						>
							Not sure where to go? Click the compass to browse
							community plans.
						</Typography>
					</Box>

					<Stack direction="row" spacing={2}>
						<DatePicker
							label="Start Date"
							value={formData.startDate}
							onChange={(newValue) =>
								onUpdate("startDate", newValue)
							}
							slotProps={{
								textField: { size: "small", fullWidth: true },
							}}
						/>
						<DatePicker
							label="End Date"
							value={formData.endDate}
							onChange={(newValue) =>
								onUpdate("endDate", newValue)
							}
							slotProps={{
								textField: { size: "small", fullWidth: true },
							}}
						/>
					</Stack>

					<Stack direction="row" spacing={1} alignItems="flex-start">
						<Autocomplete
							multiple
							fullWidth
							options={FRIENDS}
							getOptionLabel={(option) => option.label}
							value={FRIENDS.filter((f) =>
								formData.tripMates.includes(f.label)
							)}
							onChange={(_, newValue) =>
								onUpdate(
									"tripMates",
									newValue.map((v) => v.label)
								)
							}
							renderTags={(value, getTagProps) =>
								value.map((option, index) => {
									// FIX: Destructure key to prevent spread warning
									const { key, ...tagProps } = getTagProps({
										index,
									});
									return (
										<Chip
											key={key}
											avatar={
												<Avatar
													alt={option.label}
													src={option.avatar}
												/>
											}
											label={option.label}
											size="small"
											{...tagProps}
										/>
									);
								})
							}
							renderInput={(params) => (
								<TextField
									{...params}
									label="Trip Mates"
									placeholder="Add friends"
									size="small"
									InputProps={{
										...params.InputProps,
										startAdornment: (
											<>
												<InputAdornment position="start">
													<Users
														size={16}
														color="#94a3b8"
													/>
												</InputAdornment>
												{
													params.InputProps
														.startAdornment
												}
											</>
										),
									}}
								/>
							)}
						/>
						<Tooltip title="Invite via Link">
							<Button
								variant="outlined"
								color="inherit"
								onClick={handleInviteMore}
								sx={{
									borderColor: "#c4c4c4",
									height: 40,
									minWidth: 50,
								}}
							>
								<UserPlus size={18} />
							</Button>
						</Tooltip>
					</Stack>

					<Box
						sx={{
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							py: 1,
						}}
					>
						<Box
							sx={{
								display: "flex",
								alignItems: "center",
								gap: 1,
							}}
						>
							{formData.visibility === "public" ? (
								<Globe size={18} color="#05F2C7" />
							) : (
								<Lock size={18} color="#F2545B" />
							)}
							<Typography
								variant="body2"
								sx={{ fontWeight: 600 }}
							>
								{formData.visibility === "public"
									? "Public Trip"
									: "Private Trip"}
							</Typography>
						</Box>
						<Switch
							checked={formData.visibility === "public"}
							onChange={(e) =>
								onUpdate(
									"visibility",
									e.target.checked ? "public" : "private"
								)
							}
						/>
					</Box>

					<Box>
						<Typography
							variant="caption"
							sx={{
								fontWeight: 700,
								color: "text.secondary",
								mb: 1,
								display: "block",
							}}
						>
							CHOOSE COVER
						</Typography>
						<Box
							sx={{
								display: "flex",
								gap: 1.5,
								overflowX: "auto",
								pb: 1,
							}}
						>
							{presets.map((url, idx) => (
								<Box
									key={idx}
									component="img"
									src={url}
									onClick={() => onUpdate("coverImage", url)}
									sx={{
										width: 60,
										height: 60,
										borderRadius: "4px",
										cursor: "pointer",
										objectFit: "cover",
										border:
											formData.coverImage === url
												? "3px solid #192A3E"
												: "1px solid #e2e8f0",
										transition: "all 0.2s",
										"&:hover": { transform: "scale(1.05)" },
									}}
									onError={(e) => {
										(e.target as HTMLImageElement).src =
											"https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=600&auto=format&fit=crop";
									}}
								/>
							))}
						</Box>
					</Box>

					<Button
						variant="contained"
						color="secondary"
						fullWidth
						size="large"
						endIcon={<ArrowRight size={18} />}
						sx={{ mt: 1, py: 1.5 }}
						onClick={onLaunch}
					>
						Launch Planner
					</Button>
				</Stack>
			</Paper>
		</Box>
	);
}
