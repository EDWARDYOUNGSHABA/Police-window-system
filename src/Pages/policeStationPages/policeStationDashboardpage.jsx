// src/policeStationAdmin/policeStationDashboard.jsx
import { Link, Outlet, useLocation } from "react-router-dom";

function PoliceStationDashboard() {
  const location = useLocation();

  const linkClass = (path) =>
    `px-3 py-1 rounded hover:bg-blue-700 ${
      location.pathname === path ? "bg-blue-700" : ""
    }`;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Bar */}
      <header className="bg-green-900 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Police Station Admin Dashboard</h1>
        <nav className="space-x-4">
          <Link to="/station-admin" className={linkClass("/station-admin")}>Dashboard</Link>
          <Link to="/station-admin/assign-duties" className={linkClass("/station-admin/assign-duties")}>Assign Duties</Link>
          <Link to="/station-admin/create-officers" className={linkClass("/station-admin/create-officers")}>Create Officers</Link>
          <Link to="/station-admin/view-cases" className={linkClass("/station-admin/view-cases")}>View Cases</Link>
          <Link to="/station-admin/manage-officers" className={linkClass("/station-admin/manage-officers")}>Manage Officers</Link>
          <Link to="/station-admin/track-cases" className={linkClass("/station-admin/track-cases")}>Track Cases</Link>
        </nav>
      </header>

      {/* Main content */}
      <main className="p-6">
        {/* THIS is crucial for nested routes */}
        <Outlet />
      </main>
    </div>
  );
}

export default PoliceStationDashboard;