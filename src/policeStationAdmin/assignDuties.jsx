function AssignDuties() {
  return (
    <div className="p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Assign Duties</h2>
      <p className="text-gray-600 mb-6">
        Assign tasks and responsibilities to officers at the station.
      </p>
      {/* Example form */}
      <form className="space-y-4">
        <div>
          <label className="block text-gray-700">Officer Name</label>
          <input className="w-full border rounded px-3 py-2" type="text" placeholder="Enter officer name" />
        </div>
        <div>
          <label className="block text-gray-700">Duty</label>
          <input className="w-full border rounded px-3 py-2" type="text" placeholder="Enter duty description" />
        </div>
        <button className="bg-blue-900 text-white px-4 py-2 rounded hover:bg-blue-700">
          Assign
        </button>
      </form>
    </div>
  );
}

export default AssignDuties;