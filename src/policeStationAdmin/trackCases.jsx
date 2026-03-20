function TrackCases() {
  return (
    <div className="p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Track Cases</h2>
      <p className="text-gray-600 mb-6">Monitor progress and status of ongoing cases.</p>
      <ul className="space-y-3">
        <li className="border p-3 rounded flex justify-between">
          <span>Case 001 - Burglary</span>
          <span className="text-blue-700 font-semibold">In Progress</span>
        </li>
        <li className="border p-3 rounded flex justify-between">
          <span>Case 002 - Assault</span>
          <span className="text-green-700 font-semibold">Closed</span>
        </li>
      </ul>
    </div>
  );
}

export default TrackCases;