import { Link, Outlet, useLocation } from "react-router-dom";

function PoliceStationDashboard() {
  const location = useLocation();
  const linkClass = (path) =>
    `px-3 py-1 rounded hover:bg-blue-700 ${
      location.pathname === path ? "bg-blue-700 text-white" : "text-white"
    }`;

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-900 shadow-lg p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Police Station Dashboard</h1>
        <nav className="space-x-4">
          <Link to="/station-admin" className={linkClass("/station-admin")}>Dashboard</Link>
          <Link to="/station-admin/assign-duties" className={linkClass("/station-admin/assign-duties")}>Assign Duties</Link>
          <Link to="/station-admin/create-officers" className={linkClass("/station-admin/create-officers")}>Create Officers</Link>
          <Link to="/station-admin/view-cases" className={linkClass("/station-admin/view-cases")}>View Cases</Link>
          <Link to="/station-admin/manage-officers" className={linkClass("/station-admin/manage-officers")}>Manage Officers</Link>
          <Link to="/station-admin/track-cases" className={linkClass("/station-admin/track-cases")}>Track Cases</Link>
        </nav>
      </header>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default PoliceStationDashboard;