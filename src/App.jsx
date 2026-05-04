import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Reception from "./pages/Reception";
import GuestsAdmin from "./pages/GuestsAdmin";

import PrivateRoute from "./components/PrivateRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN */}
        <Route path="/" element={<Login />} />

        {/* DASHBOARD (admin) */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute allowedRoles={["admin"]}>
              <Dashboard />
            </PrivateRoute>
          }
        />

        {/* ADMIN (admin) */}
        <Route
          path="/admin"
          element={
            <PrivateRoute allowedRoles={["admin"]}>
              <GuestsAdmin />
            </PrivateRoute>
          }
        />

        {/* RECEPÇÃO (admin + recepcionista) */}
        <Route
          path="/reception"
          element={
            <PrivateRoute allowedRoles={["admin", "recepcionista"]}>
              <Reception />
            </PrivateRoute>
          }
        />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}