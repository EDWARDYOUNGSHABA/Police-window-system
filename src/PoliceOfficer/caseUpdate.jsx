import { useState } from "react";

function CaseUpdate() {
  const [caseId, setCaseId] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ caseId, status });
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Update Case</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Case ID"
          value={caseId}
          onChange={(e) => setCaseId(e.target.value)}
          className="border p-2 w-full"
        />

        <input
          type="text"
          placeholder="Case Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border p-2 w-full"
        />

        <button className="bg-blue-900 text-white px-4 py-2 rounded">
          Update Case
        </button>
      </form>
    </div>
  );
}

export default CaseUpdate;