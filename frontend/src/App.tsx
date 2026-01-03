import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login/Login";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import Register from "./pages/Register/Register";
import CreateTrip from "./pages/CreateTrip/CreateTrip";

function App() {
	return (
		<BrowserRouter>
			<Routes>
				{/* Auth Routes */}
				<Route path="/" element={<Login />} />
				<Route path="/forgot-password" element={<ForgotPassword />} />
				<Route path="/register" element={<Register />} />

				{/* App Routes */}
				<Route path="/create-trip" element={<CreateTrip />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
