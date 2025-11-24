import { Routes, Route } from "react-router-dom";
import Profile from "./pages/Profile";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./AdminLayout";
import Dashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminLogin from "./pages/Login";

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<AdminLogin />} />

      {/* Protected */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <AdminLayout><Dashboard /></AdminLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <AdminLayout><Profile /></AdminLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/users"
        element={
          <ProtectedRoute>
            <AdminLayout><AdminUsers /></AdminLayout>
          </ProtectedRoute>
        }
      />

      {/* Default → redirect to login */}
      <Route path="*" element={<AdminLogin />} />
    </Routes>
  );
}
