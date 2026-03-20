function CreateOfficers() {
  return (
    <div className="p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Create Officer</h2>
      <p className="text-gray-600 mb-6">Register a new officer in the station.</p>
      <form className="space-y-4">
        <div>
          <label className="block text-gray-700">Full Name</label>
          <input className="w-full border rounded px-3 py-2" type="text" placeholder="Officer full name" />
        </div>
        <div>
          <label className="block text-gray-700">Email</label>
          <input className="w-full border rounded px-3 py-2" type="email" placeholder="Officer email" />
        </div>
        <div>
          <label className="block text-gray-700">Phone</label>
          <input className="w-full border rounded px-3 py-2" type="tel" placeholder="Phone number" />
        </div>
        <button className="bg-blue-900 text-white px-4 py-2 rounded hover:bg-blue-700">
          Create Officer
        </button>
      </form>
    </div>
  );
}

export default CreateOfficers;