import { Link } from "react-router-dom";
function PoliceOfficerDashboard() {
  return (
    <div className="dashboard-container">
      {/* Topbar */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1 className="logo">POLICE WINDOW</h1>
        </div>

        <nav className="nav-links">
          <Link to="/officer" className="nav-btn">Dashboard</Link>
          <Link to="/officer/case-registration" className="nav-btn">Register Case</Link>
          <Link to="/officer/case-update" className="nav-btn">Update Case</Link>
          <Link to="/officer/create-statement" className="nav-btn">Statement</Link>
          <Link to="/officer/view-cases" className="nav-btn">View Cases</Link>
          <Link to="/officer/notification" className="nav-btn">Notifications</Link>
        </nav>
      </header>

      <main className="dashboard-main">
        <h2>Welcome to the Police Officer Dashboard</h2>
        <p>Select an option above to navigate to a full page.</p>
      </main>
    </div>
  );
}

export default PoliceOfficerDashboard;