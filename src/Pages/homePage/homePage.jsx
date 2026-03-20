import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  const goToDashboard = (role) => {
    if (role === "hq") navigate("/hq");
    if (role === "station") navigate("/station-admin");
    if (role === "officer") navigate("/officer");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500">

      {/* Header */}
      <header className="bg-blue-950 text-white py-5 shadow-lg">
        <h1 className="text-center text-3xl md:text-4xl font-bold tracking-wide">
          🚓 Police Window System
        </h1>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center px-6 py-12 text-white">

        <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-center">
          Welcome to the Police Digital Service Platform
        </h2>

        <p className="text-center max-w-2xl text-blue-100 mb-12">
          This platform enables police headquarters, station administrators,
          and officers to manage reports, monitor operations, and coordinate
          law-enforcement activities efficiently through a centralized system.
        </p>

        {/* Role Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">

          {/* Headquarters */}
          <div className="bg-white text-gray-800 rounded-2xl shadow-xl p-8 text-center transform hover:-translate-y-2 hover:shadow-2xl transition duration-300">
            <h3 className="text-xl font-bold mb-3 text-blue-900">
              Headquarters
            </h3>
            <p className="text-gray-600 mb-6">
              Monitor national police operations, strategic reports, and
              analytics across all stations.
            </p>

            <button
              onClick={() => goToDashboard("hq")}
              className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Open Dashboard
            </button>
          </div>

          {/* Station Admin */}
          <div className="bg-white text-gray-800 rounded-2xl shadow-xl p-8 text-center transform hover:-translate-y-2 hover:shadow-2xl transition duration-300">
            <h3 className="text-xl font-bold mb-3 text-blue-900">
              Police Station Admin
            </h3>

            <p className="text-gray-600 mb-6">
              Manage station records, assign officers, and oversee incident
              reports within your police station.
            </p>

            <button
              onClick={() => goToDashboard("station")}
              className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Open Dashboard
            </button>
          </div>

          {/* Officer */}
          <div className="bg-white text-gray-800 rounded-2xl shadow-xl p-8 text-center transform hover:-translate-y-2 hover:shadow-2xl transition duration-300">
            <h3 className="text-xl font-bold mb-3 text-blue-900">
              Police Officer
            </h3>

            <p className="text-gray-600 mb-6">
              Access field assignments, submit case reports, and track ongoing
              investigations.
            </p>

            <button
              onClick={() => goToDashboard("officer")}
              className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Open Dashboard
            </button>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-blue-950 text-center text-blue-200 py-4 text-sm">
        © 2026 Police Window System | Secure Digital Policing Platform
      </footer>

    </div>
  );
}

export default HomePage;