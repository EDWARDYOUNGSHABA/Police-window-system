function ViewCases() {
  return (
    <div className="p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-xl font-semibold mb-4">View Cases</h2>
      <p className="text-gray-600 mb-6">See all cases registered in the station.</p>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2">Case ID</th>
            <th className="border px-4 py-2">Title</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Assigned Officer</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border px-4 py-2">001</td>
            <td className="border px-4 py-2">Burglary</td>
            <td className="border px-4 py-2">Open</td>
            <td className="border px-4 py-2">Officer A</td>
          </tr>
          <tr>
            <td className="border px-4 py-2">002</td>
            <td className="border px-4 py-2">Assault</td>
            <td className="border px-4 py-2">Closed</td>
            <td className="border px-4 py-2">Officer B</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default ViewCases;