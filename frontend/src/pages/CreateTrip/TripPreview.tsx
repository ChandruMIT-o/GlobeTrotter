import React from "react";
import { Box, Paper, Typography, Avatar, AvatarGroup } from "@mui/material";
import { Calendar, MapPin } from "lucide-react";
import dayjs from "dayjs";

export default function TripPreview({ formData }: { formData: any }) {
	const formatDate = (date: any) => {
		if (!date) return "TBD";
		// Handle both Dayjs objects and raw strings (from community autofill)
		return dayjs.isDayjs(date) ? date.format("MMM D") : date;
	};

	return (
		<Box sx={{ position: "relative", perspective: "1000px" }}>
			{/* Decorative Blob */}
			<Box
				sx={{
					position: "absolute",
					top: "-10%",
					right: "-10%",
					width: "300px",
					height: "300px",
					bgcolor: "#F2545B",
					borderRadius: "50%",
					filter: "blur(80px)",
					opacity: 0.2,
					zIndex: 0,
				}}
			/>

			<Paper
				className="floating-card"
				sx={{
					position: "relative",
					zIndex: 2,
					overflow: "hidden",
					borderRadius: "24px",
					border: "8px solid white",
					boxShadow: "0 25px 50px -12px rgba(25, 42, 62, 0.25)",
				}}
			>
				<Box sx={{ position: "relative", height: "320px" }}>
					<Box
						component="img"
						src={formData.coverImage}
						sx={{
							width: "100%",
							height: "100%",
							objectFit: "cover",
						}}
					/>
					<Box
						sx={{
							position: "absolute",
							inset: 0,
							background:
								"linear-gradient(to top, rgba(25,42,62,0.9) 0%, transparent 60%)",
						}}
					/>

					<Box
						sx={{
							position: "absolute",
							bottom: 0,
							left: 0,
							p: 4,
							width: "100%",
						}}
					>
						{/* Chips */}
						<Box sx={{ display: "flex", gap: 1, mb: 1 }}>
							<Box
								sx={{
									bgcolor:
										formData.visibility === "public"
											? "#05F2C7"
											: "#F2545B",
									px: 1.5,
									py: 0.5,
									borderRadius: "6px",
								}}
							>
								<Typography
									variant="caption"
									sx={{ color: "#192A3E", fontWeight: 800 }}
								>
									{formData.visibility.toUpperCase()}
								</Typography>
							</Box>
							<Box
								sx={{
									bgcolor: "rgba(255,255,255,0.2)",
									backdropFilter: "blur(4px)",
									px: 1.5,
									py: 0.5,
									borderRadius: "6px",
								}}
							>
								<Typography
									variant="caption"
									sx={{ color: "white", fontWeight: 700 }}
								>
									#8821
								</Typography>
							</Box>
						</Box>

						<Typography
							variant="h3"
							sx={{
								color: "white",
								fontSize: "3rem",
								lineHeight: 1,
								mb: 1,
								textShadow: "0 2px 10px rgba(0,0,0,0.3)",
								fontFamily: '"Jersey 10", sans-serif',
							}}
						>
							{formData.title || "UNTITLED TRIP"}
						</Typography>

						<Box
							sx={{
								display: "flex",
								alignItems: "center",
								color: "rgba(255,255,255,0.8)",
								gap: 2,
							}}
						>
							<Box
								sx={{
									display: "flex",
									alignItems: "center",
									gap: 0.5,
								}}
							>
								<Calendar size={14} />
								<Typography
									variant="body2"
									sx={{ fontWeight: 600 }}
								>
									{formatDate(formData.startDate)} —{" "}
									{formatDate(formData.endDate)}
								</Typography>
							</Box>
							{formData.destination && (
								<Box
									sx={{
										display: "flex",
										alignItems: "center",
										gap: 0.5,
									}}
								>
									<MapPin size={14} />
									<Typography
										variant="body2"
										sx={{ fontWeight: 600 }}
									>
										{formData.destination}
									</Typography>
								</Box>
							)}
						</Box>
					</Box>
				</Box>

				<Box
					sx={{
						bgcolor: "white",
						p: 2.5,
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						borderTop: "2px dashed #E2E8F0",
					}}
				>
					<Box sx={{ display: "flex", flexDirection: "column" }}>
						<Typography
							variant="caption"
							color="text.secondary"
							sx={{ fontWeight: 700 }}
						>
							CREW
						</Typography>
						<Box
							sx={{
								display: "flex",
								alignItems: "center",
								gap: 1,
								mt: 0.5,
							}}
						>
							<AvatarGroup
								max={4}
								sx={{
									"& .MuiAvatar-root": {
										width: 24,
										height: 24,
										fontSize: "0.75rem",
									},
								}}
							>
								<Avatar sx={{ bgcolor: "#192A3E" }}>Me</Avatar>
								{formData.tripMates.map((mate: string) => (
									<Avatar
										key={mate}
										alt={mate}
										src={`https://i.pravatar.cc/150?u=${mate}`}
									/>
								))}
							</AvatarGroup>
						</Box>
					</Box>
					<Box sx={{ textAlign: "right" }}>
						<Typography
							variant="caption"
							color="text.secondary"
							sx={{ fontWeight: 700 }}
						>
							STATUS
						</Typography>
						<Typography
							variant="body2"
							fontWeight={700}
							color="secondary"
						>
							DRAFTING
						</Typography>
					</Box>
				</Box>
			</Paper>
		</Box>
	);
}
