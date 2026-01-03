import React, { useState } from "react";
import {
	Box,
	Typography,
	Button,
	Paper,
	Stack,
	Chip,
	LinearProgress,
} from "@mui/material";
import { Plus, DollarSign } from "lucide-react";

export default function BudgetSection() {
	const [spent, setSpent] = useState(15450);
	const total = 50000;
	const progress = (spent / total) * 100;

	return (
		<Box sx={{ mt: 6, mb: 10 }}>
			<Box
				sx={{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					mb: 2,
				}}
			>
				<Typography
					variant="h5"
					sx={{
						fontFamily: '"Jersey 10", sans-serif',
						fontSize: "2rem",
					}}
				>
					Budgeting
				</Typography>
				<Button
					startIcon={<Plus size={16} />}
					size="small"
					variant="contained"
					color="secondary"
					sx={{ borderRadius: "20px" }}
					onClick={() => setSpent((prev) => prev + 1000)} // Mock interaction
				>
					Add Expense
				</Button>
			</Box>

			<Paper
				sx={{ p: 3, bgcolor: "#f8fafc", border: "1px solid #e2e8f0" }}
			>
				<Typography
					variant="h3"
					sx={{
						fontFamily: '"Jersey 10"',
						fontSize: "2.5rem",
						mb: 2,
						color: "#192A3E",
					}}
				>
					₹{spent.toLocaleString()}
				</Typography>

				<Box sx={{ mb: 2 }}>
					<LinearProgress
						variant="determinate"
						value={progress}
						sx={{
							height: 8,
							borderRadius: 4,
							bgcolor: "#e2e8f0",
							"& .MuiLinearProgress-bar": { bgcolor: "#F2545B" },
						}}
					/>
				</Box>

				<Stack direction="row" spacing={1}>
					<Chip
						icon={<DollarSign size={14} />}
						label={`Budget: ₹${total.toLocaleString()}`}
						size="small"
						sx={{ bgcolor: "#e2e8f0", fontWeight: 600 }}
					/>
					<Chip
						label={`${Math.round(progress)}% Spent`}
						size="small"
						color={progress > 80 ? "warning" : "success"}
						variant="outlined"
						sx={{ fontWeight: 600, bgcolor: "white" }}
					/>
				</Stack>
			</Paper>
		</Box>
	);
}
