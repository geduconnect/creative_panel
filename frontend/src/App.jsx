import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import UserLogin from "./pages/UserLogin";
import PanelGenerator from "./pages/PanelGeneratorFull";
import ProtectedRoute from "./components/ProtectedRoute";

import AdminCreatives from "./pages/AdminCreatives";
import CroCreativeHistory from "./pages/CroCreativeHistory";
import AdminUsers from "./pages/AdminUsers";
import Profile from "./pages/Profile";

// ⬇️ import the Sidebar layout
import Layout from "./components/Layout";
import "./App.css"
import Dashboard from "./components/Dashboard";
export default function App() {
  return (
    <Routes>
      {/* Login pages (no layout) */}
      <Route path="/login" element={<Login />} />
      <Route path="/user-login" element={<UserLogin />} />

      {/* Main app with sidebar layout for authenticated users */}
      <Route
        element={
          <ProtectedRoute allowed={["admin", "cro"]}>
            <Layout />
          </ProtectedRoute>
        }
      >
        {/* COMMON ROUTE */}
        <Route path="/profile" element={<Profile />} />
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
        {/* ADMIN ROUTES */}
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/creatives" element={<AdminCreatives />} />

        {/* CRO ROUTES */}
        <Route path="/cro/panel" element={<PanelGenerator />} />
        <Route path="/cro/creatives" element={<CroCreativeHistory />} />
      </Route>

      {/* Default — auto redirect based on authentication */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}
