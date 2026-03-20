import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Public Pages
import HomePage from "./Pages/homePage/homePage";
import AboutUsPage from "./Pages/aboutUsPage/aboutUsPage";

// HQ Pages
import HeadQuarterDashboard from "./Pages/headQuartersPages/headQuarterDashboardpage";
import CreatePoliceStation from "./Pages/headQuartersPages/createPoliceStationPage";
import CreateStationAdmin from "./Pages/headQuartersPages/createStationAdminPage";
import ManageAccountPage from "./Pages/headQuartersPages/manageAccountsPage";

// Police Officer Pages
import PoliceOfficerDashboardPage from "./Pages/policeOfficerPages/policeOfficerDashboardpage";
import CaseRegistrationPage from "./Pages/policeOfficerPages/caseRegistrationPage";
import CaseUpdatePage from "./Pages/policeOfficerPages/caseUpdatePage";
import CreateStatementPage from "./Pages/policeOfficerPages/createStatementPage";
import NotificationPage from "./Pages/policeOfficerPages/notificationPage";
import ViewCasesPage from "./Pages/policeOfficerPages/viewCasesPage";

// Police Station Admin Pages
import PoliceStationDashboardPage from "./Pages/policeStationPages/policeStationDashboardpage";
import AssignDutiesPage from "./Pages/policeStationPages/assignDutiesPage";
import CreateOfficersPage from "./Pages/policeStationPages/createOfficersPage";
import ViewCasesPSAPage from "./Pages/policeStationPages/viewCasesPage";
import ManageOfficersPage from "./Pages/policeStationPages/manageOfficersPage";
import TrackCasesPage from "./Pages/policeStationPages/trackCasesPage";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutUsPage />} />

        {/* Headquarters */}
        <Route path="/hq" element={<HeadQuarterDashboard />} />
        <Route path="/hq/create-station" element={<CreatePoliceStation />} />
        <Route path="/hq/create-admin" element={<CreateStationAdmin />} />
        <Route path="/hq/manage-account" element={<ManageAccountPage />} />

        {/* Police Officer Pages */}
        <Route path="/officer" element={<PoliceOfficerDashboardPage />} />
        <Route path="/officer/case-registration" element={<CaseRegistrationPage />} />
        <Route path="/officer/case-update" element={<CaseUpdatePage />} />
        <Route path="/officer/create-statement" element={<CreateStatementPage />} />
        <Route path="/officer/view-cases" element={<ViewCasesPage />} />
        <Route path="/officer/notification" element={<NotificationPage />} />

        {/* Police Station Admin Pages */}
        <Route path="/station-admin" element={<PoliceStationDashboardPage />} />
        <Route path="/station-admin/assign-duties" element={<AssignDutiesPage />} />
        <Route path="/station-admin/create-officers" element={<CreateOfficersPage />} />
        <Route path="/station-admin/view-cases" element={<ViewCasesPSAPage />} />
        <Route path="/station-admin/manage-officers" element={<ManageOfficersPage />} />
        <Route path="/station-admin/track-cases" element={<TrackCasesPage />} />

        
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </Router>
  );
}

export default App;