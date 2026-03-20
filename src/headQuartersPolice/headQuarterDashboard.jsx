// src/Pages/headQuartersPages/headQuarterDashboard.jsx

import { Link, Outlet, useLocation } from "react-router-dom";

function HeadQuarterDashboard() {
  const location = useLocation();

  const linkClass = (path) =>
    `px-4 py-2 rounded-md transition ${
      location.pathname === path
        ? "bg-blue-700 text-white"
        : "hover:bg-blue-700 hover:text-white"
    }`;

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Top Navigation */}
      <header className="bg-blue-900 text-white shadow-md p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">
          Police Headquarters Dashboard
        </h1>

        <nav className="flex gap-3">

          <Link to="/hq" className={linkClass("/hq")}>
            Dashboard
          </Link>

          <Link to="/hq/create-station" className={linkClass("/hq/create-station")}>
            Create Police Station
          </Link>

          <Link to="/hq/create-admin" className={linkClass("/hq/create-admin")}>
            Create Station Admin
          </Link>

          <Link to="/hq/manage-account" className={linkClass("/hq/manage-account")}>
            Manage Account
          </Link>

        </nav>
      </header>

      {/* Page Content */}
      <main className="p-6">
        <Outlet />
      </main>

    </div>
  );
}

export default HeadQuarterDashboard;