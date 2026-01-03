export const MOCK_TRIP = {
	title: "Trip to Chennai (Madras)",
	dates: "Jan 16 - Jan 20",
	// High-res Chennai Temple cover
	cover: "https://deih43ym53wif.cloudfront.net/large_kapaleeshwarar-tmple-india-chennai-shutterstock_1171245493_44b78953d1.jpeg",
	budget: { total: 50000, currency: "₹" },
	notes: "Flight details: AI-543, Arriving 10:30 AM.\nRemember to pack sunscreen.",
	center: { lat: 13.0827, lng: 80.2707 },

	// NEW: Bucket List / Unscheduled Items
	placesToVisit: [
		{
			id: 101,
			type: "activity",
			title: "Kapaleeshwarar Temple",
			description: "Dravidian architecture",
			cost: "Free",
			lat: 13.0335,
			lng: 80.2705,
			// Specific ornate temple tower image
			image: "https://www.mrpilot.in/blog/wp-content/uploads/2020/01/Kapaleeshwarar-Temple-Chennai.jpg",
		},
		{
			id: 102,
			type: "food",
			title: "Ratna Cafe",
			description: "Best Sambar Idli in town",
			cost: "₹200",
			lat: 13.0587,
			lng: 80.2757,
			// Authentic South Indian breakfast spread
			image: "https://d2kihw5e8drjh5.cloudfront.net/eyJidWNrZXQiOiJ1dGEtaW1hZ2VzIiwia2V5IjoicGxhY2VfaW1nLzMwMTM4OGUwMGE4ZjQ4OTM4YWQ1ZTg4NjUwNzZkNTRkIiwiZWRpdHMiOnsicmVzaXplIjp7IndpZHRoIjo2NDAsImhlaWdodCI6NjQwLCJmaXQiOiJpbnNpZGUifSwicm90YXRlIjpudWxsLCJ0b0Zvcm1hdCI6ICJ3ZWJwIn19",
		},
	],

	days: [
		{
			id: "day-1",
			date: "2026-01-16",
			label: "Fri, Jan 16",
			items: [],
		},
		{
			id: "day-2",
			date: "2026-01-17",
			label: "Sat, Jan 17",
			items: [
				{
					id: 1,
					type: "hotel",
					title: "Grand Chennai Hotel",
					description: "Check-in at 2:00 PM",
					cost: "₹4,500",
					lat: 13.0427,
					lng: 80.2507,
					// Luxury hotel interior
					image: "https://www.itchotels.com/content/dam/itchotels/in/umbrella/itc/hotels/itcgrandchola-chennai/images/overview/overview-desktop/exterior-dusk.png",
				},
			],
		},
		{
			id: "day-3",
			date: "2026-01-18",
			label: "Sun, Jan 18",
			items: [
				{
					id: 2,
					type: "activity",
					title: "Marina Beach Sunrise",
					description: "Best time to visit is 5:30 AM",
					cost: "Free",
					lat: 13.05,
					lng: 80.2824,
					// Sunny beach coastline
					image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/5c/20/a9/nice-places-to-see-at.jpg?w=1200&h=-1&s=1",
				},
				{
					id: 3,
					type: "food",
					title: "Murugan Idli Shop",
					description: "Famous for breakfast",
					cost: "₹400",
					lat: 13.04,
					lng: 80.23,
					// Close up of Idli/Sambar
					image: "https://images.indianexpress.com/2019/09/feature.jpeg",
				},
			],
		},
	],
};
