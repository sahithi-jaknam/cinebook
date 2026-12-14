import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import OwnerDashboard from "./pages/owner/OwnerDashboard";
import EventForm from "./pages/owner/EventForm";

// TEMP: replaced by Nithin's Home page (src/pages/user/Home) once his PR is merged.
function HomePlaceholder() {
  return (
    <div className="text-center py-5">
      <h1>🎬 CineBook</h1>
      <p className="lead">Movies, comedy shows and more. Browse events coming soon.</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <main className="container pb-5">
          <Routes>
            <Route path="/" element={<HomePlaceholder />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route path="/owner/dashboard"
                   element={<ProtectedRoute role="OWNER"><OwnerDashboard /></ProtectedRoute>} />
            <Route path="/owner/events/new"
                   element={<ProtectedRoute role="OWNER"><EventForm /></ProtectedRoute>} />
            <Route path="/owner/events/:id/edit"
                   element={<ProtectedRoute role="OWNER"><EventForm /></ProtectedRoute>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </AuthProvider>
    </BrowserRouter>
  );
}
