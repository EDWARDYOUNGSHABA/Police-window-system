function ViewCases() {

  const cases = [
    { id: 1, title: "Robbery Case", status: "Open" },
    { id: 2, title: "Fraud Case", status: "Under Investigation" }
  ];

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">View Cases</h2>

      <table className="w-full border">
        <thead className="bg-blue-900 text-white">
          <tr>
            <th className="p-2">Case ID</th>
            <th className="p-2">Title</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>

        <tbody>
          {cases.map((c) => (
            <tr key={c.id} className="border">
              <td className="p-2">{c.id}</td>
              <td className="p-2">{c.title}</td>
              <td className="p-2">{c.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewCases;