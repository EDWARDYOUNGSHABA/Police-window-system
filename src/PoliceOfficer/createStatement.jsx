import { useState } from "react";

function CreateStatement() {
  const [caseId, setCaseId] = useState("");
  const [statement, setStatement] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ caseId, statement });
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Create Statement</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Case ID"
          value={caseId}
          onChange={(e) => setCaseId(e.target.value)}
          className="border p-2 w-full"
        />

        <textarea
          placeholder="Statement"
          value={statement}
          onChange={(e) => setStatement(e.target.value)}
          className="border p-2 w-full"
        />

        <button className="bg-blue-900 text-white px-4 py-2 rounded">
          Submit Statement
        </button>
      </form>
    </div>
  );
}

export default CreateStatement;