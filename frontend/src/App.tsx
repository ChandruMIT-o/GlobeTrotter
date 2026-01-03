import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login/Login";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import Register from "./pages/Register/Register";
import Dashboard from "./pages/Dashboard/Dashboard"; // Import Dashboard
import CreateTrip from "./pages/CreateTrip/CreateTrip";
import ItineraryBuilder from "./pages/ItineraryBuilder/ItineraryBuilder";
import PreviewItinerary from "./pages/PreviewItinerary/PreviewItinerary";
import ShowTrips from "./pages/ShowTrips/ShowTrips";
import Community from "./pages/Community/Community";
import UserProfile from "./pages/UserProfile/UserProfile";

function App() {
	return (
		<BrowserRouter>
			<Routes>
				{/* Auth Routes */}
				<Route path="/" element={<Login />} />
				<Route path="/forgot-password" element={<ForgotPassword />} />
				<Route path="/register" element={<Register />} />

				{/* App Routes */}
				<Route path="/dashboard" element={<Dashboard />} />
				<Route path="/create-trip" element={<CreateTrip />} />
				<Route path="/itinerary" element={<ItineraryBuilder />} />
				<Route path="/preview" element={<PreviewItinerary />} />
				<Route path="/all-trips" element={<ShowTrips />} />
				<Route path="/community" element={<Community />} />
				<Route path="/profile" element={<UserProfile />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
