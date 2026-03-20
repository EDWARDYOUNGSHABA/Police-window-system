function ManageOfficers() {
  return (
    <div className="p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Manage Officers</h2>
      <p className="text-gray-600 mb-6">Edit or remove officers from the system.</p>
      {/* Placeholder list */}
      <ul className="space-y-2">
        <li className="flex justify-between items-center border p-3 rounded">
          Officer A
          <div>
            <button className="bg-yellow-500 text-white px-2 py-1 rounded mr-2 hover:bg-yellow-400">Edit</button>
            <button className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-500">Delete</button>
          </div>
        </li>
        <li className="flex justify-between items-center border p-3 rounded">
          Officer B
          <div>
            <button className="bg-yellow-500 text-white px-2 py-1 rounded mr-2 hover:bg-yellow-400">Edit</button>
            <button className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-500">Delete</button>
          </div>
        </li>
      </ul>
    </div>
  );
}

export default ManageOfficers;