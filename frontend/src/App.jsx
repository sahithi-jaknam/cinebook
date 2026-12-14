import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import OwnerDashboard from "./pages/owner/OwnerDashboard";
import EventForm from "./pages/owner/EventForm";
import EventBookings from "./pages/owner/EventBookings";
import Home from "./pages/user/Home";
import EventDetails from "./pages/user/EventDetails";
import BookSeats from "./pages/user/BookSeats";
import MyBookings from "./pages/user/MyBookings";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <main className="container pb-5">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/events/:id/seats"
                   element={<ProtectedRoute><BookSeats /></ProtectedRoute>} />
            <Route path="/my-bookings"
                   element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />

            <Route path="/owner/dashboard"
                   element={<ProtectedRoute role="OWNER"><OwnerDashboard /></ProtectedRoute>} />
            <Route path="/owner/events/new"
                   element={<ProtectedRoute role="OWNER"><EventForm /></ProtectedRoute>} />
            <Route path="/owner/events/:id/edit"
                   element={<ProtectedRoute role="OWNER"><EventForm /></ProtectedRoute>} />
            <Route path="/owner/events/:id/bookings"
                   element={<ProtectedRoute role="OWNER"><EventBookings /></ProtectedRoute>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </AuthProvider>
    </BrowserRouter>
  );
}