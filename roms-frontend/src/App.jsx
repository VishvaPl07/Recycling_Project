import { Routes, Route, NavLink } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import RoleProtectedRoute from "./components/RoleProtectedRoute.jsx";

import LoginPage from "./pages/LoginPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import SuppliersPage from "./pages/SuppliersPage.jsx";
import MaterialsPage from "./pages/MaterialsPage.jsx";
import BatchesPage from "./pages/BatchesPage.jsx";
import UsersPage from "./pages/UsersPage.jsx";

function App() {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<LoginPage />} />
      </Routes>
    );
  }

  const isAdmin = user && user.role === "ADMIN";

  return (
    <div className="app-root">
      <aside className="sidebar">
        <div className="sidebar-logo">
          ROMS<span>Panel</span>
        </div>

        <div>
          <div className="sidebar-section-title">Main</div>
          <ul className="sidebar-nav">
            <li className="sidebar-item">
              <NavLink to="/" className="sidebar-link">
                Dashboard
              </NavLink>
            </li>
          </ul>
        </div>

        <div>
          <div className="sidebar-section-title">Operations</div>
          <ul className="sidebar-nav">
            <li className="sidebar-item">
              <NavLink to="/suppliers" className="sidebar-link">
                Suppliers
              </NavLink>
            </li>
            <li className="sidebar-item">
              <NavLink to="/materials" className="sidebar-link">
                Raw Materials
              </NavLink>
            </li>
            <li className="sidebar-item">
              <NavLink to="/batches" className="sidebar-link">
                Batches
              </NavLink>
            </li>
          </ul>
        </div>

        {isAdmin && (
          <div>
            <div className="sidebar-section-title">Admin</div>
            <ul className="sidebar-nav">
              <li className="sidebar-item">
                <NavLink to="/admin/users" className="sidebar-link">
                  Users & Roles
                </NavLink>
              </li>
            </ul>
          </div>
        )}

        <div className="sidebar-footer">
          Recycling Operations Management System
        </div>
      </aside>

      <div className="main-wrapper">
        <header className="topbar">
          <div className="topbar-title">ROMS Dashboard</div>
          <div className="topbar-user">
            {user && (
              <>
                <span className="topbar-user-name">{user.name}</span>
                <span className="topbar-role-pill">
                  {user.role.toLowerCase()}
                </span>
              </>
            )}
            <button className="topbar-logout-btn" onClick={logout}>
              Logout
            </button>
          </div>
        </header>

        <main className="page-container">
          <Routes>
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/suppliers"
              element={
                <ProtectedRoute>
                  <SuppliersPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/materials"
              element={
                <ProtectedRoute>
                  <MaterialsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/batches"
              element={
                <ProtectedRoute>
                  <BatchesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <RoleProtectedRoute allowedRoles={["ADMIN"]}>
                  <UsersPage />
                </RoleProtectedRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
